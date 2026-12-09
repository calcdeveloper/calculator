import React from "react";
import Link from "next/link";

export default function PaintCostContent() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I calculate painting cost room by room accurately?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Measure each room's length, width, and wall height. Compute gross wall area as 2 × (Length + Width) × Height, add ceiling area (Length × Width) if painting the ceiling, and subtract door and window opening areas. Multiply net paintable area by coats divided by 1-coat coverage to find liters needed, add 1-coat primer if required, and add labor cost per square foot.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between this Paint Cost Calculator by Room and a single-room paint estimator?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A single-room estimator calculates one room at a time without aggregating bucket sizes or labor charges. This multi-room Paint Cost Calculator combines unlimited rooms in Feet or Meters, supports custom door/window dimensions, converts liters to gallons, packs optimal 20L/10L/4L/1L buckets, and calculates paint, primer, and labor totals together.",
        },
      },
      {
        "@type": "Question",
        name: "What is the standard coverage rate per liter of interior emulsion paint?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most luxury and premium interior emulsions deliver 220 to 270 sq ft per liter for 1 coat, which equals 110 to 135 sq ft per liter for a standard 2-coat finish on smooth puttied walls. Economy distemper and rough exterior paints absorb faster, yielding 60 to 110 sq ft per liter for 2 coats.",
        },
      },
      {
        "@type": "Question",
        name: "Should I subtract doors and windows from wall painting area?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, for material calculation you should always subtract large door and window openings so you do not overbuy expensive paint. Note that painting contractors sometimes omit small deductions under 10 sq ft in labor quotes to compensate for extra cutting-in labor around frames and trims.",
        },
      },
      {
        "@type": "Question",
        name: "How many coats of paint and primer do interior walls need?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Freshly plastered or puttied walls require 1 coat of primer followed by 2 coats of top-coat emulsion. Repainting an undamaged wall in a nearly identical light shade may need only 1 to 2 coats of paint without full re-priming, whereas switching from a dark shade to white often takes 1 coat of primer plus 3 coats of paint.",
        },
      },
      {
        "@type": "Question",
        name: "Why is buying a 20-liter or 10-liter bucket cheaper than multiple 1-liter cans?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Retail paint prices per liter drop by 12% to 22% as pack size increases from 1L tins to 4L, 10L, and 20L pails. Grouping all bedrooms sharing the same base white or neutral shade in one multi-room calculation lets you purchase larger 20L buckets instead of costly small cans.",
        },
      },
      {
        "@type": "Question",
        name: "How much does painting labor cost per square foot in India?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Repainting labor (cleaning, touch-up putty, 1 primer, 2 coats) typically costs ₹12 to ₹20 per sq ft of carpet or wall area depending on city and finish quality. Fresh new-home painting involving two full coats of wall putty, sanding, primer, and luxury emulsion ranges from ₹22 to ₹38 per sq ft.",
        },
      },
      {
        "@type": "Question",
        name: "How do I convert square feet to square meters and liters to gallons?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Divide square feet by 10.7639 to convert to square meters (100 sq ft ≈ 9.29 sq m), and divide liters by 3.7854 to convert to US gallons (1 gallon ≈ 3.79 liters). Our calculator supports instant ft/m and liter/gallon switching automatically.",
        },
      },
      {
        "@type": "Question",
        name: "Does ceiling paint use the same emulsion as walls?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ceilings are usually painted in flat matte white emulsion rather than glossy or luxury washable wall shades, because flat finishes hide plaster waves and reflect diffused room light cleanly. Toggle Ceiling off on rooms where ceilings use a separate budget paint.",
        },
      },
      {
        "@type": "Question",
        name: "What is the standard size of doors and windows in Indian homes?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A standard interior bedroom door measures 3 ft × 7 ft (21 sq ft), main entrance doors measure 3.5 ft × 7 ft (24.5 sq ft), and typical sliding windows measure 4 ft × 4 ft (16 sq ft) or 5 ft × 4 ft (20 sq ft). You can edit door and window widths and heights per room directly in this calculator.",
        },
      },
      {
        "@type": "Question",
        name: "Should I apply wall putty before primer and paint?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "On new bare cement plaster, applying two thin coats of white cement-based wall putty fills pinholes and creates a smooth surface before priming, cutting top-coat paint absorption by 20% to 30%. On previously painted walls in sound condition, spot putty touch-ups suffice.",
        },
      },
      {
        "@type": "Question",
        name: "How do painters quote—by floor carpet area or net wall paintable area?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Professional painting quotes specify either net wall-plus-ceiling paintable area (e.g., ₹16–₹22/sq ft) or approximate carpet-area multipliers (roughly 3.0 to 3.5 times floor area for standard 10-ft ceilings). Calculating actual net wall area eliminates guesswork when comparing contractor bids.",
        },
      },
      {
        "@type": "Question",
        name: "How much extra paint should I keep for touch-ups?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Packing exact liters into whole retail buckets (for example, buying 11L when 10.71L is calculated) naturally builds a tiny spare buffer. For deep custom-tinted accent walls, save roughly 0.5 to 1 liter sealed tightly for post-move-in furniture scuff touch-ups.",
        },
      },
      {
        "@type": "Question",
        name: "Does rough plaster or textured exterior masonry need more paint?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Rough sand-faced exterior plaster and porous unputtied masonry absorb 35% to 55% more paint than smooth interior gypsum or putty surfaces. Reduce the 1-coat coverage rate from 240 sq ft/L down to 110–140 sq ft/L when estimating rough exterior walls.",
        },
      },
    ],
  };

  return (
    <div className="space-y-10 text-gray-700 leading-relaxed mt-8 max-w-4xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* OVERVIEW & SEARCH INTENT */}
      <section>
        <h2 className="text-2xl sm:text-3xl font-bold text-calc-black mb-4">
          Plan Multi-Room Painting Budgets Precisely with the Paint Cost Calculator by Room
        </h2>
        <p className="mb-4">
          Painting a house or renovating an apartment almost always runs over budget for one predictable reason: homeowners guess paint quantities based on floor carpet area instead of calculating true wall-plus-ceiling paintable surface area room by room. A 1,000 sq ft flat does not have 1,000 sq ft of paintable surface—depending on ceiling height, internal partition walls, passageways, and window sizes, it typically holds <strong>2,600 to 3,400 sq ft of actual wall and ceiling area</strong>. Guessing poorly leads either to costly last-minute runs for extra tinted buckets that fail to match original batch shades, or to expensive 4-liter cans sitting unopened in storage for years.
        </p>
        <p className="mb-4">
          Our <strong>Paint Cost Calculator by Room</strong> replaces rough thumb rules with exact architectural surface geometry. Using the interactive multi-room builder, you can add as many rooms as your home, office, clinic, or renovation project requires, enter exact length, width, and floor-to-ceiling height in either <strong>Feet (ft)</strong> or <strong>Meters (m)</strong>, toggle ceiling painting individually per room, and enter custom door and window counts and dimensions so sliding glass doors, French windows, and archways are deducted accurately.
        </p>
        <p className="mb-4">
          Beyond raw square footage, the calculator computes exact <strong>paint volume in both Liters and US Gallons</strong> for 1, 2, or 3 coats, packs your total liters into the most economical retail container combination (<strong>20L, 10L, 4L, and 1L buckets</strong>), prices optional <strong>wall primer</strong> and <strong>contractor labor</strong> per sq ft or sq m, and displays a room-by-room cost table alongside a visual material-versus-labor pie chart. Whether you are a DIY homeowner budgeting one weekend bedroom or a civil contractor preparing a transparent multi-room bill of quantities (BOQ), every calculation runs instantaneously in your browser.
        </p>
        <p>
          Need only a fast single-wall or single-room liter check without multi-room budgeting? Try our quick companion{" "}
          <Link href="/calculator/construction/paint" className="text-calc-green font-semibold underline">
            Room &amp; Exterior Paint Calculator
          </Link>{" "}
          for rapid single-space estimates.
        </p>
      </section>

      {/* STEP-BY-STEP USAGE GUIDE */}
      <section className="bg-gray-50 p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          How to Use the Paint Cost Calculator by Room Step by Step
        </h2>
        <p className="mb-4">
          Grab a standard measuring tape, laser distance meter, or your apartment&apos;s architectural floor plan and walk through these six simple steps to generate a complete, contractor-verifiable bill of quantities (BOQ) and project budget:
        </p>
        <ol className="list-decimal pl-6 space-y-3 mb-6">
          <li>
            <strong>Select Measurement Unit (Feet vs. Meters):</strong> Click <em>Feet (ft)</em> or <em>Meters (m)</em> at the top. Switching units automatically converts all existing room dimensions, door and window opening sizes, 1-coat coverage rates, primer spread rates, and labor rates cleanly without losing your entries.
          </li>
          <li>
            <strong>Build Your Room List:</strong> Rename the pre-loaded rooms (such as Living Room and Master Bedroom) and click <em>Add Another Room</em> for kitchens, guest bedrooms, foyers, study rooms, or utility balconies. For each room, enter wall Length, Width, and clear floor-to-ceiling Height, and check or uncheck <em>Ceiling</em> depending on whether that ceiling uses the exact same paint batch or a separate flat white ceiling emulsion.
          </li>
          <li>
            <strong>Specify Door &amp; Window Deductions per Room:</strong> Enter the count and exact width &times; height of doors and windows in each room. Standard defaults (3 &times; 7 ft doors and 4 &times; 4 ft windows) can be overridden per room—essential for living rooms with wide 8 &times; 7 ft sliding glass balcony doors, French windows, or large built-in full-height wardrobes that will not be painted.
          </li>
          <li>
            <strong>Choose Coats &amp; 1-Coat Coverage Rate:</strong> Pick 1 coat (refreshing an identical clean light shade), 2 coats (standard fresh or moderate color-change finish), or 3 coats (covering deep dark walls with bright white or pastel shades). Enter your chosen brand&apos;s 1-coat spreading rate (typically 220–270 sq ft/L for smooth interior emulsions, or ~120 sq ft/L for rough exterior surfaces).
          </li>
          <li>
            <strong>Enter Paint Price (per Liter or per Gallon):</strong> Type your dealer&apos;s quoted rate and toggle between <em>/ Liter</em> (standard across India and Europe) and <em>/ Gallon</em> (1 US gallon = 3.7854 liters, common in North America).
          </li>
          <li>
            <strong>Enable Optional Wall Primer &amp; Labor Cost:</strong> Check <em>Include 1 Coat Wall Primer</em> to budget base sealer (default ~110 sq ft/L) and check <em>Labor Rate</em> to include contractor painting charges per square foot or square meter—or toggle either off for DIY material-only estimates.
          </li>
        </ol>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          Reading Your Output Summary &amp; Bucket Packing Guide
        </h3>
        <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base">
          <li>
            <strong>Estimated Grand Total Cost &amp; Retail Bucket Total:</strong> Shows both exact theoretical cost and realistic retail store checkout total after rounding liters up to standard 20L/10L/4L/1L buckets.
          </li>
          <li>
            <strong>Paint Volume &amp; Recommended Buckets:</strong> Tells you both exact liters/gallons and the optimal container mix (for example, <code>1&times;10L + 1&times;1L</code>) so you never over-order small expensive tins.
          </li>
          <li>
            <strong>Area Audit Summary:</strong> Separates Gross Wall Area, Ceiling Area, Opening Deductions, and Net Paintable Area in both sq ft and sq m—crucial for auditing contractor invoices!
          </li>
          <li>
            <strong>Room-by-Room Breakdown Table:</strong> Lists exact net surface area, paint liters, and combined cost per room so you can spot which rooms drive your renovation spend.
          </li>
        </ul>
      </section>

      {/* MATHEMATICAL FORMULAS & VARIABLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Wall Area, Opening Deduction &amp; Paint Budget Formulas Explained
        </h2>
        <p className="mb-4">
          Every civil estimator and quantity surveyor calculates interior paint requirements using straightforward three-dimensional room geometry. Here are the exact equations executed across every room in your list:
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          1. Room Surface Area &amp; Deduction Equations
        </h3>
        <div className="bg-slate-900 text-slate-100 p-5 rounded-xl font-mono text-xs sm:text-sm space-y-2 mb-6 overflow-x-auto">
          <div>Gross Wall Area = 2 &times; (Length + Width) &times; Height</div>
          <div>Ceiling Area = Length &times; Width (if Ceiling toggled ON)</div>
          <div>Opening Deductions = (Doors &times; Door W &times; Door H) + (Windows &times; Win W &times; Win H)</div>
          <div>Net Paintable Area<sub>room</sub> = max(0, Gross Wall Area + Ceiling Area &minus; Opening Deductions)</div>
          <div>Total Net Area = &Sigma; Net Paintable Area<sub>room</sub></div>
        </div>
        <p className="text-sm text-gray-600 mb-6">
          Notice why perimeter-based calculation beats carpet-area rules of thumb: a square 12 &times; 12 ft room (144 sq ft floor) has 48 ft of wall perimeter, whereas a narrow 18 &times; 8 ft corridor room (also 144 sq ft floor!) has 52 ft of wall perimeter—creating 8.3% more wall surface despite identical floor area.
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          2. Paint Volume, Primer Volume &amp; Multi-Coat Spread Rate
        </h3>
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm font-mono text-xs sm:text-sm text-calc-black space-y-2 mb-6 overflow-x-auto">
          <div>Effective Multi-Coat Coverage = 1-Coat Coverage Rate &divide; Number of Coats</div>
          <div>Paint Needed (Liters) = Total Net Area &divide; Effective Multi-Coat Coverage</div>
          <div>Paint Needed (US Gallons) = Paint Needed (Liters) &divide; 3.78541</div>
          <div>Primer Needed (Liters) = Total Net Area &divide; Primer Coverage Rate</div>
        </div>
        <p className="text-sm text-gray-600 mb-6">
          Most Indian paint datasheets print coverage in <em>&ldquo;sq ft per liter for 2 coats&rdquo;</em> (e.g., 120–140 sq ft/L), which corresponds to a 1-coat spreading rate of 240–280 sq ft/L. Dividing 1-coat coverage by the selected number of coats ensures 1-coat, 2-coat, and 3-coat jobs scale consistently without arithmetic errors.
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          3. Material, Labor &amp; Retail Bucket Cost Equations
        </h3>
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm font-mono text-xs sm:text-sm text-calc-black space-y-2 mb-4 overflow-x-auto">
          <div>Paint Material Cost = Paint Liters &times; Price per Liter</div>
          <div>Primer Cost = Primer Liters &times; Primer Price per Liter</div>
          <div>Labor Cost = Total Net Area &times; Labor Rate per Unit Area</div>
          <div>Grand Total Project Cost = Paint Material Cost + Primer Cost + Labor Cost</div>
        </div>
        <p className="text-sm text-gray-600 mb-6">
          When visiting the hardware store, our bucket-packing logic rounds exact liters up to whole retail pails using 20L, 10L, 4L, and 1L sizes—eliminating awkward leftover fractions while showing both exact theoretical cost and retail bucket checkout cost. If your dealer quotes paint per US Gallon instead of per Liter, the calculator divides gallon price by 3.78541 automatically so international and domestic pricing stay seamless.
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          4. Understanding Room Perimeter Ratios &amp; Ceiling Share
        </h3>
        <p className="text-sm text-gray-600">
          In standard 10-foot ceiling residential rooms, four walls contribute roughly 74%–78% of total paintable surface while the ceiling contributes 22%–26%. In commercial halls with 14-foot ceilings, walls jump past 84% of surface area. Toggle ceilings off for rooms receiving acoustic tiles, gypsum POP false ceilings, or separate flat white ceiling distemper so your primary wall paint budget remains exact.
        </p>
      </section>

      {/* 4 DETAILED WORKED EXAMPLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          4 Worked Multi-Room Painting Examples (Beginner to Edge Case)
        </h2>
        <p className="mb-6">
          Verify your own project estimates against these four realistic residential scenarios calculated directly through our multi-room engine:
        </p>

        <div className="space-y-6">
          {/* Example 1 */}
          <div className="border-l-4 border-emerald-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 1 (Beginner): Single DIY Bedroom Refresh (Material Only, No Primer)
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Inputs:</strong> One 12 &times; 10 &times; 10 ft bedroom with ceiling ON, 1 door (3 &times; 7 ft = 21 sq ft), 1 window (4 &times; 4 ft = 16 sq ft). 2 coats @ 240 sq ft/L 1-coat spread (120 sq ft/L for 2 coats), ₹400/L paint, Primer OFF, Labor OFF.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Gross Wall + Ceiling Area:</strong> 440 + 120 = 560 sq ft</div>
              <div><strong>Door + Window Deductions:</strong> 37 sq ft &rarr; Net: 523 sq ft (48.6 sq m)</div>
              <div><strong>Paint Volume Needed:</strong> 4.36 L (1.15 gal)</div>
              <div><strong>Recommended Retail Buckets:</strong> 1&times;4L + 1&times;1L (5 L total)</div>
              <div className="text-calc-green font-bold"><strong>Exact Paint Cost:</strong> ₹1,743</div>
              <div className="text-calc-green font-bold"><strong>Retail Bucket Cost (5L):</strong> ₹2,000</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Takeaway:</strong> For a single weekend DIY repaint over clean existing walls, 1&times;4L bucket plus 1&times;1L tin covers 2 full coats across walls and ceiling with ~0.64 L left for future touch-ups.
            </p>
          </div>

          {/* Example 2 */}
          <div className="border-l-4 border-blue-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 2 (Intermediate): Two-Room Living + Master Bedroom Full Repaint with Primer &amp; Labor
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Inputs:</strong> Living Room (16 &times; 12 &times; 10 ft, ceiling ON, 1 door, 2 windows) + Master Bedroom (13 &times; 11 &times; 10 ft, ceiling ON, 1 door, 1 window). 2 coats @ 240 sq ft/L, ₹450/L paint, 1 coat primer @ 110 sq ft/L (₹220/L), Contractor labor ₹18/sq ft.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Gross Walls + Ceilings:</strong> 1,040 + 335 = 1,375 sq ft</div>
              <div><strong>Deductions &rarr; Net Area:</strong> 90 sq ft &rarr; 1,285 sq ft (119.4 sq m)</div>
              <div><strong>Paint Needed:</strong> 10.71 L (2.83 gal) &rarr; Buy 1&times;10L + 1&times;1L (11 L)</div>
              <div><strong>Primer Needed:</strong> 11.68 L (₹2,570)</div>
              <div><strong>Material Split (Paint + Primer):</strong> ₹4,819 + ₹2,570 = ₹7,389</div>
              <div className="text-calc-green font-bold"><strong>Labor (₹23,130) + Materials:</strong> ₹30,519 (Bucket est: ₹30,720)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Takeaway:</strong> Notice that contractor labor (₹23,130) accounts for 75.8% of the total painting bill, while luxury emulsion and primer represent just 24.2%. Upgrading from economy to washable luxury paint increases total project budget by very little while lasting years longer!
            </p>
            <div className="mt-4 overflow-x-auto rounded-lg border border-gray-200">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="bg-gray-100 text-calc-black">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Room (Example 2)</th>
                    <th className="px-3 py-2 font-semibold text-right">Wall + Ceiling</th>
                    <th className="px-3 py-2 font-semibold text-right">Deductions</th>
                    <th className="px-3 py-2 font-semibold text-right">Net Area</th>
                    <th className="px-3 py-2 font-semibold text-right">Paint (L)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-3 py-2 font-medium">Living Room (16&times;12&times;10 ft)</td>
                    <td className="px-3 py-2 text-right">560 + 192 = 752 sq ft</td>
                    <td className="px-3 py-2 text-right">53 sq ft</td>
                    <td className="px-3 py-2 text-right font-semibold">699 sq ft</td>
                    <td className="px-3 py-2 text-right">5.83 L</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-3 py-2 font-medium">Master Bedroom (13&times;11&times;10 ft)</td>
                    <td className="px-3 py-2 text-right">480 + 143 = 623 sq ft</td>
                    <td className="px-3 py-2 text-right">37 sq ft</td>
                    <td className="px-3 py-2 text-right font-semibold">586 sq ft</td>
                    <td className="px-3 py-2 text-right">4.88 L</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Example 3 */}
          <div className="border-l-4 border-purple-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 3 (Advanced): 3-Room Metric Apartment Dark-to-Light Color Change (3 Coats, Per-Gallon Pricing)
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Inputs (Metric Mode):</strong> Hall &amp; Dining (6.5 &times; 4.2 &times; 3.0 m, 2 doors 0.9 &times; 2.1 m, 2 windows 1.5 &times; 1.2 m) + Bedroom 1 (4.2 &times; 3.6 &times; 3.0 m, 1 door, 1 win 1.2 &times; 1.2 m) + Bedroom 2 (3.6 &times; 3.3 &times; 3.0 m, 1 door, 1 win). <strong>3 coats</strong> @ 22 sq m/L 1-coat spread, ₹1,800/gallon paint (~₹475.5/L), primer @ 10 sq m/L (₹240/L), labor ₹215/sq m.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Gross Area &minus; Deductions:</strong> 206.7 &minus; 14.0 = 192.7 sq m (2,073.8 sq ft)</div>
              <div><strong>Paint Volume (3 Coats):</strong> 26.27 L (6.94 gal)</div>
              <div><strong>Recommended Buckets:</strong> 1&times;20L + 1&times;4L + 3&times;1L (27 L)</div>
              <div><strong>Primer Needed:</strong> 19.27 L (₹4,624)</div>
              <div><strong>Paint + Labor Split:</strong> Paint ₹12,493 + Labor ₹41,422</div>
              <div className="text-calc-green font-bold"><strong>Grand Total (Exact / Bucket):</strong> ₹58,538 / ₹59,061</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Takeaway:</strong> Switching from a deep dark wall shade to bright off-white requires 3 full coats instead of 2—increasing paint volume by 50% (from 17.5 L to 26.3 L) and justifying a bulk 20L drum purchase.
            </p>
            <div className="mt-4 overflow-x-auto rounded-lg border border-gray-200">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="bg-gray-100 text-calc-black">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Room (Metric 3-Coat Job)</th>
                    <th className="px-3 py-2 font-semibold text-right">Net Area (sq m)</th>
                    <th className="px-3 py-2 font-semibold text-right">Paint (L)</th>
                    <th className="px-3 py-2 font-semibold text-right">Primer (L)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-3 py-2 font-medium">Hall &amp; Dining (6.5&times;4.2&times;3.0 m)</td>
                    <td className="px-3 py-2 text-right">84.1 sq m</td>
                    <td className="px-3 py-2 text-right">11.47 L</td>
                    <td className="px-3 py-2 text-right">8.41 L</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-3 py-2 font-medium">Bedroom 1 (4.2&times;3.6&times;3.0 m)</td>
                    <td className="px-3 py-2 text-right">58.6 sq m</td>
                    <td className="px-3 py-2 text-right">7.99 L</td>
                    <td className="px-3 py-2 text-right">5.86 L</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium">Bedroom 2 (3.6&times;3.3&times;3.0 m)</td>
                    <td className="px-3 py-2 text-right">50.0 sq m</td>
                    <td className="px-3 py-2 text-right">6.81 L</td>
                    <td className="px-3 py-2 text-right">5.00 L</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Example 4 */}
          <div className="border-l-4 border-amber-500 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 4 (Edge Case): Glass-Heavy Sunroom / Balcony Room (No Ceiling, Large Sliding Doors)
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Inputs:</strong> 14 &times; 10 &times; 10 ft sunroom with Ceiling OFF, 2 wide sliding glass balcony doors (6 &times; 7 ft each = 84 sq ft), and 2 large windows (5 &times; 5 ft each = 50 sq ft). 2 coats exterior weatherproof emulsion @ 180 sq ft/L 1-coat spread (90 sq ft/L for 2 coats), ₹600/L paint, Primer OFF, Labor ₹20/sq ft.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Gross Wall Area (Ceiling OFF):</strong> 480 sq ft</div>
              <div><strong>Large Glass Deductions:</strong> 134 sq ft (27.9% of wall area!)</div>
              <div><strong>Net Paintable Area:</strong> 346 sq ft (32.1 sq m)</div>
              <div><strong>Paint Volume &amp; Bucket:</strong> 3.84 L (1.02 gal) &rarr; Buy 1&times;4L bucket</div>
              <div><strong>Paint Cost + Labor:</strong> ₹2,307 + ₹6,920</div>
              <div className="text-calc-green font-bold"><strong>Grand Total (Exact / 4L Bucket):</strong> ₹9,227 / ₹9,320</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Takeaway:</strong> Standard fixed deductions would have subtracted only 37–50 sq ft instead of the true 134 sq ft of floor-to-ceiling sliding glass—causing you to buy 1.5 extra liters of costly ₹600/L exterior paint unnecessarily!
            </p>
          </div>
        </div>
      </section>

      {/* BENCHMARK TABLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Paint Coverage Rates, Finish Tiers &amp; Home Budget Benchmarks
        </h2>
        <p className="mb-4">
          Different paint chemistries vary widely in resin density, scrub resistance, and per-liter spread. Use this reference table to enter accurate coverage and material pricing for your selected finish:
        </p>

        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-calc-green text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Paint Category</th>
                <th className="px-4 py-3 font-semibold">1-Coat Spread</th>
                <th className="px-4 py-3 font-semibold">2-Coat Effective Spread</th>
                <th className="px-4 py-3 font-semibold">Typical Price / Liter</th>
                <th className="px-4 py-3 font-semibold">Finish &amp; Best Use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">Luxury Interior Emulsion (Royale / Velvet)</td>
                <td className="px-4 py-3">250 – 280 sq ft/L</td>
                <td className="px-4 py-3">125 – 140 sq ft/L</td>
                <td className="px-4 py-3">₹500 – ₹750 / L</td>
                <td className="px-4 py-3">High washability, stain-resistant living &amp; bedrooms</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Premium Interior Emulsion (Apcolite / Easy Clean)</td>
                <td className="px-4 py-3">220 – 260 sq ft/L</td>
                <td className="px-4 py-3">110 – 130 sq ft/L</td>
                <td className="px-4 py-3">₹350 – ₹480 / L</td>
                <td className="px-4 py-3">Balanced durability &amp; soft sheen for family homes</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Economy Interior Emulsion (Tractor / Bison)</td>
                <td className="px-4 py-3">200 – 240 sq ft/L</td>
                <td className="px-4 py-3">100 – 120 sq ft/L</td>
                <td className="px-4 py-3">₹180 – ₹280 / L</td>
                <td className="px-4 py-3">Matte budget finish for rentals &amp; ceilings</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Acrylic Distemper (Water-Based)</td>
                <td className="px-4 py-3">160 – 190 sq ft/L</td>
                <td className="px-4 py-3">80 – 95 sq ft/L</td>
                <td className="px-4 py-3">₹80 – ₹130 / L</td>
                <td className="px-4 py-3">Low-cost temporary / commercial storage walls</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Exterior Weathercoat Emulsion (Apex / Ultima)</td>
                <td className="px-4 py-3">110 – 140 sq ft/L</td>
                <td className="px-4 py-3">55 – 70 sq ft/L</td>
                <td className="px-4 py-3">₹320 – ₹620 / L</td>
                <td className="px-4 py-3">UV, rain &amp; algae shield on exterior masonry</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Interior Wall Primer (Water-Based)</td>
                <td className="px-4 py-3">100 – 130 sq ft/L</td>
                <td className="px-4 py-3">1 coat standard</td>
                <td className="px-4 py-3">₹180 – ₹260 / L</td>
                <td className="px-4 py-3">Seals putty &amp; boosts topcoat coverage</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3 mt-8">
          Paint Sheen &amp; Finish Guide: Choosing the Right Gloss Level by Room
        </h3>
        <p className="mb-4 text-sm text-gray-600">
          Selecting the wrong sheen causes either un-cleanable scuff marks in busy hallways or glaring light reflections on uneven ceiling plaster. Match paint sheen to room function using this reference matrix:
        </p>
        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-calc-green text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Sheen / Finish Level</th>
                <th className="px-4 py-3 font-semibold">Washability</th>
                <th className="px-4 py-3 font-semibold">Hides Wall Imperfections?</th>
                <th className="px-4 py-3 font-semibold">Recommended Rooms</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">Flat / Dead Matte (0%–5% gloss)</td>
                <td className="px-4 py-3">Low</td>
                <td className="px-4 py-3 text-calc-green font-semibold">Excellent</td>
                <td className="px-4 py-3">Ceilings, low-traffic formal rooms, uneven plaster</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Soft Sheen / Eggshell (10%–20%)</td>
                <td className="px-4 py-3">Good</td>
                <td className="px-4 py-3">Very Good</td>
                <td className="px-4 py-3">Living rooms, master bedrooms, guest bedrooms</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Luxury Satin / Silk (25%–35%)</td>
                <td className="px-4 py-3 text-calc-green font-semibold">Very High</td>
                <td className="px-4 py-3">Moderate (needs smooth putty)</td>
                <td className="px-4 py-3">Kids&apos; rooms, dining areas, stairwells, hallways</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Semi-Gloss / Enamel (40%–65%)</td>
                <td className="px-4 py-3 text-calc-green font-semibold">Maximum</td>
                <td className="px-4 py-3">Low (highlights ripples)</td>
                <td className="px-4 py-3">Kitchen splashbacks, trims, doors, bathroom dado</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3 mt-8">
          Retail Bucket Size Economics: Why Multi-Room Batching Saves 15%–22%
        </h3>
        <p className="mb-4 text-sm text-gray-600">
          Retail paint prices scale steeply downward as bucket size grows. Calculating all rooms sharing one base color simultaneously lets our packing engine assign 20L drums and 10L buckets instead of costly 1L tins:
        </p>
        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Retail Pack Size</th>
                <th className="px-4 py-3 font-semibold text-right">Typical Luxury Price</th>
                <th className="px-4 py-3 font-semibold text-right">Effective Rate / Liter</th>
                <th className="px-4 py-3 font-semibold">Best Usage Scenario</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">1 Liter Tin</td>
                <td className="px-4 py-3 text-right">₹540</td>
                <td className="px-4 py-3 text-right">₹540 / L (Baseline)</td>
                <td className="px-4 py-3">Small accent strips, trims, and touch-up spares</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">4 Liter Bucket</td>
                <td className="px-4 py-3 text-right">₹1,940</td>
                <td className="px-4 py-3 text-right">₹485 / L (10% saved)</td>
                <td className="px-4 py-3">Single-bedroom accent walls or small study</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">10 Liter Bucket</td>
                <td className="px-4 py-3 text-right">₹4,550</td>
                <td className="px-4 py-3 text-right">₹455 / L (16% saved)</td>
                <td className="px-4 py-3">Two bedrooms or large master suite + ceiling</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">20 Liter Drum</td>
                <td className="px-4 py-3 text-right">₹8,500</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">₹425 / L (21% saved)</td>
                <td className="px-4 py-3">Whole-house neutral base across living + bedrooms</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3">
          Typical Indian Apartment Full-Painting Budget Guide (Material + Labor)
        </h3>
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Home Size</th>
                <th className="px-4 py-3 font-semibold text-right">Est. Net Paintable Area</th>
                <th className="px-4 py-3 font-semibold text-right">Est. Paint (2 Coats)</th>
                <th className="px-4 py-3 font-semibold text-right">Repaint Budget (Mid-Tier)</th>
                <th className="px-4 py-3 font-semibold text-right">Fresh Putty + Luxury Paint</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">1-BHK (~550 sq ft carpet)</td>
                <td className="px-4 py-3 text-right">1,600 – 1,900 sq ft</td>
                <td className="px-4 py-3 text-right">14 – 17 L</td>
                <td className="px-4 py-3 text-right">₹28,000 – ₹38,000</td>
                <td className="px-4 py-3 text-right">₹48,000 – ₹65,000</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">2-BHK (~950 sq ft carpet)</td>
                <td className="px-4 py-3 text-right">2,700 – 3,200 sq ft</td>
                <td className="px-4 py-3 text-right">23 – 28 L</td>
                <td className="px-4 py-3 text-right">₹48,000 – ₹68,000</td>
                <td className="px-4 py-3 text-right">₹85,000 – ₹1,15,000</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">3-BHK (~1,400 sq ft carpet)</td>
                <td className="px-4 py-3 text-right">3,900 – 4,600 sq ft</td>
                <td className="px-4 py-3 text-right">33 – 40 L</td>
                <td className="px-4 py-3 text-right">₹72,000 – ₹98,000</td>
                <td className="px-4 py-3 text-right">₹1,25,000 – ₹1,70,000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* KEY FACTORS & COMMON MISTAKES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Key Surface Factors &amp; 5 Costly Painting Estimation Mistakes
        </h2>
        <p className="mb-4">
          Even when wall geometry is measured to the inch, real-world site conditions affect paint consumption and contractor billing. Keep these surface factors and common mistakes in mind:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">1. Surface Porosity &amp; Putty Quality</h3>
            <p className="text-sm text-gray-600">
              Bare cement plaster acts like a sponge, drinking up 30%–40% more first-coat paint unless sealed with wall putty and primer. Check exact putty bag and primer requirements ahead of painting with our <Link href="/calculator/construction/putty-primer" className="text-calc-green font-semibold underline">Wall Putty &amp; Primer Calculator</Link>.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">2. Dilution Ratio Discipline</h3>
            <p className="text-sm text-gray-600">
              Over-thinning paint with excess water beyond the manufacturer&apos;s 30%–40% limit stretches coverage artificially on coat one, yet produces patchy roller streaks that require an unbudgeted third coat to hide.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">3. Deep-Base Tinted Accent Shades</h3>
            <p className="text-sm text-gray-600">
              Deep navy, emerald, terracotta, or charcoal tints contain lower titanium dioxide hiding pigment than off-whites, routinely needing 3 coats and costing ₹80–₹180/L more in colorant charges at the dealer tinting machine.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">4. Dampness &amp; Waterproofing Prep</h3>
            <p className="text-sm text-gray-600">
              Painting straight over damp bathroom-adjacent walls causes blistering within 90 days. Budget ₹25–₹45/sq ft for damp-proof elastomeric primer on affected exterior or wet-wall patches before topcoat application.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 1: Estimating Paint Volume from Carpet Area Instead of Wall Area</h3>
            <p className="text-sm">
              A 1,000 sq ft apartment has roughly 3,000 sq ft of paintable wall and ceiling area. Buying paint for 1,000 sq ft leaves your painter stranded after finishing just the living room and one bedroom!
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 2: Buying 1-Liter Cans Room by Room</h3>
            <p className="text-sm">
              Buying five separate 1L cans costs 15%–25% more per liter than one 4L + 1L pack—and if two rooms use the same shade, batching them in a single 10L or 20L bucket slashes unit material pricing dramatically.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 3: Skipping Primer When Repainting Over Chalking Walls</h3>
            <p className="text-sm">
              If wiping your palm across an old wall leaves white powder (chalking), applying expensive washable emulsion without a stabilizing primer coat causes the new paint film to peel off in sheets.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 4: Forgetting Woodwork, Doors, Grills &amp; False Ceiling Recesses</h3>
            <p className="text-sm">
              Enamel paint for wooden door frames and balcony metal grilles, plus cove-lit false ceilings, are priced separately from wall emulsions. Check gypsum ceiling areas in our <Link href="/calculator/construction/false-ceiling" className="text-calc-green font-semibold underline">False Ceiling &amp; POP Calculator</Link> before finalizing total renovation cash flow.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 5: Ignoring Batch Consistency Across Separate Store Trips</h3>
            <p className="text-sm">
              Custom computer-tinted shades can vary subtly if tinted weeks apart on uncalibrated dealer dispensers or across different base production batches. Always measure all rooms together upfront, order full packed buckets for each shade at once, and ensure the painter boxes (mixes) multiple buckets of the same color together in a clean drum before painting long continuous living-room walls.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 6: Underestimating Built-In Wardrobe &amp; Kitchen Cabinet Deductions</h3>
            <p className="text-sm">
              In furnished apartments, floor-to-ceiling wardrobes and full-height modular kitchen cabinets routinely cover 15% to 25% of wall area that does not get painted. Measure un-painted cabinetry faces and add them to your opening deductions (or shorten effective room wall length) so your multi-room material estimate avoids ordering excess emulsion buckets.
            </p>
          </div>
        </div>

        <div className="mt-6 bg-gray-50 border border-gray-200 rounded-xl p-5">
          <h3 className="font-bold text-calc-black mb-2">
            Bonus Reference: Budgeting Enamel Paint for Doors, Frames &amp; Window Grills
          </h3>
          <p className="text-sm text-gray-600">
            After deducting door and window areas from your wall emulsion total, remember to budget separate solvent-based or water-based satin enamel for wooden shutters, door frames, and steel safety grills. A standard 3 &times; 7 ft flush door painted on both sides plus frame requires roughly 0.45 to 0.60 liters of enamel across 2 coats (with wood primer on new timber), typically adding ₹550 to ₹900 per door including labor. For exterior balcony MS grills, apply one coat of red-oxide zinc chromate metal primer before two enamel finish coats to prevent rust bleed during monsoon humidity.
          </p>
        </div>
      </section>

      {/* OPTIMIZATION TIPS */}
      <section className="bg-emerald-50/60 p-6 rounded-xl border border-emerald-200">
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Pro Tips to Lower Painting Costs Without Compromising Finish
        </h2>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            <strong>Standardize One Neutral Base Color Across Common Spaces:</strong> Using one soft warm-white or greige shade across your living room, foyer, corridors, and ceilings lets you buy economical 20L drums instead of six custom-tinted 4L buckets—and eliminates shade-mismatch headaches during future touch-ups.
          </li>
          <li>
            <strong>Match Paint Grade to Room Traffic:</strong> Put high-scrub luxury washable emulsion in living rooms, kids&apos; rooms, and dining corridors, while using economical matte emulsion on ceilings and low-traffic guest closets.
          </li>
          <li>
            <strong>Separate Material Procurement from Labor Quotes:</strong> Ask contractors for a transparent <em>labor-only per-sq-ft</em> quote alongside an itemized material list verified against this calculator—eliminating hidden markups on buckets and ensuring sealed factory-tinted tins arrive on site.
          </li>
          <li>
            <strong>Verify Plastering &amp; Flooring Sequence:</strong> On new builds, complete wet tiling and grouting using our <Link href="/calculator/construction/tile" className="text-calc-green font-semibold underline">Tile Calculator</Link> and check plaster quantities via our <Link href="/calculator/construction/plastering" className="text-calc-green font-semibold underline">Plastering Material Calculator</Link> before applying final topcoats so tile-cutting dust never ruins fresh paint.
          </li>
          <li>
            <strong>Roll Paint Budget Into Overall Home Build Estimates:</strong> Painting typically accounts for 4% to 6% of total home construction budgets—cross-check against total civil outlays in our <Link href="/calculator/construction/construction-cost" className="text-calc-green font-semibold underline">House Construction Cost Estimator</Link>.
          </li>
          <li>
            <strong>Account for Custom Feature Walls Separately:</strong> If your living room or master bedroom features a bold charcoal, sage green, or terracotta accent wall, uncheck or separate that wall as its own entry (or divide its area by 1-coat spread &times; 3 coats) so deep-base tinted 1L or 4L paint prices never distort your main neutral 20L drum count.
          </li>
        </ul>

        <h3 className="font-bold text-lg text-calc-black mb-2 mt-6">
          7-Step Site Quality &amp; Material Control Checklist
        </h3>
        <ol className="list-decimal pl-6 space-y-2 text-sm text-gray-700">
          <li>Measure every room individually and generate your total net sq ft + bucket count before inviting contractor quotes.</li>
          <li>Verify factory-sealed buckets and dealer tinting receipts on Day 1 so low-grade emulsions cannot be swapped into luxury pails.</li>
          <li>Mask switchboards, door hinges, granite skirting, and window aluminum tracks with painter&apos;s tape and plastic sheeting before sanding begins.</li>
          <li>Confirm primer dries thoroughly (minimum 4–6 hours) before Coat 1, and allow full inter-coat curing between Coat 1 and Coat 2.</li>
          <li>Keep water dilution strictly within manufacturer specs (usually 300–400 ml per liter maximum for emulsions) to protect opacity and washability.</li>
          <li>Inspect finished walls at dusk using an angled work light along wall edges to catch missed roller overlap marks or uneven patches while ladders are still on site.</li>
          <li>Store 0.5–1 liter of each custom shade tightly sealed in clean dry jars with room labels for effortless future nail-hole or scuff touch-ups.</li>
        </ol>
      </section>

      {/* FAQS */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-6">
          Frequently Asked Questions (FAQs)
        </h2>
        <div className="space-y-4">
          {faqSchema.mainEntity.map((item, idx) => (
            <details
              key={idx}
              className="group bg-white border border-gray-200 rounded-lg open:shadow-md transition-all"
            >
              <summary className="font-semibold px-5 py-4 cursor-pointer text-calc-black hover:bg-gray-50 transition-colors">
                {item.name}
              </summary>
              <div className="px-5 pb-4 text-gray-600 border-t border-gray-100 pt-3 text-sm leading-relaxed">
                {item.acceptedAnswer.text}
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
