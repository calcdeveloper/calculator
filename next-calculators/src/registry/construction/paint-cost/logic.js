const SQFT_PER_SQM = 10.7639104;
const LITERS_PER_GALLON = 3.785411784;

/**
 * Packs required paint liters into standard retail bucket sizes (20L, 10L, 4L, 1L)
 * minimizing leftover waste while ensuring total volume >= exact liters needed.
 */
export function computeBucketBreakdown(litersNeeded) {
  const ceilLiters = Math.ceil(Math.max(0, litersNeeded));
  if (ceilLiters === 0) return { buckets: [], totalPackedLiters: 0 };

  let rem = ceilLiters;
  const sizes = [20, 10, 4, 1];
  const counts = {};

  for (const size of sizes) {
    if (rem >= size) {
      counts[size] = Math.floor(rem / size);
      rem %= size;
    }
  }
  // If remainder is 2 or 3, packing 1x 4L bucket is often cleaner/cheaper than 3x 1L
  if (rem === 3) {
    counts[4] = (counts[4] || 0) + 1;
    rem = 0;
  } else if (rem > 0) {
    counts[1] = (counts[1] || 0) + rem;
    rem = 0;
  }

  const buckets = sizes
    .filter((s) => counts[s] > 0)
    .map((s) => ({ size: s, count: counts[s] }));

  const totalPackedLiters = buckets.reduce((sum, b) => sum + b.size * b.count, 0);
  return { buckets, totalPackedLiters };
}

/**
 * Calculates multi-room wall/ceiling areas, opening deductions, paint & primer
 * volume (L & gal), optimal bucket packs, and full material + labor cost.
 */
