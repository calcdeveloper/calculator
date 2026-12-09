/**
 * Calculates original vs. prepaid mortgage amortization schedules supporting
 * one-time, monthly, and annual prepayments under Reduce Tenure or Reduce EMI.
 */
export function calculateHomeLoanPrepayment(inputs) {
  const principal = Math.max(0, Number(inputs.principal) || 0);
  const annualRate = Math.max(0, Number(inputs.annualRate) || 0);
  const tenureYears = Math.max(0, Math.floor(Number(inputs.tenureYears) || 0));
  const tenureMonths = Math.max(0, Math.min(11, Math.floor(Number(inputs.tenureMonths) || 0)));
  const prepaymentAmount = Math.max(0, Number(inputs.prepaymentAmount) || 0);
  const prepaymentType = inputs.prepaymentType || "one_time";
  const startMonthRaw = Math.max(1, Math.floor(Number(inputs.startMonth) || 1));
  const impactMode = inputs.impactMode || "reduce_tenure";

  const totalMonths = tenureYears * 12 + tenureMonths;

  if (principal <= 0 || totalMonths <= 0) {
    return null;
  }

  const r = annualRate / 12 / 100;
  const startMonth = Math.min(startMonthRaw, totalMonths);

  const computeEmi = (bal, months) => {
    if (months <= 0 || bal <= 0) return 0;
    if (r === 0) return bal / months;
    const factor = Math.pow(1 + r, months);
    return (bal * r * factor) / (factor - 1);
  };

  const originalEmi = computeEmi(principal, totalMonths);

  // Baseline schedule without prepayment
  let origBal = principal;
  let originalTotalInterest = 0;
  const origBalancesByMonth = [];

  for (let m = 1; m <= totalMonths; m++) {
    const interest = origBal * r;
    const principalPaid = Math.min(origBal, originalEmi - interest);
    origBal = Math.max(0, origBal - principalPaid);
    originalTotalInterest += interest;
    origBalancesByMonth.push(origBal);
  }

  const originalTotalCost = principal + originalTotalInterest;

  // Prepaid schedule simulation
  let balance = principal;
  let currentEmi = originalEmi;
  let newTotalInterest = 0;
  let totalPrepaid = 0;
  const schedule = [];

  for (let m = 1; m <= totalMonths && balance > 0.01; m++) {
    const interest = balance * r;
    const regularPrincipal = Math.min(balance, Math.max(0, currentEmi - interest));
    let balanceAfterRegular = Math.max(0, balance - regularPrincipal);

    let scheduledExtra = 0;
    if (prepaymentAmount > 0 && m >= startMonth) {
      if (prepaymentType === "one_time" && m === startMonth) {
        scheduledExtra = prepaymentAmount;
      } else if (prepaymentType === "monthly") {
        scheduledExtra = prepaymentAmount;
      } else if (prepaymentType === "annual" && (m - startMonth) % 12 === 0) {
        scheduledExtra = prepaymentAmount;
      }
    }

    const actualPrepayment = Math.min(scheduledExtra, balanceAfterRegular);
    balance = Math.max(0, balanceAfterRegular - actualPrepayment);

    newTotalInterest += interest;
    totalPrepaid += actualPrepayment;

    const scheduledPayment = regularPrincipal + interest;

    schedule.push({
      month: m,
      emi: Math.round(scheduledPayment),
      principal: Math.round(regularPrincipal),
      interest: Math.round(interest),
      prepayment: Math.round(actualPrepayment),
      balance: Math.round(balance),
      originalBalance: Math.round(origBalancesByMonth[m - 1] ?? 0),
    });

    if (impactMode === "reduce_emi" && actualPrepayment > 0 && balance > 0.01) {
      const remainingMonths = totalMonths - m;
      if (remainingMonths > 0) {
        currentEmi = computeEmi(balance, remainingMonths);
      }
    }
  }

  const newMonths = schedule.length;
  const monthsSaved = Math.max(0, totalMonths - newMonths);
  const newTotalCost = principal + newTotalInterest;
  const interestSaved = Math.max(0, originalTotalInterest - newTotalInterest);
  const interestSavedPercent =
    originalTotalInterest > 0 ? (interestSaved / originalTotalInterest) * 100 : 0;

  return {
    principal: Math.round(principal),
    originalEmi: Math.round(originalEmi),
    revisedEmi: Math.round(currentEmi),
    emiReduction: Math.max(0, Math.round(originalEmi - currentEmi)),
    originalMonths: totalMonths,
    newMonths,
    monthsSaved,
    yearsSaved: Math.floor(monthsSaved / 12),
    remMonthsSaved: monthsSaved % 12,
    revisedYears: Math.floor(newMonths / 12),
    revisedRemMonths: newMonths % 12,
    originalTotalInterest: Math.round(originalTotalInterest),
    newTotalInterest: Math.round(newTotalInterest),
    interestSaved: Math.round(interestSaved),
    interestSavedPercent: Number(interestSavedPercent.toFixed(1)),
    originalTotalCost: Math.round(originalTotalCost),
    newTotalCost: Math.round(newTotalCost),
    totalPrepaid: Math.round(totalPrepaid),
    impactMode,
    schedule,
  };
}
