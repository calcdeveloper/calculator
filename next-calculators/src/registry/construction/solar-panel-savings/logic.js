/**
 * Calculates rooftop solar PV sizing, net cost after subsidy, Year-1 output,
 * simple & discounted payback, and 25-year cumulative cash flow schedule.
 */
export function calculateSolarSavings(inputs) {
  const inputMode = inputs.inputMode || "bill";
  const monthlyBill = Math.max(0, Number(inputs.monthlyBill) || 0);
  const monthlyKwhInput = Math.max(0, Number(inputs.monthlyKwh) || 0);
  const tariffRate = Math.max(0.1, Number(inputs.tariffRate) || 0);
  const roofAreaRaw = Math.max(0, Number(inputs.roofArea) || 0);
  const roofAreaUnit = inputs.roofAreaUnit || "sqft";
  const peakSunHours = Math.max(1, Math.min(10, Number(inputs.peakSunHours) || 0));
  const costPerKw = Math.max(0, Number(inputs.costPerKw) || 0);
  const subsidyMode = inputs.subsidyMode || "flat";
  const subsidyValue = Math.max(0, Number(inputs.subsidyValue) || 0);
  const performanceRatio = Math.max(30, Math.min(98, Number(inputs.performanceRatio) || 78));
  const degradationRate = Math.max(0, Math.min(5, Number(inputs.degradationRate) || 0));
  const tariffEscalation = Math.max(0, Math.min(20, Number(inputs.tariffEscalation) || 0));
  const discountRate = Math.max(0, Math.min(20, Number(inputs.discountRate) || 7));

  const targetMonthlyKwh =
    inputMode === "bill" ? monthlyBill / tariffRate : monthlyKwhInput;
  const targetAnnualKwh = targetMonthlyKwh * 12;

  if (targetMonthlyKwh <= 0 || roofAreaRaw <= 0) {
    return null;
  }

  const roofAreaSqFt = roofAreaUnit === "sqm" ? roofAreaRaw * 10.7639 : roofAreaRaw;
  // Standard rooftop allocation: ~100 sq ft (9.3 sq m) per kW including tilt spacing & walkways
  const maxRoofKw = roofAreaSqFt / 100;

  const annualGenPerKw = peakSunHours * (performanceRatio / 100) * 365;
  const requiredKw = annualGenPerKw > 0 ? targetAnnualKwh / annualGenPerKw : 0;

  const roofConstrained = requiredKw > maxRoofKw;
  const recommendedKw = Math.max(0.5, Number(Math.min(requiredKw, maxRoofKw).toFixed(2)));
  const estimatedPanels = Math.ceil((recommendedKw * 1000) / 550); // 550W standard module
  const roofSpaceUsedSqFt = Math.round(recommendedKw * 100);

  const year1AnnualGen = recommendedKw * annualGenPerKw;
  const year1MonthlyGen = year1AnnualGen / 12;
  const offsetPercent =
    targetAnnualKwh > 0 ? Math.min(100, (year1AnnualGen / targetAnnualKwh) * 100) : 0;

  const grossCost = recommendedKw * costPerKw;
  const subsidyAmount =
    subsidyMode === "percent"
      ? grossCost * (Math.min(100, subsidyValue) / 100)
      : Math.min(grossCost, subsidyValue);
  const netCost = Math.max(0, grossCost - subsidyAmount);

  let cumulativeSavings = 0;
  let cumulativeDiscounted = 0;
  let simplePaybackYears = null;
  let discountedPaybackYears = null;

  const cashFlowSchedule = [];

  for (let year = 1; year <= 25; year++) {
    const genKwh = year1AnnualGen * Math.pow(1 - degradationRate / 100, year - 1);
    const effectiveTariff = tariffRate * Math.pow(1 + tariffEscalation / 100, year - 1);
    const annualSavings = genKwh * effectiveTariff;
    const prevCumSavings = cumulativeSavings;
    cumulativeSavings += annualSavings;

    const discountedSavings = annualSavings / Math.pow(1 + discountRate / 100, year);
    const prevCumDiscounted = cumulativeDiscounted;
    cumulativeDiscounted += discountedSavings;

    if (simplePaybackYears === null && cumulativeSavings >= netCost && annualSavings > 0) {
      const remaining = netCost - prevCumSavings;
      simplePaybackYears = (year - 1) + Math.max(0, remaining) / annualSavings;
    }

    if (
      discountedPaybackYears === null &&
      cumulativeDiscounted >= netCost &&
      discountedSavings > 0
    ) {
      const remainingDisc = netCost - prevCumDiscounted;
      discountedPaybackYears = (year - 1) + Math.max(0, remainingDisc) / discountedSavings;
    }

    cashFlowSchedule.push({
      year,
      generationKwh: Math.round(genKwh),
      tariff: Number(effectiveTariff.toFixed(2)),
      annualSavings: Math.round(annualSavings),
      cumulativeSavings: Math.round(cumulativeSavings),
      cumulativeNetCashFlow: Math.round(cumulativeSavings - netCost),
    });
  }

  const year1Savings = cashFlowSchedule[0]?.annualSavings || 0;
  const total25YearSavings = Math.round(cumulativeSavings);
  const net25YearProfit = Math.round(cumulativeSavings - netCost);
  const roi25YearPercent = netCost > 0 ? (net25YearProfit / netCost) * 100 : 0;

  return {
    targetMonthlyKwh: Number(targetMonthlyKwh.toFixed(1)),
    requiredKw: Number(requiredKw.toFixed(2)),
    maxRoofKw: Number(maxRoofKw.toFixed(2)),
    roofConstrained,
    recommendedKw,
    estimatedPanels,
    roofSpaceUsedSqFt,
    year1MonthlyGen: Math.round(year1MonthlyGen),
    year1AnnualGen: Math.round(year1AnnualGen),
    offsetPercent: Number(offsetPercent.toFixed(1)),
    grossCost: Math.round(grossCost),
    subsidyAmount: Math.round(subsidyAmount),
    netCost: Math.round(netCost),
    year1Savings,
    simplePaybackYears: simplePaybackYears !== null ? Number(simplePaybackYears.toFixed(1)) : null,
    discountedPaybackYears:
      discountedPaybackYears !== null ? Number(discountedPaybackYears.toFixed(1)) : null,
    total25YearSavings,
    net25YearProfit,
    roi25YearPercent: Math.round(roi25YearPercent),
    cashFlowSchedule,
  };
}
