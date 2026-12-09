export function calculateLogic(inputs) {
  const propertyPrice = Math.max(0, Number(inputs.propertyPrice) || 0);
  const monthlyRent = Math.max(0, Number(inputs.monthlyRent) || 0);
  const vacancyRate = Math.max(0, Math.min(100, Number(inputs.vacancyRate) || 0));
  const propertyTax = Math.max(0, Number(inputs.propertyTax) || 0);
  const maintenanceFees = Math.max(0, Number(inputs.maintenanceFees) || 0);
  const insuranceRepairs = Math.max(0, Number(inputs.insuranceRepairs) || 0);
  const closingCosts = Math.max(0, Number(inputs.closingCosts) || 0);

  if (propertyPrice <= 0) {
    return {
      summary: [
        { label: "Status", value: "Enter a valid property value greater than zero.", isHighlight: true },
      ],
    };
  }

  const scheduledAnnualRent = monthlyRent * 12;
  const vacancyLoss = scheduledAnnualRent * (vacancyRate / 100);
  const effectiveAnnualRent = scheduledAnnualRent - vacancyLoss;
  const totalOperatingExpenses = propertyTax + maintenanceFees + insuranceRepairs;
  const netAnnualCashFlow = effectiveAnnualRent - totalOperatingExpenses;
  const totalAcquisitionCost = propertyPrice + closingCosts;

  const grossYield = (scheduledAnnualRent / propertyPrice) * 100;
  const capRate = (netAnnualCashFlow / propertyPrice) * 100;
  const netYield = totalAcquisitionCost > 0 ? (netAnnualCashFlow / totalAcquisitionCost) * 100 : 0;
  const expenseRatio = effectiveAnnualRent > 0 ? (totalOperatingExpenses / effectiveAnnualRent) * 100 : 0;
  const priceToRentRatio = scheduledAnnualRent > 0 ? totalAcquisitionCost / scheduledAnnualRent : 0;

  let yieldRating = "Low Residential Yield";
  if (netYield >= 6) yieldRating = "Strong Commercial / High-Yield Asset";
  else if (netYield >= 3.5) yieldRating = "Healthy Balanced Yield";
  else if (netYield >= 2) yieldRating = "Typical Metro Residential Yield";

  return {
    summary: [
      {
        label: "Net Rental Yield (After Expenses & Closing)",
        value: `${netYield.toFixed(2)}% (${yieldRating})`,
        isHighlight: true,
      },
      {
        label: "Gross Rental Yield",
        value: `${grossYield.toFixed(2)}%`,
        isHighlight: true,
      },
      {
        label: "Cap Rate (NOI ÷ Property Value)",
        value: `${capRate.toFixed(2)}%`,
      },
      {
        label: "Effective Annual Gross Rent",
        value: Math.round(effectiveAnnualRent),
        isCurrency: true,
      },
      {
        label: "Total Annual Operating Expenses",
        value: Math.round(totalOperatingExpenses),
        isCurrency: true,
      },
      {
        label: "Net Annual Cash Flow (NOI)",
        value: Math.round(netAnnualCashFlow),
        isCurrency: true,
      },
    ],
    chartData: [
      { name: "Net Cash Flow (NOI)", value: Math.max(0, Math.round(netAnnualCashFlow)) },
      { name: "Operating Expenses", value: Math.round(totalOperatingExpenses) },
      { name: "Vacancy Loss", value: Math.round(vacancyLoss) },
    ],
    breakup: [
      { label: "Scheduled Gross Annual Rent (12 mo)", value: scheduledAnnualRent },
      { label: `Less: Vacancy Allowance (${vacancyRate}%)`, value: vacancyLoss },
      { label: "Effective Annual Gross Rent", value: effectiveAnnualRent },
      { label: "Annual Property Tax", value: propertyTax },
      { label: "Annual Maintenance / HOA Fees", value: maintenanceFees },
      { label: "Annual Insurance & Repairs", value: insuranceRepairs },
      { label: "Total Annual Operating Expenses", value: totalOperatingExpenses },
      { label: "Net Annual Cash Flow (NOI)", value: netAnnualCashFlow, isTotal: true },
    ],
    referenceTable: {
      headers: ["Yield & Valuation Metric", "Calculated Value"],
      rows: [
        ["Total Capital Deployed (Price + Closing)", `₹${Math.round(totalAcquisitionCost).toLocaleString("en-IN")}`],
        ["Gross Rental Yield (Scheduled Rent ÷ Price)", `${grossYield.toFixed(2)}%`],
        ["Capitalization Rate (NOI ÷ Property Value)", `${capRate.toFixed(2)}%`],
        ["Net Rental Yield (NOI ÷ Total Capital)", `${netYield.toFixed(2)}%`],
        ["Monthly Net Cash Flow (Unlevered)", `₹${Math.round(netAnnualCashFlow / 12).toLocaleString("en-IN")}/mo`],
        ["Operating Expense Ratio", `${expenseRatio.toFixed(1)}% of Effective Rent`],
        ["Price-to-Rent Ratio (Gross Rent Multiplier)", `${priceToRentRatio.toFixed(1)}x`],
      ],
    },
  };
}
