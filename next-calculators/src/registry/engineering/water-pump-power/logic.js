const GRAVITY = 9.80665;
const WATTS_PER_HP = 745.699872;
const LITERS_PER_US_GALLON = 3.785411784;

const STANDARD_MOTORS = [
  { hp: 0.25, kw: 0.18 },
  { hp: 0.5, kw: 0.37 },
  { hp: 0.75, kw: 0.55 },
  { hp: 1, kw: 0.75 },
  { hp: 1.5, kw: 1.1 },
  { hp: 2, kw: 1.5 },
  { hp: 3, kw: 2.2 },
  { hp: 5, kw: 3.7 },
  { hp: 7.5, kw: 5.5 },
  { hp: 10, kw: 7.5 },
  { hp: 12.5, kw: 9.3 },
  { hp: 15, kw: 11 },
  { hp: 20, kw: 15 },
  { hp: 25, kw: 18.5 },
  { hp: 30, kw: 22 },
  { hp: 40, kw: 30 },
  { hp: 50, kw: 37 },
  { hp: 60, kw: 45 },
  { hp: 75, kw: 55 },
  { hp: 100, kw: 75 },
  { hp: 125, kw: 90 },
  { hp: 150, kw: 110 },
  { hp: 200, kw: 150 },
];

function flowToM3PerSec(val, unit) {
  switch (unit) {
    case "m3h":
      return val / 3600;
    case "Ls":
      return val / 1000;
    case "GPM":
      return (val * LITERS_PER_US_GALLON) / 60000;
    case "LPM":
    default:
      return val / 60000;
  }
}

function headToMeters(val, unit) {
  return unit === "ft" ? val * 0.3048 : val;
}

export function calculateLogic(inputs) {
  const flowRaw = Math.max(0, Number(inputs.flowRate) || 0);
  const flowUnit = inputs.flowRateUnit || "LPM";
  const headMode = inputs.headMode || "direct";

  const headMeters =
    headMode === "components"
      ? headToMeters(Math.max(0, Number(inputs.staticHead) || 0), inputs.staticHeadUnit || "m") +
        headToMeters(Math.max(0, Number(inputs.frictionLoss) || 0), inputs.frictionLossUnit || "m")
      : headToMeters(Math.max(0, Number(inputs.totalHead) || 0), inputs.totalHeadUnit || "m");

  const density = Math.max(1, Number(inputs.fluidDensity) || 1000);
  const etaPump = Math.max(1, Math.min(100, Number(inputs.pumpEfficiency) || 65)) / 100;
  const etaMotor = Math.max(1, Math.min(100, Number(inputs.motorEfficiency) || 85)) / 100;
  const safetyMargin = Math.max(0, Number(inputs.safetyMargin) || 0) / 100;

  if (flowRaw <= 0 || headMeters <= 0) {
    return {
      summary: [
        { label: "Status", value: "Enter flow rate and head greater than zero.", isHighlight: true },
      ],
    };
  }

  const qM3s = flowToM3PerSec(flowRaw, flowUnit);
  const qM3h = qM3s * 3600;
  const qLpm = qM3s * 60000;
  const headFeet = headMeters / 0.3048;

  // 1. Hydraulic Power: P_h = rho * g * Q * H
  const hydraulicWatts = density * GRAVITY * qM3s * headMeters;
  const hydraulicKw = hydraulicWatts / 1000;

  // 2. Shaft / Brake Power: P_s = P_h / eta_pump
  const shaftKw = hydraulicKw / etaPump;
  const shaftBhp = (shaftKw * 1000) / WATTS_PER_HP;

  // 3. Electrical Input Power: P_elec = P_s / eta_motor
  const electricalKw = shaftKw / etaMotor;

  // 4. Required Motor Rating with Safety Margin
  const requiredShaftKw = shaftKw * (1 + safetyMargin);
  const requiredHp = (requiredShaftKw * 1000) / WATTS_PER_HP;

  const recommended =
    STANDARD_MOTORS.find((m) => m.hp >= requiredHp) ||
    { hp: Math.ceil(requiredHp / 25) * 25, kw: Number((requiredShaftKw).toFixed(1)) };

  const pumpLossKw = Math.max(0, shaftKw - hydraulicKw);
  const motorLossKw = Math.max(0, electricalKw - shaftKw);
  const overallWireToWaterEff = etaPump * etaMotor * 100;

  return {
    summary: [
      {
        label: "Recommended Commercial Motor Rating",
        value: `${recommended.hp} HP (${recommended.kw} kW)`,
        isHighlight: true,
      },
      {
        label: "Shaft / Brake Power (BHP)",
        value: `${shaftKw.toFixed(3)} kW (${shaftBhp.toFixed(2)} BHP)`,
        isHighlight: true,
      },
      {
        label: "Hydraulic (Water) Power",
        value: `${Math.round(hydraulicWatts).toLocaleString("en-IN")} W (${hydraulicKw.toFixed(3)} kW)`,
      },
      {
        label: "Electrical Input Power (Grid Draw)",
        value: `${electricalKw.toFixed(3)} kW (${Math.round(electricalKw * 1000).toLocaleString("en-IN")} W)`,
      },
      {
        label: "Total Dynamic Head (TDH)",
        value: `${headMeters.toFixed(2)} m (${headFeet.toFixed(1)} ft)`,
      },
      {
        label: "Standardized Flow Rate (Q)",
        value: `${qM3h.toFixed(2)} m³/h (${qLpm.toFixed(1)} LPM)`,
      },
    ],
    chartData: [
      { name: "Hydraulic Output (kW)", value: Number(hydraulicKw.toFixed(3)) },
      { name: "Pump Losses (kW)", value: Number(pumpLossKw.toFixed(3)) },
      { name: "Motor Losses (kW)", value: Number(motorLossKw.toFixed(3)) },
    ],
    referenceTable: {
      headers: ["Calculation Step / Parameter", "Result"],
      rows: [
        ["SI Flow Rate (Q)", `${qM3s.toFixed(6)} m³/s (${qM3h.toFixed(2)} m³/h)`],
        ["Total Dynamic Head (H)", `${headMeters.toFixed(2)} m (${headFeet.toFixed(1)} ft)`],
        ["Fluid Density (ρ) × Gravity (g)", `${density} kg/m³ × 9.80665 m/s²`],
        ["Hydraulic Power (P_h = ρ·g·Q·H)", `${hydraulicWatts.toFixed(1)} W (${hydraulicKw.toFixed(3)} kW)`],
        ["Shaft Power (P_s = P_h ÷ η_pump)", `${shaftKw.toFixed(3)} kW (${shaftBhp.toFixed(2)} BHP)`],
        ["Electrical Input Power (P_e = P_s ÷ η_motor)", `${electricalKw.toFixed(3)} kW`],
        ["Overall Wire-to-Water Efficiency", `${overallWireToWaterEff.toFixed(1)}%`],
        [`Required Motor (+${(safetyMargin * 100).toFixed(0)}% Safety)`, `${requiredShaftKw.toFixed(3)} kW (${requiredHp.toFixed(2)} HP)`],
        ["Recommended Standard Motor Frame", `${recommended.hp} HP / ${recommended.kw} kW`],
      ],
    },
  };
}
