export const APPLIANCE_PRESETS = [
  { id: "split_ac", name: "Split AC (1.5 Ton Inverter Avg)", watts: 1200, hours: 7, days: 30, qty: 1 },
  { id: "fridge", name: "Refrigerator (Double Door Avg)", watts: 180, hours: 12, days: 30, qty: 1 },
  { id: "ceiling_fan", name: "Ceiling Fan", watts: 75, hours: 12, days: 30, qty: 3 },
  { id: "led_bulb", name: "LED Bulb (9W)", watts: 9, hours: 6, days: 30, qty: 8 },
  { id: "geyser", name: "Water Heater / Geyser", watts: 2000, hours: 0.75, days: 30, qty: 1 },
  { id: "washing_machine", name: "Washing Machine", watts: 500, hours: 1, days: 15, qty: 1 },
  { id: "tv", name: "LED Smart TV (43-inch)", watts: 100, hours: 4, days: 30, qty: 1 },
  { id: "laptop", name: "Laptop / Wi-Fi Setup", watts: 65, hours: 8, days: 26, qty: 1 },
  { id: "desktop", name: "Desktop PC / Gaming Rig", watts: 450, hours: 5, days: 26, qty: 1 },
  { id: "microwave", name: "Microwave Oven", watts: 1200, hours: 0.5, days: 30, qty: 1 },
  { id: "induction", name: "Induction Cooktop", watts: 1800, hours: 1, days: 30, qty: 1 },
  { id: "water_pump", name: "Water Pump (1 HP)", watts: 750, hours: 0.5, days: 30, qty: 1 },
  { id: "custom", name: "Custom Appliance", watts: 100, hours: 4, days: 30, qty: 1 },
];

export const DEFAULT_SLABS = [
  { id: "s1", limitUnits: 100, rate: 4.5 },
  { id: "s2", limitUnits: 100, rate: 6.5 },
  { id: "s3", limitUnits: 200, rate: 8.0 },
  { id: "s4", limitUnits: null, rate: 9.5 }, // remaining units above 400
];

/**
 * Computes appliance-by-appliance kWh consumption, flat or progressive slab
 * energy charges, fixed charges, tax/duty, and annual bill projections.
 */
export function calculateElectricityBill(inputs) {
  const appliances = Array.isArray(inputs.appliances) ? inputs.appliances : [];
  const tariffMode = inputs.tariffMode || "slab";
  const flatRate = Math.max(0, Number(inputs.flatRate) || 0);
  const slabs = Array.isArray(inputs.slabs) && inputs.slabs.length > 0 ? inputs.slabs : DEFAULT_SLABS;
  const fixedCharge = Math.max(0, Number(inputs.fixedCharge) || 0);
  const taxPercent = Math.max(0, Math.min(100, Number(inputs.taxPercent) || 0));

  const applianceResults = appliances.map((item, idx) => {
    const rawPower = Math.max(0, Number(item.power) || 0);
    const powerKw = item.unit === "kW" ? rawPower : rawPower / 1000;
    const qty = Math.max(0, Number(item.qty) || 0);
    const hours = Math.max(0, Math.min(24, Number(item.hours) || 0));
    const days = Math.max(0, Math.min(31, Number(item.days) || 0));

    const dailyKwh = powerKw * qty * hours;
    const monthlyKwh = dailyKwh * days;
    const annualKwh = monthlyKwh * 12;

    return {
      id: item.id || `app-${idx}`,
      name: item.name?.trim() || `Appliance ${idx + 1}`,
      watts: Math.round(powerKw * 1000),
      qty,
      hours,
      days,
      dailyKwh,
      monthlyKwh,
      annualKwh,
    };
  });

  const totalMonthlyKwh = applianceResults.reduce((sum, a) => sum + a.monthlyKwh, 0);
  const totalDailyKwh = totalMonthlyKwh / 30;
  const totalAnnualKwh = applianceResults.reduce((sum, a) => sum + a.annualKwh, 0);

  let energyCharge = 0;
  const slabBreakdown = [];

  if (tariffMode === "flat") {
    energyCharge = totalMonthlyKwh * flatRate;
    slabBreakdown.push({
      label: `Flat Tariff (${totalMonthlyKwh.toFixed(1)} kWh × ₹${flatRate.toFixed(2)})`,
      units: totalMonthlyKwh,
      rate: flatRate,
      amount: energyCharge,
    });
  } else {
    let remaining = totalMonthlyKwh;
    let startUnit = 0;
    slabs.forEach((slab, idx) => {
      if (remaining <= 0) return;
      const rate = Math.max(0, Number(slab.rate) || 0);
      const isLast = idx === slabs.length - 1 || slab.limitUnits === null || slab.limitUnits === "";
      const span = isLast ? remaining : Math.max(0, Number(slab.limitUnits) || 0);
      const billedUnits = isLast ? remaining : Math.min(remaining, span);
      const amount = billedUnits * rate;

      const rangeLabel = isLast
        ? `Above ${Math.round(startUnit)} kWh`
        : `${Math.round(startUnit + 1)} – ${Math.round(startUnit + span)} kWh`;

      slabBreakdown.push({
        label: rangeLabel,
        units: billedUnits,
        rate,
        amount,
      });

      energyCharge += amount;
      remaining -= billedUnits;
      startUnit += span;
    });
  }

  const effectiveRatePerKwh = totalMonthlyKwh > 0 ? energyCharge / totalMonthlyKwh : 0;
  const preTaxSubtotal = energyCharge + fixedCharge;
  const taxAmount = preTaxSubtotal * (taxPercent / 100);
  const monthlyBill = preTaxSubtotal + taxAmount;
  const annualBill = monthlyBill * 12;

  const enrichedAppliances = applianceResults.map((a) => {
    const sharePercent = totalMonthlyKwh > 0 ? (a.monthlyKwh / totalMonthlyKwh) * 100 : 0;
    const estEnergyCost = a.monthlyKwh * effectiveRatePerKwh;
    const estTotalCostShare = totalMonthlyKwh > 0 ? (a.monthlyKwh / totalMonthlyKwh) * monthlyBill : 0;
    return {
      ...a,
      sharePercent,
      estEnergyCost,
      estTotalCostShare,
    };
  });

  return {
    totalDailyKwh,
    totalMonthlyKwh,
    totalAnnualKwh,
    energyCharge,
    fixedCharge,
    taxAmount,
    monthlyBill,
    annualBill,
    effectiveRatePerKwh,
    tariffMode,
    slabBreakdown,
    appliances: enrichedAppliances,
  };
}