export function calculatePaintCost(inputs) {
  const unit = inputs.unit === "m" ? "m" : "ft";
  const rooms = Array.isArray(inputs.rooms) ? inputs.rooms : [];
  const coats = Math.max(1, Math.min(5, Math.floor(Number(inputs.coats) || 2)));
  const coverageInput = Math.max(1, Number(inputs.coverageRate) || 240); // 1-coat coverage in selected unit area/L
  const priceUnit = inputs.priceUnit === "gallon" ? "gallon" : "liter";
  const paintPriceInput = Math.max(0, Number(inputs.paintPrice) || 0);

  const includePrimer = Boolean(inputs.includePrimer);
  const primerCoverageInput = Math.max(1, Number(inputs.primerCoverage) || 110);
  const primerPricePerLiter = Math.max(0, Number(inputs.primerPrice) || 0);

  const includeLabor = Boolean(inputs.includeLabor);
  const laborRateInput = Math.max(0, Number(inputs.laborRate) || 0); // per sq ft or per sq m

  // Convert coverage & labor internally to sq ft basis for consistent cross-unit totals
  const coverageSqFtPerLiter1Coat =
    unit === "m" ? coverageInput * SQFT_PER_SQM : coverageInput;
  const primerCoverageSqFtPerLiter =
    unit === "m" ? primerCoverageInput * SQFT_PER_SQM : primerCoverageInput;
  const laborRatePerSqFt =
    unit === "m" ? laborRateInput / SQFT_PER_SQM : laborRateInput;
  const pricePerLiter =
    priceUnit === "gallon" ? paintPriceInput / LITERS_PER_GALLON : paintPriceInput;

  const roomResults = rooms.map((room, idx) => {
    const lengthRaw = Math.max(0, Number(room.length) || 0);
    const widthRaw = Math.max(0, Number(room.width) || 0);
    const heightRaw = Math.max(0, Number(room.height) || 0);

    const factor = unit === "m" ? 3.280839895 : 1;
    const L = lengthRaw * factor;
    const W = widthRaw * factor;
    const H = heightRaw * factor;

    const grossWallSqFt = 2 * (L + W) * H;
    const ceilingSqFt = room.includeCeiling ? L * W : 0;

    const doors = Math.max(0, Number(room.doors) || 0);
    const doorW = Math.max(0, Number(room.doorWidth) || 0) * factor;
    const doorH = Math.max(0, Number(room.doorHeight) || 0) * factor;

    const windows = Math.max(0, Number(room.windows) || 0);
    const winW = Math.max(0, Number(room.windowWidth) || 0) * factor;
    const winH = Math.max(0, Number(room.windowHeight) || 0) * factor;

    const rawDeductionSqFt = doors * doorW * doorH + windows * winW * winH;
    const totalGrossSqFt = grossWallSqFt + ceilingSqFt;
    const deductionSqFt = Math.min(totalGrossSqFt, rawDeductionSqFt);
    const netSqFt = Math.max(0, totalGrossSqFt - deductionSqFt);

    const effectiveMultiCoatSpread = coverageSqFtPerLiter1Coat / coats;
    const paintLiters = effectiveMultiCoatSpread > 0 ? netSqFt / effectiveMultiCoatSpread : 0;
    const primerLiters = includePrimer && primerCoverageSqFtPerLiter > 0
      ? netSqFt / primerCoverageSqFtPerLiter
      : 0;
    const roomPaintCost = paintLiters * pricePerLiter;
    const roomPrimerCost = primerLiters * primerPricePerLiter;
    const roomLaborCost = includeLabor ? netSqFt * laborRatePerSqFt : 0;

    return {
      id: room.id || `r-${idx}`,
      name: room.name?.trim() || `Room ${idx + 1}`,
      grossWallSqFt,
      ceilingSqFt,
      deductionSqFt,
      netSqFt,
      netSqM: netSqFt / SQFT_PER_SQM,
      paintLiters,
      primerLiters,
      roomTotalCost: roomPaintCost + roomPrimerCost + roomLaborCost,
    };
  });

  const totalGrossWallSqFt = roomResults.reduce((s, r) => s + r.grossWallSqFt, 0);
  const totalCeilingSqFt = roomResults.reduce((s, r) => s + r.ceilingSqFt, 0);
  const totalDeductionSqFt = roomResults.reduce((s, r) => s + r.deductionSqFt, 0);
  const totalNetSqFt = roomResults.reduce((s, r) => s + r.netSqFt, 0);
  const totalNetSqM = totalNetSqFt / SQFT_PER_SQM;

  const exactPaintLiters = roomResults.reduce((s, r) => s + r.paintLiters, 0);
  const exactPaintGallons = exactPaintLiters / LITERS_PER_GALLON;
  const exactPrimerLiters = roomResults.reduce((s, r) => s + r.primerLiters, 0);

  const paintPack = computeBucketBreakdown(exactPaintLiters);
  const primerPack = computeBucketBreakdown(exactPrimerLiters);

  // Cost based on recommended purchase volume (packed liters) or exact liters?
  // Using recommended packed liters matches real store checkout; also expose exact material cost!
  const paintCost = exactPaintLiters * pricePerLiter;
  const paintCostPacked = paintPack.totalPackedLiters * pricePerLiter;
  const primerCost = includePrimer ? exactPrimerLiters * primerPricePerLiter : 0;
  const laborCost = includeLabor ? totalNetSqFt * laborRatePerSqFt : 0;
  const grandTotalExact = paintCost + primerCost + laborCost;
  const grandTotalPacked = paintCostPacked + (includePrimer ? primerPack.totalPackedLiters * primerPricePerLiter : 0) + laborCost;

  return {
    unit,
    coats,
    totalGrossWallSqFt,
    totalCeilingSqFt,
    totalDeductionSqFt,
    totalNetSqFt,
    totalNetSqM,
    exactPaintLiters,
    exactPaintGallons,
    exactPrimerLiters,
    paintPack,
    primerPack,
    paintCost,
    primerCost,
    laborCost,
    grandTotalExact,
    grandTotalPacked,
    effectiveSpreadSqFt: coverageSqFtPerLiter1Coat / coats,
    rooms: roomResults,
  };
}
