import React from "react";
import Link from "next/link";

export default function RentalYieldContent() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the difference between gross rental yield and net rental yield?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Gross rental yield divides total scheduled annual rent by the property purchase price before deducting any expenses or vacancy. Net rental yield subtracts vacancy loss, property taxes, HOA or society maintenance charges, insurance, and repair reserves from annual rent, and divides that net operating income by the total acquisition cost including stamp duty, registration, and closing fees.",
        },
      },
      {
        "@type": "Question",
        name: "What is considered a good net rental yield in India?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "In Indian metro residential markets such as Mumbai, Delhi NCR, and Bengaluru, gross yields average 2.5% to 4.0% and net yields sit around 1.8% to 3.2%. Yields above 4.0% net for residential units or 6.5% to 8.5% net for Grade-A commercial spaces, co-living, or warehousing are generally considered strong.",
        },
      },
      {
        "@type": "Question",
        name: "How does cap rate differ from net rental yield?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Capitalization rate (cap rate) divides Net Operating Income (NOI) by the property's current market value or purchase price alone, whereas all-in net rental yield divides NOI by total capital deployed including stamp duty, registration, brokerage, and renovation closing costs.",
        },
      },
      {
        "@type": "Question",
        name: "Should home loan EMI or mortgage interest be included in rental yield?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Standard gross yield, net rental yield, and cap rate are unlevered property metrics, meaning they exclude debt financing so you can compare properties objectively regardless of down payment size. If you borrow at 8.5% while your net rental yield is 3.0%, you experience negative leverage on cash flow and rely on capital appreciation to make up the gap.",
        },
      },
      {
        "@type": "Question",
        name: "What vacancy rate should I assume when evaluating a rental property?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For high-demand urban apartments, assuming a 4% to 6% annual vacancy allowance (roughly two to three weeks between tenant turnovers every year) is realistic. For luxury homes, niche locations, or commercial offices, budgeting 8% to 12% protects your cash-flow projection.",
        },
      },
      {
        "@type": "Question",
        name: "Do closing and stamp duty costs significantly reduce net yield?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. In India, stamp duty, registration charges, GST on under-construction homes, and legal/brokerage fees commonly add 7% to 12% on top of the base property price. Including those sunk acquisition costs lowers your true yield by 0.25 to 0.60 percentage points.",
        },
      },
      {
        "@type": "Question",
        name: "Who pays society maintenance charges—the landlord or the tenant?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Practices vary by city and lease structure. In many Indian cities, tenants pay monthly recurring society maintenance directly, while landlords bear property tax, sinking fund levies, exterior repairs, and vacancy-period maintenance. Whenever you pay maintenance or quote rent inclusive of society charges, include the full annual amount in operating expenses.",
        },
      },
      {
        "@type": "Question",
        name: "What is a healthy operating expense ratio for residential rentals?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Well-managed residential apartments typically run an operating expense ratio of 15% to 25% of effective gross rent when excluding mortgage payments. Furnished short-term rentals or older standalone villas with steep upkeep can push operating expenses past 35% to 50%.",
        },
      },
      {
        "@type": "Question",
        name: "How is rental income taxed in India?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Under Section 24(a) of the Income Tax Act, landlords receive a flat 30% standard deduction on Net Annual Value (gross rent received minus municipal taxes paid), and the remaining 70% is taxed at your marginal income slab rate—regardless of whether you file under the Old or New Tax Regime.",
        },
      },
      {
        "@type": "Question",
        name: "What is the Price-to-Rent Ratio (Gross Rent Multiplier)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Price-to-Rent Ratio divides total acquisition cost by annual scheduled rent. A ratio below 15x signals strong rental cash flow (buying is attractive for income), 16x to 22x represents balanced territory, and above 25x indicates steep valuations where renting may be cheaper than owning unless rapid capital appreciation occurs.",
        },
      },
      {
        "@type": "Question",
        name: "Can a property have positive gross yield but negative net cash flow?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Vacation homes, high-HOA luxury condos, or properties suffering 20%+ seasonal vacancy can easily display a 3% gross yield while sinking into negative net operating cash flow once fixed society dues, municipal taxes, insurance, and repairs are deducted.",
        },
      },
      {
        "@type": "Question",
        name: "How does rental yield compare with fixed deposits or mutual funds?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Residential net yields (2%–3.5%) trail bank FDs (6.5%–7.5%) and equity mutual funds (10%–13% long-term) on pure annual cash payout. Real estate compensates only if property prices appreciate 6%–8% annually alongside 5%–7% yearly rent escalations.",
        },
      },
      {
        "@type": "Question",
        name: "Should I include a repairs reserve even for a brand-new apartment?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Even newly handed-over apartments incur repainting between tenants, plumbing fixture replacements, appliance servicing, and brokerage fees every two to three years. Setting aside 5% to 8% of annual rent (or 0.25% to 0.50% of property value) avoids overstating real cash flow.",
        },
      },
      {
        "@type": "Question",
        name: "Does furnishing an apartment improve net rental yield?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Semi-furnishing (wardrobes, modular kitchen, fans, lights, AC) often boosts rent by 15%–25% and cuts vacancy duration, raising net yield. Fully furnishing with electronics and soft goods raises rent further but carries faster depreciation and higher repair outlays.",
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
          Evaluate Real Estate Cash Flow Accurately with the Rental Yield Calculator
        </h2>
        <p className="mb-4">
          Property brochures and real estate agents almost always pitch one flattering headline figure: <em>gross rental yield</em>. When an agent tells you a ₹80,00,000 apartment rents for ₹28,000 a month and yields 4.20%, that simple ratio ignores the silent cash drains that every landlord discovers after taking possession. Stamp duty and registration add ₹5,60,000 to your upfront capital; two to three weeks of vacancy between tenants shrink annual rent collected; municipal property taxes, society maintenance fees, building insurance, repainting, and brokerage eat into what remains.
        </p>
        <p className="mb-4">
          Our <strong>Rental Yield Calculator</strong> strips away sales hype to reveal the exact unlevered earning power of any residential apartment, villa, commercial office, retail shop, or multi-unit asset. In seconds, it computes both <strong>Gross Rental Yield</strong> and true all-in <strong>Net Rental Yield</strong>, compares them against your property&apos;s standalone <strong>Capitalization Rate (Cap Rate)</strong>, tabulates your effective annual rent, totals your operating expense load, and calculates monthly and annual Net Operating Income (NOI).
        </p>
        <p className="mb-4">
          Whether you are a first-time investor weighing a rental flat against mutual funds, an NRI comparing metros across India, a commercial buyer benchmarking cap rates across warehouses and office suites, or a homeowner deciding whether to rent out your old residence or sell it and prepay your current mortgage, accurate yield math prevents locking tens of lakhs into underperforming concrete.
        </p>
        <p>
          Every number updates live inside your browser alongside a visual pie chart separating net cash flow from operating expenses and vacancy loss, a full rupee-level income statement breakdown, and a valuation benchmark table showing your Price-to-Rent Ratio (Gross Rent Multiplier) and Operating Expense Ratio.
        </p>
      </section>

      {/* STEP-BY-STEP USAGE GUIDE */}
      <section className="bg-gray-50 p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          How to Use the Rental Yield Calculator Step by Step
        </h2>
        <p className="mb-4">
          Gather realistic local market figures—checking recent closed lease listings rather than optimistic asking rents—and walk through the seven input sliders:
        </p>
        <ol className="list-decimal pl-6 space-y-3 mb-6">
          <li>
            <strong>Property Purchase Price / Market Value (₹):</strong> Enter the agreed purchase price if buying, or current realizable resale value if analyzing an existing property you already own. Using current market value rather than historical purchase price reveals whether your locked equity is earning a competitive return today.
          </li>
          <li>
            <strong>Expected Monthly Rent (₹):</strong> Enter realistic base monthly rent excluding utility bills paid directly by the tenant. If your rental is furnished, verify comparable active leases in the same building or micro-market.
          </li>
          <li>
            <strong>Annual Vacancy Rate (%):</strong> Set the realistic percentage of the year the unit sits empty between leases or during upgrades. A 5% rate equals roughly 18 vacant days per year; 8.3% equals one full vacant month per year.
          </li>
          <li>
            <strong>Annual Property Tax (₹):</strong> Input municipal corporation or local council property taxes billed annually. Check whether rented properties attract higher commercial or non-self-occupied tax assessment rates in your municipality.
          </li>
          <li>
            <strong>Annual Maintenance / Society / HOA Fees (₹):</strong> Include any recurring society maintenance, sinking fund levies, clubhouse dues, or HOA charges borne by you as the owner (and include vacancy-month dues even if tenants normally reimburse routine maintenance).
          </li>
          <li>
            <strong>Annual Insurance &amp; Repairs Reserve (₹):</strong> Enter landlord building insurance plus an amortized annual reserve for plumbing, electrical faults, appliance wear, periodic repainting, and leasing brokerage.
          </li>
          <li>
            <strong>One-Time Closing / Registration Costs (₹):</strong> Add stamp duty, property registration, legal verification, GST (if applicable), brokerage, and initial fit-out/wardrobe spending required to make the unit rent-ready. Leave at ₹0 if you only want pure market-value Cap Rate analysis.
          </li>
        </ol>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          Reading Your Output Metrics &amp; Valuation Table
        </h3>
        <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base">
          <li>
            <strong>Net Rental Yield (%):</strong> Your true unlevered annual cash return on total capital deployed (Price + Closing Costs) after every vacancy and operating deduction.
          </li>
          <li>
            <strong>Gross Rental Yield (%):</strong> Top-line scheduled annual rent divided by property price—useful for rapid first-pass neighborhood screening before deep due diligence.
          </li>
          <li>
            <strong>Cap Rate (%):</strong> Net Operating Income divided by base property value (excluding closing costs), enabling standardized apples-to-apples comparisons across institutional and commercial listings.
          </li>
          <li>
            <strong>Charges Breakup &amp; Pie Chart:</strong> Shows exactly how many rupees out of scheduled annual rent survive into Net Cash Flow versus leaking into expenses and vacancy.
          </li>
          <li>
            <strong>Yield &amp; Valuation Metric Table:</strong> Reports your monthly unlevered cash flow, Operating Expense Ratio, and Price-to-Rent Ratio (Gross Rent Multiplier).
          </li>
        </ul>
      </section>

      {/* MATHEMATICAL FORMULAS & VARIABLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Rental Yield, Cap Rate &amp; Valuation Formulas Explained
        </h2>
        <p className="mb-4">
          Real estate analysts distinguish sharply between top-line yield, net operating cash flow, and acquisition-adjusted return. Mixing up these equations causes many buyers to overestimate annual cash flow by 30% to 50%. Below are the exact equations executed by our calculator, along with how institutional appraisers interpret each variable:
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          1. Gross Rental Yield Formula
        </h3>
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm font-mono text-sm md:text-base text-calc-black mb-4 overflow-x-auto">
          Gross Rental Yield (%) = [ (Monthly Rent &times; 12) &divide; Property Value ] &times; 100
        </div>
        <p className="text-sm text-gray-600 mb-6">
          Gross yield serves strictly as a quick screening heuristic because it assumes 100% occupancy (zero vacancy), zero municipal taxes, zero society maintenance charges, zero repair reserves, and zero stamp duty or registration fees. Two apartments with identical 4.20% gross yields can diverge sharply once HOA fees and local property taxes enter the equation.
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          2. Effective Gross Rent &amp; Net Operating Income (NOI)
        </h3>
        <p className="text-sm text-gray-600 mb-3">
          Net Operating Income (NOI) is the cornerstone of global real estate valuation. It measures the recurring cash produced by the physical property itself before financing (mortgage EMIs) and personal income taxes:
        </p>
        <div className="bg-slate-900 text-slate-100 p-5 rounded-xl font-mono text-xs sm:text-sm space-y-2 mb-6 overflow-x-auto">
          <div>Scheduled Annual Rent = Monthly Rent &times; 12</div>
          <div>Vacancy Loss = Scheduled Annual Rent &times; (Vacancy Rate % &divide; 100)</div>
          <div>Effective Annual Gross Rent = Scheduled Annual Rent &minus; Vacancy Loss</div>
          <div>Total Operating Expenses = Property Tax + Maintenance/HOA + Insurance &amp; Repairs</div>
          <div>Net Annual Cash Flow (NOI) = Effective Annual Gross Rent &minus; Total Operating Expenses</div>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          3. Cap Rate vs. All-In Net Rental Yield
        </h3>
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm font-mono text-xs sm:text-sm text-calc-black space-y-2 mb-4 overflow-x-auto">
          <div>Capitalization Rate (Cap Rate %) = (NOI &divide; Property Purchase Price) &times; 100</div>
          <div>Net Rental Yield (%) = [ NOI &divide; (Property Purchase Price + One-Time Closing Costs) ] &times; 100</div>
        </div>
        <p className="mb-6 text-sm text-gray-600">
          Notice why both metrics appear side-by-side: brokers quote Cap Rate on base property price, while your bank account experienced the full upfront outflow including 7%–10% stamp duty, registration, and fit-outs. On a ₹80 lakh flat with ₹5.6 lakh closing costs, an apparent 3.50% Cap Rate translates to a 3.27% Net Rental Yield on actual capital invested. When comparing resale properties across different Indian states where stamp duty varies from 4% to 8%, all-in Net Rental Yield prevents state-tax distortion.
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          4. Operating Expense Ratio &amp; Price-to-Rent Ratio (GRM)
        </h3>
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm font-mono text-xs sm:text-sm text-calc-black space-y-2 mb-4 overflow-x-auto">
          <div>Operating Expense Ratio (%) = (Total Operating Expenses &divide; Effective Annual Gross Rent) &times; 100</div>
          <div>Price-to-Rent Ratio (GRM) = (Property Price + Closing Costs) &divide; Scheduled Annual Rent</div>
        </div>
        <p className="text-sm text-gray-600 mb-6">
          The Price-to-Rent Ratio measures how many years of gross scheduled rent it would take to pay back your acquisition cost before expenses. Markets with ratios above 25x strongly favor renting over buying purely for yield unless capital appreciation accelerates.
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          5. Post-Tax Rental Income &amp; Leverage Check (Section 24(a) &amp; Home Loan Spread)
        </h3>
        <p className="text-sm text-gray-600 mb-3">
          In India, residential rental income receives a flat 30% statutory deduction under Section 24(a) of the Income Tax Act for repairs and upkeep after subtracting municipal property taxes actually paid by the landlord:
        </p>
        <div className="bg-white p-4 rounded-lg border border-gray-200 font-mono text-xs sm:text-sm text-calc-black space-y-1.5 mb-3 overflow-x-auto">
          <div>Net Annual Value (NAV) = Actual Rent Received &minus; Municipal Property Taxes Paid</div>
          <div>Taxable Rental Income = NAV &times; 0.70 (after 30% Section 24(a) Standard Deduction)</div>
        </div>
        <p className="text-sm text-gray-600">
          For an investor in the 30% marginal tax slab (+4% cess = 31.2%), effective tax on Net Annual Value equals 21.84%. Thus, a 3.20% pre-tax residential yield translates to roughly 2.50% post-tax cash return if debt-free. If you borrow at 8.50%, remember that let-out property interest deductions under Section 24(b) are governed by set-off caps under the Old Regime (and limited strictly to taxable rental income under the New Tax Regime).
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2 mt-6">
          6. Reverse Engineering Your Target Offer Price from Desired Net Yield
        </h3>
        <p className="text-sm text-gray-600 mb-3">
          Sophisticated commercial and residential buyers do not accept a seller&apos;s asking price passively—they calculate the maximum purchase price that still satisfies their required net yield or cap rate hurdle:
        </p>
        <div className="bg-white p-4 rounded-lg border border-gray-200 font-mono text-xs sm:text-sm text-calc-black space-y-1.5 mb-3 overflow-x-auto">
          <div>Maximum Total Capital Basis = Annual NOI &divide; (Target Net Yield % &divide; 100)</div>
          <div>Maximum Bid Price = Maximum Total Capital Basis &divide; (1 + Closing Cost Fraction)</div>
        </div>
        <p className="text-sm text-gray-600">
          For instance, if an apartment realistically produces ₹3,77,760 in annual Net Operating Income and you refuse to buy below a 3.50% net yield with 7% state registration costs, your Maximum Total Capital Basis is ₹1,07,93,143 and your disciplined Maximum Bid Price is ₹1,00,87,050—giving you an objective negotiation anchor instead of emotional bidding.
        </p>
      </section>

      {/* 4 DETAILED WORKED EXAMPLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          4 Worked Real Estate Yield Examples (Beginner to Edge Case)
        </h2>
        <p className="mb-6">
          Explore four realistic investment scenarios calculated with our exact formula suite—spanning an affordable Tier-2 apartment, a metro 2-BHK, a Grade-A commercial office, and a high-expense vacation villa trap.
        </p>

        <div className="space-y-6">
          {/* Example 1 */}
          <div className="border-l-4 border-emerald-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 1 (Beginner): Affordable 2-BHK Apartment in a Tier-2 IT Hub
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Inputs:</strong> Purchase Price ₹50,00,000 | Monthly Rent ₹18,000 | Vacancy 4% | Property Tax ₹6,000/yr | Maintenance ₹24,000/yr | Insurance &amp; Repairs ₹10,000/yr | Closing Costs ₹3,50,000 (7%).
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Scheduled Annual Rent:</strong> ₹2,16,000</div>
              <div><strong>Effective Gross Rent (after 4% vac):</strong> ₹2,07,360</div>
              <div><strong>Total Operating Expenses:</strong> ₹40,000 (19.3% ratio)</div>
              <div><strong>Net Annual Cash Flow (NOI):</strong> ₹1,67,360 (₹13,947/mo)</div>
              <div><strong>Gross Rental Yield / Cap Rate:</strong> 4.32% / 3.35%</div>
              <div className="text-calc-green font-bold"><strong>All-In Net Rental Yield:</strong> 3.13% (GRM: 24.8x)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Step-by-Step Math &amp; Takeaway:</strong> Scheduled rent (₹18,000 &times; 12 = ₹2,16,000) loses ₹8,640 to 4% vacancy, leaving ₹2,07,360 effective rent. Subtracting ₹40,000 in annual tax, society, and upkeep costs leaves ₹1,67,360 NOI. Dividing ₹1,67,360 by ₹53,50,000 total acquisition capital yields 3.13% net—1.19 percentage points lower than the advertised 4.32% gross headline.
            </p>
          </div>

          {/* Example 2 */}
          <div className="border-l-4 border-blue-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 2 (Intermediate): Prime Metro 2-BHK Apartment in Bengaluru / Mumbai Suburbs
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Inputs:</strong> Purchase Price ₹1,20,00,000 | Monthly Rent ₹42,000 | Vacancy 6% | Property Tax ₹18,000/yr | Society Maintenance ₹54,000/yr | Insurance &amp; Repairs ₹24,000/yr | Closing Costs ₹8,40,000.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Total Capital Deployed:</strong> ₹1,28,40,000</div>
              <div><strong>Effective Gross Rent (after 6% vac):</strong> ₹4,73,760</div>
              <div><strong>Total Operating Expenses:</strong> ₹96,000 (20.3% ratio)</div>
              <div><strong>Net Annual Cash Flow (NOI):</strong> ₹3,77,760 (₹31,480/mo)</div>
              <div><strong>Gross Rental Yield / Cap Rate:</strong> 4.20% / 3.15%</div>
              <div className="text-calc-green font-bold"><strong>All-In Net Rental Yield:</strong> 2.94% (GRM: 25.5x)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Step-by-Step Math &amp; Takeaway:</strong> Scheduled rent of ₹5,04,000 suffers a ₹30,240 vacancy allowance (6% &approx; 22 days/year), leaving ₹4,73,760. After ₹96,000 in operating expenses, ₹3,77,760 NOI on ₹1.284 crore capital delivers 2.94% net unlevered yield—lagging an 8.5% mortgage by over 5.5 percentage points and relying heavily on long-term price appreciation.
            </p>
          </div>

          {/* Example 3 */}
          <div className="border-l-4 border-purple-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 3 (Advanced): Commercial Office Suite on Long Corporate Lease
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Inputs:</strong> Purchase Price ₹1,50,00,000 | Monthly Rent ₹1,10,000 | Vacancy 8% | Property Tax ₹35,000/yr | Maintenance ₹60,000/yr | Insurance &amp; Repairs ₹45,000/yr | Closing Costs ₹10,50,000.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Total Capital Deployed:</strong> ₹1,60,50,000</div>
              <div><strong>Effective Gross Rent (after 8% vac):</strong> ₹12,14,400</div>
              <div><strong>Total Operating Expenses:</strong> ₹1,40,000 (11.5% ratio)</div>
              <div><strong>Net Annual Cash Flow (NOI):</strong> ₹10,74,400 (₹89,533/mo)</div>
              <div><strong>Gross Rental Yield / Cap Rate:</strong> 8.80% / 7.16%</div>
              <div className="text-calc-green font-bold"><strong>All-In Net Rental Yield:</strong> 6.69% (GRM: 12.2x)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Step-by-Step Math &amp; Takeaway:</strong> Scheduled rent is ₹13,20,000/yr. Even after deducting ₹1,05,600 for an 8% vacancy buffer and ₹1,40,000 in owner expenses, ₹10,74,400 NOI divided by ₹1.605 crore produces 6.69% net yield and 12.2x GRM—more than double typical residential apartments.
            </p>
          </div>

          {/* Example 4 */}
          <div className="border-l-4 border-amber-500 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 4 (Edge Case): High-HOA Holiday Villa with Positive Gross Yield but Negative Net Cash Flow
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Inputs:</strong> Purchase Price ₹65,00,000 | Monthly Rent ₹16,000 | Seasonal Vacancy 20% | Property Tax ₹20,000/yr | Resort HOA/Clubhouse Fees ₹84,000/yr | Insurance &amp; Repairs ₹60,000/yr | Closing Costs ₹4,50,000.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Scheduled Annual Rent:</strong> ₹1,92,000</div>
              <div><strong>Effective Gross Rent (after 20% vac):</strong> ₹1,53,600</div>
              <div><strong>Total Operating Expenses:</strong> ₹1,64,000 (106.8% ratio!)</div>
              <div><strong>Net Annual Cash Flow (NOI):</strong> &minus;₹10,400 (&minus;₹867/mo)</div>
              <div><strong>Gross Rental Yield:</strong> 2.95% (misleading!)</div>
              <div className="text-red-700 font-bold"><strong>All-In Net Yield / Cap Rate:</strong> &minus;0.15% / &minus;0.16%</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Step-by-Step Math &amp; Takeaway:</strong> Scheduled rent (₹1,92,000) drops by ₹38,400 due to 20% seasonal vacancy to ₹1,53,600. Fixed resort HOA dues, property tax, and coastal maintenance total ₹1,64,000—exceeding collected rent by ₹10,400/year and turning a deceptively positive 2.95% gross yield into a &minus;0.15% cash-burning liability.
            </p>
          </div>
        </div>
      </section>

      {/* BENCHMARK TABLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Benchmark Rental Yields &amp; Price-to-Rent Multipliers Across Asset Classes
        </h2>
        <p className="mb-4">
          Use the reference benchmarks below to judge whether a prospective deal sits at fair market value, overvalued speculative territory, or strong cash-flow pricing:
        </p>

        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-calc-green text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Property / Asset Segment</th>
                <th className="px-4 py-3 font-semibold">Typical Gross Yield</th>
                <th className="px-4 py-3 font-semibold">Typical Net Yield</th>
                <th className="px-4 py-3 font-semibold">Typical Vacancy</th>
                <th className="px-4 py-3 font-semibold">Primary Return Driver</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium text-calc-black">Tier-1 Metro Luxury Residential</td>
                <td className="px-4 py-3">2.2% – 3.2%</td>
                <td className="px-4 py-3">1.5% – 2.3%</td>
                <td className="px-4 py-3">6% – 10%</td>
                <td className="px-4 py-3">Capital appreciation &amp; prestige</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium text-calc-black">Mid-Segment Urban 2-BHK / 3-BHK</td>
                <td className="px-4 py-3">3.2% – 4.5%</td>
                <td className="px-4 py-3">2.3% – 3.4%</td>
                <td className="px-4 py-3">3% – 6%</td>
                <td className="px-4 py-3">Balanced appreciation + steady rent</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-calc-black">Student Housing / Co-Living Units</td>
                <td className="px-4 py-3">5.5% – 7.5%</td>
                <td className="px-4 py-3">4.0% – 5.5%</td>
                <td className="px-4 py-3">5% – 8%</td>
                <td className="px-4 py-3">Active management &amp; per-bed yield</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium text-calc-black">Grade-A Office / IT Park Space</td>
                <td className="px-4 py-3">7.5% – 9.5%</td>
                <td className="px-4 py-3">6.0% – 7.8%</td>
                <td className="px-4 py-3">6% – 12%</td>
                <td className="px-4 py-3">Long lock-in corporate cash flow</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-calc-black">Logistics / Industrial Warehousing</td>
                <td className="px-4 py-3">8.0% – 10.5%</td>
                <td className="px-4 py-3">6.8% – 8.8%</td>
                <td className="px-4 py-3">4% – 8%</td>
                <td className="px-4 py-3">High yield + triple-net lease structures</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium text-calc-black">Listed REITs / High-Grade Debt</td>
                <td className="px-4 py-3">6.0% – 7.5%</td>
                <td className="px-4 py-3">5.8% – 7.2%</td>
                <td className="px-4 py-3">Diversified</td>
                <td className="px-4 py-3">Liquid fractional commercial exposure</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3 mt-8">
          City-Wise Indian Residential &amp; Commercial Yield Landscape (Illustrative Ranges)
        </h3>
        <p className="mb-4 text-sm text-gray-600">
          Rental yields vary sharply across Indian cities depending on land scarcity, IT employment concentration, and local stamp duty rates. Rapidly growing tech corridors often deliver 0.7% to 1.2% higher yields than ultra-expensive legacy coastal neighborhoods:
        </p>
        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-calc-green text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Metro / Micro-Market Profile</th>
                <th className="px-4 py-3 font-semibold">Avg. Gross Yield</th>
                <th className="px-4 py-3 font-semibold">Est. Net Yield</th>
                <th className="px-4 py-3 font-semibold">Key Market Characteristic</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">Bengaluru (Whitefield / Bellandur / ORR)</td>
                <td className="px-4 py-3">3.8% – 4.8%</td>
                <td className="px-4 py-3">2.8% – 3.6%</td>
                <td className="px-4 py-3">Deep corporate tenant pool; low vacancy in gated 2-BHKs</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Hyderabad (Gachibowli / Kondapur / Kokapet)</td>
                <td className="px-4 py-3">3.6% – 4.5%</td>
                <td className="px-4 py-3">2.7% – 3.4%</td>
                <td className="px-4 py-3">Strong IT expansion; modern high-rise society dues</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Mumbai MMR (Thane / Navi Mumbai / Powai)</td>
                <td className="px-4 py-3">2.8% – 3.8%</td>
                <td className="px-4 py-3">2.0% – 2.8%</td>
                <td className="px-4 py-3">High capital ticket sizes compress percentage cash yield</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Pune (Hinjewadi / Wakad / Kharadi)</td>
                <td className="px-4 py-3">3.6% – 4.6%</td>
                <td className="px-4 py-3">2.7% – 3.5%</td>
                <td className="px-4 py-3">Steady student + tech demand; balanced entry prices</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Delhi NCR (Noida Expressway / Gurugram)</td>
                <td className="px-4 py-3">3.0% – 4.2%</td>
                <td className="px-4 py-3">2.1% – 3.1%</td>
                <td className="px-4 py-3">Wide spread between affordable sectors and ultra-luxury</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Chennai (OMR / Perungudi) &amp; Ahmedabad</td>
                <td className="px-4 py-3">3.4% – 4.3%</td>
                <td className="px-4 py-3">2.5% – 3.3%</td>
                <td className="px-4 py-3">Moderate maintenance costs and stable long-stay families</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3 mt-8">
          Lease Structure Comparison: Residential Leave &amp; License vs. Commercial Leases
        </h3>
        <p className="mb-4 text-sm text-gray-600">
          Why do commercial offices routinely deliver twice the net yield of apartments? Beyond property pricing, the legal lease structure shifts repair, fit-out, and inflation burdens differently between landlord and tenant:
        </p>
        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-calc-green text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Lease Feature</th>
                <th className="px-4 py-3 font-semibold">Residential Leave &amp; License</th>
                <th className="px-4 py-3 font-semibold">Commercial / Retail Lease</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">Typical Tenure &amp; Lock-In</td>
                <td className="px-4 py-3">11 months (minimal 3–6 month lock-in)</td>
                <td className="px-4 py-3">3 to 9 years (with 3-year hard lock-in)</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Rent Escalation Clause</td>
                <td className="px-4 py-3">5% – 7% annually upon renewal</td>
                <td className="px-4 py-3">5% annually or 15% every 3 years</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Security Deposit</td>
                <td className="px-4 py-3">2 to 6 months rent (city dependent)</td>
                <td className="px-4 py-3">6 to 10 months rent</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Interior Fit-Outs &amp; Upkeep</td>
                <td className="px-4 py-3">Landlord bears wardrobes, kitchen, repainting</td>
                <td className="px-4 py-3">Tenant often funds warm-shell interiors &amp; upkeep</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Vacancy Risk When Vacant</td>
                <td className="px-4 py-3">Fast re-leasing (2–4 weeks in prime hubs)</td>
                <td className="px-4 py-3">Longer re-leasing cycle (3–9 months possible)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3 mt-8">
          How Closing Costs (Stamp Duty + Registration + Fit-Out) Dilute Net Yield
        </h3>
        <p className="mb-4 text-sm text-gray-600">
          On a ₹1,00,00,000 property generating ₹3,60,000 in annual Net Operating Income (a constant 3.60% Cap Rate), notice how rising upfront transaction friction lowers your true Net Rental Yield:
        </p>
        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Closing &amp; Fit-Out Load</th>
                <th className="px-4 py-3 font-semibold text-right">Total Capital Invested</th>
                <th className="px-4 py-3 font-semibold text-right">Cap Rate (Base)</th>
                <th className="px-4 py-3 font-semibold text-right">True Net Rental Yield</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">0% (Zero Closing / Inherited Equity)</td>
                <td className="px-4 py-3 text-right">₹1,00,00,000</td>
                <td className="px-4 py-3 text-right">3.60%</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">3.60%</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">6% (Low Stamp Duty + Legal)</td>
                <td className="px-4 py-3 text-right">₹1,06,00,000</td>
                <td className="px-4 py-3 text-right">3.60%</td>
                <td className="px-4 py-3 text-right font-semibold">3.40%</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">9% (Stamp Duty + Brokerage + Basic Lights)</td>
                <td className="px-4 py-3 text-right">₹1,09,00,000</td>
                <td className="px-4 py-3 text-right">3.60%</td>
                <td className="px-4 py-3 text-right font-semibold">3.30%</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">14% (Under-Construction GST + Stamp + Interiors)</td>
                <td className="px-4 py-3 text-right">₹1,14,00,000</td>
                <td className="px-4 py-3 text-right">3.60%</td>
                <td className="px-4 py-3 text-right font-semibold text-amber-700">3.16%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3">
          Interpreting Price-to-Rent Ratio (Gross Rent Multiplier) Bands
        </h3>
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Price-to-Rent Ratio</th>
                <th className="px-4 py-3 font-semibold">Implied Gross Yield</th>
                <th className="px-4 py-3 font-semibold">Investor Interpretation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">Under 15x</td>
                <td className="px-4 py-3 text-calc-green font-semibold">&gt; 6.67%</td>
                <td className="px-4 py-3">Strong income market; buying generates healthy cash flow quickly.</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">15x to 22x</td>
                <td className="px-4 py-3">4.55% – 6.67%</td>
                <td className="px-4 py-3">Balanced zone; sensible for long-term investors expecting steady appreciation.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">23x to 32x</td>
                <td className="px-4 py-3">3.12% – 4.35%</td>
                <td className="px-4 py-3">Typical Indian metro residential band; requires strong capital growth to beat debt/equity.</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Above 33x</td>
                <td className="px-4 py-3 text-red-700 font-semibold">&lt; 3.00%</td>
                <td className="px-4 py-3">Expensive valuation relative to rent; renting personally and investing the difference often wins.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* KEY FACTORS & COMMON MISTAKES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Key Drivers of Net Rental Yield &amp; 5 Common Investor Mistakes
        </h2>
        <p className="mb-4">
          Small shifts in acquisition cost, lease terms, and tenant churn swing net yield dramatically over a 10-year holding period. Keep these structural drivers and common pitfalls in mind:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">1. Micro-Location Tenant Depth</h3>
            <p className="text-sm text-gray-600">
              Proximity to metro corridors, IT parks, hospitals, and universities keeps vacancy below 4% and supports 5%–8% annual rent escalations, whereas peripheral supply gluts trap landlords in stagnant rents and multi-month vacancies.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">2. Builder &amp; Society Maintenance Inflation</h3>
            <p className="text-sm text-gray-600">
              Luxury gated communities with pools, gyms, and concierge security levy ₹5 to ₹10 per sq ft monthly. Even when tenants pay routine dues, landlord sinking-fund assessments and vacancy-period charges erode net yield rapidly.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">3. Acquisition Friction (Stamp Duty + Fit-Outs)</h3>
            <p className="text-sm text-gray-600">
              Paying 7%–9% in stamp duty, registration, brokerage, and ₹3–₹5 lakhs for wardrobes and modular kitchen adds 10%–15% to your real denominator before day one of rent collection.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">4. Leverage Spread (Yield vs. Borrowing Cost)</h3>
            <p className="text-sm text-gray-600">
              When home loan interest sits at 8.5% and net yield sits at 3.0%, financing 80% via debt produces heavy negative monthly cash flow—requiring ongoing out-of-pocket top-ups until rents double over a decade.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 1: Using Brochure &ldquo;Assured Rent&rdquo; Instead of Market Comps</h3>
            <p className="text-sm">
              Developers frequently inflate first-year rental guarantees by baking that subsidy directly into an elevated purchase price. Once the promotional 12-to-24-month period ends, achievable market rent often drops 20% to 35% overnight. Always verify three active, recently signed leases for identical floor plans via local neighborhood brokers or rental portals before trusting any projected cash flow.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 2: Assuming Zero Vacancy Across 10 Years</h3>
            <p className="text-sm">
              Every time a tenant leaves after 11 or 24 months, landlords lose 2 to 4 weeks of rent for painting, deep cleaning, minor plumbing fixes, and showing the apartment—plus often one month&apos;s rent in renewal or re-leasing brokerage. Budgeting a realistic 5% to 8% annual vacancy rate (or 10%–15% for luxury units and commercial spaces) keeps your cash-flow forecast grounded in reality.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 3: Forgetting Brokerage, Sinking Funds &amp; Turnover Painting Costs</h3>
            <p className="text-sm">
              A ₹35,000 repaint and one-month leasing commission every two years cuts effective annual income by nearly ₹35,000/year—almost 0.45% off net yield on an ₹80 lakh flat. Similarly, unexpected special society assessments for elevator modernization, exterior facade waterproofing, or solar common-area retrofits hit owners directly and belong inside your repairs reserve.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 4: Calculating Yield on Historical Cost Instead of Current Market Value</h3>
            <p className="text-sm">
              If a flat bought in 2014 for ₹45 lakhs is worth ₹1.10 crores today and yields ₹3.3 lakhs net, its <em>yield on current equity</em> is 3.0%, not 7.3%. Evaluating yield on current resale value tells you objectively whether holding the property beats redeploying capital into higher-yielding commercial assets, REITs, or diversified equity mutual funds.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 5: Ignoring Total Return (Net Yield + Appreciation &minus; Tax)</h3>
            <p className="text-sm">
              Pure net yield is only half the equation. Combine your post-tax net rental yield with realistic net-of-inflation property appreciation, factor in capital gains taxes upon eventual exit, and compare that risk-adjusted sum against diversified mutual fund returns using our <Link href="/calculator/finance/mutual-fund-returns" className="text-calc-green font-semibold underline">Mutual Fund Returns Calculator</Link> and <Link href="/calculator/finance/compound-interest" className="text-calc-green font-semibold underline">Compound Interest Calculator</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* OPTIMIZATION TIPS */}
      <section className="bg-emerald-50/60 p-6 rounded-xl border border-emerald-200">
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Practical Ways to Boost Your Property&apos;s Net Rental Yield
        </h2>
        <p className="mb-4 text-sm text-gray-700">
          Improving net rental yield by even 0.75 to 1.25 percentage points compounds into tens of lakhs of additional cash flow over a 15-year ownership cycle. Apply these proven landlord optimization tactics:
        </p>
        <ul className="list-disc pl-6 space-y-3 mb-6">
          <li>
            <strong>Optimize Unit Configuration &amp; Semi-Furnishing:</strong> Installing essential wardrobes, modular kitchen fittings, geysers, and energy-efficient inverter ACs typically commands 15%–25% higher monthly rent and dramatically reduces idle vacancy days compared to bare-shell units. Avoid over-spending on fragile designer furniture that depreciates quickly across tenant turnovers.
          </li>
          <li>
            <strong>Enforce Written Annual Escalation Clauses:</strong> Lock a clear 5%–7% annual rent escalation inside multi-year registered leave-and-license agreements so rising society charges, insurance premiums, and municipal taxes do not gradually compress your net operating margin.
          </li>
          <li>
            <strong>Minimize Tenant Turnover Friction:</strong> Retaining a reliable tenant for 3–5 years at a fair 5% yearly bump beats pushing for an aggressive 12% hike that triggers a move-out, 45 days of lost rent, ₹35,000 in repainting bills, and fresh leasing brokerage.
          </li>
          <li>
            <strong>Screen for Low-Maintenance Building Designs:</strong> When selecting an apartment complex, compare monthly per-square-foot society charges before booking. Towers packed with under-utilized luxury amenities (heated pools, private theaters, valet lobbies) often levy ₹8–₹12/sq ft monthly—quietly draining ₹75,000+ a year without raising achievable market rent proportionally.
          </li>
          <li>
            <strong>Compare Construction vs. Ready Resale Entry Prices:</strong> If you are building on owned land, model true per-square-foot outlay first with our <Link href="/calculator/construction/construction-cost" className="text-calc-green font-semibold underline">House Construction Cost Estimator</Link>—building rental floors on existing land often achieves 5%–7% net yields because land cost is already sunk.
          </li>
          <li>
            <strong>Evaluate Debt Prepayment vs. Holding Low-Yield Units:</strong> If you hold a sub-2.5% net-yield property alongside an 8.75% mortgage, test whether liquidating or accelerating payoff with our <Link href="/calculator/finance/home-loan-prepayment" className="text-calc-green font-semibold underline">Home Loan Prepayment Calculator</Link> improves household net worth faster.
          </li>
          <li>
            <strong>Verify Loan-to-Value (LTV) &amp; Cash Reserve Ratios:</strong> Keep conservative leverage and check financing limits with our <Link href="/calculator/finance/ltv" className="text-calc-green font-semibold underline">LTV Calculator</Link> and <Link href="/calculator/finance/home-loan" className="text-calc-green font-semibold underline">Home Loan Calculator</Link> before stretching for a second investment property.
          </li>
        </ul>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          7-Point Pre-Acquisition Rental Yield Verification Checklist
        </h3>
        <ol className="list-decimal pl-6 space-y-2 text-sm text-gray-700">
          <li>Collect three actual signed lease agreements (not portal asking rents) from the exact building or street over the past 90 days.</li>
          <li>Add 100% of one-time transaction friction—stamp duty, registration, GST, legal fees, brokerage, and minimum rental fit-outs—into Closing Costs.</li>
          <li>Apply a minimum 5% vacancy rate for prime apartments, 8% for luxury/commercial units, and 15%+ for seasonal or vacation rentals.</li>
          <li>Obtain written confirmation of annual municipal property tax and RWA/society maintenance, including any non-occupancy surcharge levied on rented apartments.</li>
          <li>Budget an annualized 5%–8% of gross rent (or ₹15,000–₹30,000/year) for periodic repainting, plumbing, geyser/AC servicing, and turnover brokerage.</li>
          <li>Verify both Net Rental Yield and Price-to-Rent Ratio (GRM) side by side against prevailing 10-year debt/FD yields and diversified mutual fund benchmarks.</li>
          <li>Stress-test monthly cash flow by assuming 1.5 months of sudden vacancy plus a ₹50,000 unexpected repair in the same year to confirm adequate emergency liquidity.</li>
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
