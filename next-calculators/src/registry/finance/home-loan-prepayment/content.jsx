import React from "react";
import Link from "next/link";

export default function HomeLoanPrepaymentContent() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is a Home Loan Prepayment Calculator and why should I use it?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A Home Loan Prepayment Calculator simulates how lump-sum, monthly, or annual extra payments toward your outstanding mortgage principal reduce your total interest outgo and shorten your repayment timeline. It lets you compare Reduce Tenure versus Reduce EMI modes before committing spare cash.",
        },
      },
      {
        "@type": "Question",
        name: "Should I choose Reduce Tenure or Reduce EMI after prepaying my home loan?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Choosing Reduce Tenure almost always saves substantially more interest—often two to three times as much—because your existing EMI pays down principal much faster each month. Choose Reduce EMI only if your monthly cash flow is tight and you need immediate relief in fixed obligations.",
        },
      },
      {
        "@type": "Question",
        name: "Are there any prepayment charges on floating-rate home loans in India?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Under Reserve Bank of India (RBI) directives, banks and housing finance companies cannot levy foreclosure or partial prepayment penalties on floating-rate home loans sanctioned to individual, non-business borrowers. Fixed-rate loans or loans taken by non-individual entities may still carry a 2% to 4% prepayment fee depending on the lender's terms.",
        },
      },
      {
        "@type": "Question",
        name: "When is the best time in a home loan tenure to make a prepayment?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The earlier you prepay, the larger the interest savings. During the first five to seven years of a 20-year mortgage, roughly 70% to 85% of every EMI goes toward interest rather than principal. Every rupee prepaid early eliminates years of future compounding interest.",
        },
      },
      {
        "@type": "Question",
        name: "How much interest can a single extra EMI per year save?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Paying just one extra EMI every 12 months—the equivalent of a modest annual bonus—typically shaves three to four years off a standard 20-year home loan at 8.5% interest and cuts total interest by 18% to 24%.",
        },
      },
      {
        "@type": "Question",
        name: "Does home loan prepayment affect my Section 24(b) and Section 80C tax deductions?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, indirectly. Under India's Old Tax Regime, Section 24(b) allows up to ₹2,00,000 per year on home loan interest for a self-occupied home and Section 80C allows up to ₹1,50,000 on principal repayment. Aggressive prepayments reduce future annual interest, which may lower your Section 24(b) deduction in later years, while the principal prepayment itself counts toward the ₹1.5 lakh Section 80C cap. Under the New Tax Regime, neither deduction applies to self-occupied homes, making prepayment even more attractive.",
        },
      },
      {
        "@type": "Question",
        name: "Is it better to prepay my home loan or invest in a mutual fund SIP?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Compare your after-tax borrowing cost against realistic post-tax expected investment returns. An 8.5% floating home loan offers a risk-free, tax-free guaranteed return of 8.5% when prepaid (higher if you get no tax deduction). Equity mutual funds can beat 8.5% over 10+ years, but carry market volatility and 12.5% long-term capital gains tax.",
        },
      },
      {
        "@type": "Question",
        name: "What is the minimum amount required for partial home loan prepayment?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most Indian banks allow partial prepayments starting from an amount equal to one or two EMIs, typically ₹10,000 to ₹25,000, through net banking or branch requests. A few lenders allow digital micro-prepayments of any amount without minimum thresholds.",
        },
      },
      {
        "@type": "Question",
        name: "How does a home loan overdraft account compare to regular prepayment?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A home loan overdraft (such as SBI MaxGain) parks surplus cash in a linked account, reducing the interest-bearing principal daily just like a prepayment while keeping the money liquid for emergencies. Regular prepayment permanently retires the debt and cannot be withdrawn later without a fresh top-up loan.",
        },
      },
      {
        "@type": "Question",
        name: "Can I make multiple prepayments in the same financial year?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, for individual floating-rate home loans you can generally make multiple partial prepayments in a year without penalty, though some lenders cap the number of free online part-payment transactions per year or require a cooling period between requests.",
        },
      },
      {
        "@type": "Question",
        name: "Why did my bank extend my loan tenure instead of raising my EMI when repo rates rose?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Banks initially keep your EMI unchanged and extend your remaining tenure when benchmark rates rise, up to age and maximum tenure caps. If tenure stretches dramatically, a single moderate prepayment resets the amortization curve and brings your payoff date back under control.",
        },
      },
      {
        "@type": "Question",
        name: "What happens if I prepay a loan that only has two or three years left?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "In the final two or three years of a mortgage, most of your EMI already goes toward principal and very little toward interest. Prepaying late still closes the loan cleanly, but your interest saved per rupee prepaid is modest compared to investing that cash or clearing higher-cost debt.",
        },
      },
      {
        "@type": "Question",
        name: "Should I clear personal loans or credit cards before prepaying my home loan?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Always pay off credit card balances (30%–42% APR), personal loans (11%–18%), and auto loans before prepaying a lower-cost home loan (8%–9.5%). Clearing the highest interest rate debt first maximizes net worth.",
        },
      },
      {
        "@type": "Question",
        name: "How accurate is this Home Loan Prepayment Calculator compared to my bank statement?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "This calculator uses the standard monthly reducing-balance amortization formula used by retail housing lenders. Minor differences of a few rupees can occur in real bank statements due to daily reducing-balance conventions on the exact mid-month date your prepayment clears.",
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
          Master Your Mortgage with the Home Loan Prepayment Calculator
        </h2>
        <p className="mb-4">
          Taking a home loan turns homeownership into an achievable milestone, yet the true cost of a 15-to-30-year mortgage often shocks borrowers once they inspect their full amortization schedule. On a typical ₹50,00,000 housing loan at 8.50% annual interest over 20 years, your total interest payout reaches ₹54,13,879—exceeding the original amount you borrowed by more than ₹4.13 lakhs. Because Indian and international retail mortgages rely on front-loaded reducing-balance amortization, the overwhelming share of every Equated Monthly Installment (EMI) during the early years services interest rather than retiring principal. In month one of that ₹50 lakh mortgage, ₹35,417 goes purely toward bank interest while only ₹7,974 chips away at your loan balance.
        </p>
        <p className="mb-4">
          Making deliberate partial prepayments is the fastest, risk-free way to flip that mathematical curve in your favor. Every rupee paid directly toward your outstanding principal immediately stops accruing future compounding interest for every remaining month of the loan. Whether you plan to deploy an annual performance bonus, redirect a salary raise as an extra monthly contribution, liquidate a maturing fixed deposit, or park a sudden windfall into your mortgage account, our <strong>Home Loan Prepayment Calculator</strong> models the exact financial impact before you transfer a single rupee to your lender.
        </p>
        <p className="mb-4">
          Borrowers searching for a home loan part-payment tool usually want concrete answers to four critical questions: first, how many total rupees in interest will a specific lump sum or recurring extra payment save; second, by exactly how many years and months will the loan finish earlier; third, whether it is smarter to instruct the bank to <strong>Reduce Tenure</strong> or <strong>Reduce EMI</strong>; and fourth, whether surplus cash delivers higher long-term value inside the mortgage versus an equity Systematic Investment Plan (SIP) or tax-saving instrument.
        </p>
        <p>
          Unlike basic EMI estimators that only show static monthly payments, this calculator accepts your <em>current</em> remaining principal, exact remaining tenure in years and months, start month for prepayments, frequency (one-time lump sum, monthly extra, or annual extra), and bank impact preference. Within milliseconds, you see your total interest saved, exact years and months shaved off your debt timeline, original versus revised total cost comparison, visual principal-versus-interest breakdown, and a downloadable month-by-month prepayment schedule.
        </p>
      </section>

      {/* STEP-BY-STEP USAGE GUIDE */}
      <section className="bg-gray-50 p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          How to Use the Home Loan Prepayment Calculator Step by Step
        </h2>
        <p className="mb-4">
          To get projections that closely mirror your bank&apos;s loan account statement, keep your latest repayment schedule, sanction letter, or net-banking loan summary handy and enter your <strong>current remaining figures</strong> rather than your original sanction details (unless you are simulating a brand-new mortgage from Month 1):
        </p>

        <ol className="list-decimal pl-6 space-y-3 mb-6">
          <li>
            <strong>Enter Remaining Loan Principal:</strong> Input the exact principal balance still owed today (for example, ₹45,00,000). Do not include future unaccrued interest—check the &ldquo;Principal Outstanding&rdquo; line on your lender&apos;s app or provisional interest certificate.
          </li>
          <li>
            <strong>Set Annual Interest Rate (%):</strong> Enter your current floating or fixed mortgage rate per annum (for example, 8.50%). Remember to update this figure whenever RBI repo rate movements alter your lender&apos;s External Benchmark Lending Rate (EBLR) or MCLR spread.
          </li>
          <li>
            <strong>Specify Remaining Tenure (Years &amp; Months):</strong> Enter the remaining duration in whole years plus any odd months (0–11) shown on your loan statement. Separate year and month fields ensure pinpoint accuracy mid-way through a loan—such as 14 years and 7 months remaining after prior rate hikes or earlier part payments.
          </li>
          <li>
            <strong>Choose Prepayment Frequency:</strong> Select <em>One-Time</em> for a single lump-sum part payment (like a property sale proceeds or maturing fixed deposit), <em>Monthly Extra</em> if you intend to add a recurring surplus alongside every EMI, or <em>Annual Extra</em> if you plan to deploy an annual bonus, RSU vest, or tax refund once every 12 months.
          </li>
          <li>
            <strong>Enter Prepayment Amount &amp; Start Month:</strong> Type the prepayment sum and specify the month number (counted from Month 1 of your remaining timeline) when the first prepayment hits the account. For example, entering Month 12 under Annual Extra models prepayments at Months 12, 24, 36, and so on until closure.
          </li>
          <li>
            <strong>Select Prepayment Impact Mode:</strong> Toggle between <em>Reduce Loan Tenure (Max Savings)</em>, which keeps your monthly EMI unchanged and brings your debt-free date forward, and <em>Reduce Monthly EMI (Keep Tenure)</em>, which preserves your original payoff date while lowering your required monthly cash outflow from the very next billing cycle.
          </li>
        </ol>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          Interpreting the Output Dashboard &amp; Schedule
        </h3>
        <p className="text-sm text-gray-600 mb-3">
          Every edit recalculates both the baseline (no prepayment) and prepaid amortization curves instantly in your browser without server uploads:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base">
          <li>
            <strong>Total Interest Saved Card:</strong> Highlights the exact rupee savings over the remaining life of the loan, percentage interest cut, and either total years/months saved or monthly EMI relief achieved.
          </li>
          <li>
            <strong>Revised Payoff Timeline &amp; Total Prepayment Applied:</strong> Confirms your exact new payoff duration and tallies the cumulative extra principal actually absorbed (automatically capped in the final payoff month so you never overpay past zero balance).
          </li>
          <li>
            <strong>Original vs. With Prepayment Comparison Table:</strong> Places your baseline total interest, total principal-plus-interest outflow, and payoff duration side-by-side against your prepaid scenario.
          </li>
          <li>
            <strong>Stacked Principal vs. Interest Bar Chart:</strong> Visually contrasts how much interest shrinks while principal remains constant.
          </li>
          <li>
            <strong>Prepayment Amortization Table &amp; PDF Export:</strong> Click <em>View Prepayment Schedule</em> to inspect every month&apos;s EMI, principal split, interest split, highlighted prepayment rows, and closing balance—or click <em>Download PDF</em> to save a clean offline statement for your personal financial binder or bank branch discussion.
          </li>
        </ul>
      </section>

      {/* MATHEMATICAL FORMULAS & VARIABLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Mathematical Formulas &amp; Amortization Mechanics Explained
        </h2>
        <p className="mb-4">
          Understanding the underlying math explains why early prepayments generate outsized wealth and why banks treat tenure reduction differently from EMI reduction. Every retail home loan uses a monthly reducing-balance compounding model.
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          1. Standard Monthly EMI Formula
        </h3>
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm font-mono text-sm md:text-base text-calc-black mb-4 overflow-x-auto">
          EMI = P &times; r &times; (1 + r)<sup>N</sup> / [ (1 + r)<sup>N</sup> &minus; 1 ]
        </div>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li><strong>P</strong> = Remaining loan principal balance (₹)</li>
          <li><strong>r</strong> = Monthly interest rate = Annual Rate (%) &divide; (12 &times; 100)</li>
          <li><strong>N</strong> = Total remaining tenure in months = (Years &times; 12) + Months</li>
        </ul>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          2. Month-by-Month Reducing Balance Update with Prepayment
        </h3>
        <p className="mb-3">
          In each month <em>m</em> from 1 to <em>N</em>, your opening balance <em>B<sub>m&minus;1</sub></em> accrues one month of interest before principal and prepayments are deducted:
        </p>
        <div className="bg-slate-900 text-slate-100 p-5 rounded-xl font-mono text-xs sm:text-sm space-y-2 mb-6 overflow-x-auto">
          <div>Interest<sub>m</sub> = B<sub>m&minus;1</sub> &times; r</div>
          <div>Regular Principal<sub>m</sub> = min(B<sub>m&minus;1</sub>, EMI<sub>m</sub> &minus; Interest<sub>m</sub>)</div>
          <div>Applied Prepayment<sub>m</sub> = min(Scheduled Extra<sub>m</sub>, B<sub>m&minus;1</sub> &minus; Regular Principal<sub>m</sub>)</div>
          <div>Closing Balance B<sub>m</sub> = B<sub>m&minus;1</sub> &minus; Regular Principal<sub>m</sub> &minus; Applied Prepayment<sub>m</sub></div>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          3. Reduce Tenure vs. Reduce EMI Recalculation Rule
        </h3>
        <p className="mb-4">
          When a prepayment occurs in month <em>m</em>, the bank branches depending on your chosen impact mode:
        </p>
        <ul className="list-disc pl-6 space-y-3 mb-6">
          <li>
            <strong>Reduce Tenure Mode:</strong> Your monthly payment stays fixed at <em>EMI<sub>original</sub></em>. Because <em>B<sub>m</sub></em> drops immediately, <em>Interest<sub>m+1</sub> = B<sub>m</sub> &times; r</em> drops permanently, which forces <em>Regular Principal<sub>m+1</sub></em> to grow larger every subsequent month. This cascading principal acceleration extinguishes the balance well before month <em>N</em>.
          </li>
          <li>
            <strong>Reduce EMI Mode:</strong> Whenever an applied prepayment occurs with remaining months <em>R = N &minus; m</em>, the lender recomputes a lower monthly installment using the remaining balance <em>B<sub>m</sub></em> over all remaining <em>R</em> months:
            <div className="bg-white p-3 rounded border border-gray-200 font-mono text-xs sm:text-sm mt-2 text-calc-black">
              EMI<sub>new</sub> = B<sub>m</sub> &times; r &times; (1 + r)<sup>R</sup> / [ (1 + r)<sup>R</sup> &minus; 1 ]
            </div>
            Because your cash outflow drops immediately, principal amortizes more slowly afterward, keeping total interest higher than under tenure reduction.
          </li>
        </ul>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          4. Daily Reducing Balance vs. Monthly Reducing Balance Nuance
        </h3>
        <p className="mb-4">
          Most public-sector and private-sector Indian banks (including SBI, HDFC Bank, ICICI Bank, and Axis Bank) compute housing loan interest on a <strong>daily reducing balance</strong> basis, meaning interest accrues each day on the end-of-day principal balance and gets debited monthly. However, standardized repayment schedules and online calculators use the <strong>monthly reducing balance</strong> approximation, which assumes your prepayment settles cleanly on the monthly EMI billing cycle. In practice, if you deposit a ₹3,00,000 lump sum on the 5th of the month rather than the 25th, you save an extra 20 days of daily interest—roughly ₹1,400 on an 8.5% loan—making actual real-world savings slightly higher when prepayments happen immediately after salary credit.
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          5. Effective Post-Tax Borrowing Cost Formula
        </h3>
        <p className="mb-3">
          To decide whether prepaying your mortgage beats investing in fixed deposits, debt funds, or equity mutual funds, calculate your true post-tax loan interest rate:
        </p>
        <div className="bg-white p-4 rounded-lg border border-gray-200 font-mono text-xs sm:text-sm text-calc-black mb-3 overflow-x-auto">
          Effective Cost = Nominal Rate &times; [ 1 &minus; (Tax Deduction Eligible &times; Marginal Tax Rate / Annual Interest) ]
        </div>
        <p className="text-sm text-gray-600">
          Under the <strong>New Tax Regime</strong> in India, self-occupied homeowners receive zero deduction on housing loan interest, so your effective cost equals the full nominal rate (e.g., 8.50% to 9.25% guaranteed, tax-free). Under the <strong>Old Tax Regime</strong>, if you pay ₹4,00,000 in annual interest and claim the maximum ₹2,00,000 Section 24(b) cap in the 30% slab (₹62,400 tax saved including cess), your effective interest drops by only 1.56 percentage points—meaning an 8.75% loan still costs 7.19% net after taxes.
        </p>
      </section>

      {/* 4 DETAILED WORKED EXAMPLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          4 Worked Prepayment Examples (Beginner to Edge Case)
        </h2>
        <p className="mb-6">
          Below are four real-world scenarios solved using the exact reducing-balance engine powering our calculator so you can verify every calculation independently.
        </p>

        <div className="space-y-6">
          {/* Example 1 */}
          <div className="border-l-4 border-emerald-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 1 (Beginner): Single Lump-Sum Bonus Prepayment on a Starter Loan
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Profile:</strong> Ananya holds a ₹20,00,000 remaining principal at 8.50% p.a. with 15 years (180 months) left. She receives a ₹1,00,000 bonus at Month 12 and instructs her bank to <strong>Reduce Tenure</strong>.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Monthly EMI:</strong> ₹19,695 (unchanged)</div>
              <div><strong>Original Total Interest:</strong> ₹15,45,062</div>
              <div><strong>Total Prepayment Paid:</strong> ₹1,00,000</div>
              <div><strong>New Total Interest:</strong> ₹13,34,526</div>
              <div className="text-calc-green font-bold"><strong>Total Interest Saved:</strong> ₹2,10,537 (13.6%)</div>
              <div className="text-calc-green font-bold"><strong>Revised Tenure:</strong> 13 yr 9 mo (15 months saved)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Takeaway:</strong> Ananya&apos;s ₹1,00,000 lump sum generates more than <strong>2.1&times; its value</strong> in pure interest savings—a guaranteed, tax-free return of ₹2,10,537—while freeing her from 15 months of future EMIs.
            </p>
          </div>

          {/* Example 2 */}
          <div className="border-l-4 border-blue-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 2 (Intermediate): Consistent Monthly Extra Prepayment from Day One
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Profile:</strong> Vikram borrows ₹50,00,000 at 8.75% p.a. for 20 years (240 months). His regular EMI is ₹44,186, but he sets up an automated extra principal payment of ₹10,000 every month starting in Month 1 under <strong>Reduce Tenure</strong>.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Regular EMI:</strong> ₹44,186/mo (+ ₹10,000 extra)</div>
              <div><strong>Original Total Interest:</strong> ₹56,04,529</div>
              <div><strong>Total Extra Principal Paid:</strong> ₹15,30,000</div>
              <div><strong>New Total Interest:</strong> ₹33,33,203</div>
              <div className="text-calc-green font-bold"><strong>Total Interest Saved:</strong> ₹22,71,325 (40.5%)</div>
              <div className="text-calc-green font-bold"><strong>Revised Tenure:</strong> 12 yr 10 mo (7 yr 2 mo saved)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Takeaway:</strong> Raising monthly outflow by 22.6% slices over seven years off a 20-year loan and preserves ₹22.71 lakhs that would otherwise go to the bank.
            </p>
            <div className="mt-4 overflow-x-auto rounded-lg border border-gray-200">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="bg-gray-100 text-calc-black">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Milestone</th>
                    <th className="px-3 py-2 font-semibold text-right">Baseline Balance (No Extra)</th>
                    <th className="px-3 py-2 font-semibold text-right">Prepaid Balance (+₹10k/mo)</th>
                    <th className="px-3 py-2 font-semibold text-right">Principal Gap Closed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-3 py-2 font-medium">Year 1 (Month 12)</td>
                    <td className="px-3 py-2 text-right">₹49,03,463</td>
                    <td className="px-3 py-2 text-right font-semibold text-calc-green">₹47,78,532</td>
                    <td className="px-3 py-2 text-right">₹1,24,931</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-3 py-2 font-medium">Year 3 (Month 36)</td>
                    <td className="px-3 py-2 text-right">₹46,83,205</td>
                    <td className="px-3 py-2 text-right font-semibold text-calc-green">₹42,73,232</td>
                    <td className="px-3 py-2 text-right">₹4,09,973</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium">Year 5 (Month 60)</td>
                    <td className="px-3 py-2 text-right">₹44,20,991</td>
                    <td className="px-3 py-2 text-right font-semibold text-calc-green">₹36,71,679</td>
                    <td className="px-3 py-2 text-right">₹7,49,312</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-3 py-2 font-medium">Year 8 (Month 96)</td>
                    <td className="px-3 py-2 text-right">₹39,31,108</td>
                    <td className="px-3 py-2 text-right font-semibold text-calc-green">₹25,47,824</td>
                    <td className="px-3 py-2 text-right">₹13,83,284</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium">Year 10 (Month 120)</td>
                    <td className="px-3 py-2 text-right">₹35,25,627</td>
                    <td className="px-3 py-2 text-right font-semibold text-calc-green">₹16,17,597</td>
                    <td className="px-3 py-2 text-right">₹19,08,030</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-3 py-2 font-medium">Year 12 (Month 144)</td>
                    <td className="px-3 py-2 text-right">₹30,42,905</td>
                    <td className="px-3 py-2 text-right font-semibold text-calc-green">₹5,10,171</td>
                    <td className="px-3 py-2 text-right">₹25,32,734</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium">Year 12.8 (Month 154)</td>
                    <td className="px-3 py-2 text-right">₹28,15,568</td>
                    <td className="px-3 py-2 text-right font-bold text-calc-green">₹0 (Paid Off!)</td>
                    <td className="px-3 py-2 text-right font-semibold">₹28,15,568</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              Notice the snowball acceleration: by Month 154, Vikram&apos;s cumulative extra payments total ₹15,30,000, yet his loan balance is ₹28,15,568 lower than the baseline—because every extra payment forces a steadily rising fraction of his regular ₹44,186 EMI into principal instead of interest.
            </p>
          </div>

          {/* Example 3 */}
          <div className="border-l-4 border-purple-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 3 (Advanced): Recurring Annual Bonus Prepayments on Odd Remaining Tenure
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Profile:</strong> Meera and Arjun have ₹75,00,000 outstanding at 9.00% p.a. with 18 years and 6 months (222 months) left. Starting at Month 12, they commit ₹2,50,000 every 12 months from annual RSUs and bonuses under <strong>Reduce Tenure</strong>.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Regular EMI:</strong> ₹69,476/mo</div>
              <div><strong>Original Total Interest:</strong> ₹79,23,706</div>
              <div><strong>Total Annual Prepayments:</strong> ₹27,50,000 (11 cycles)</div>
              <div><strong>New Total Interest:</strong> ₹44,75,511</div>
              <div className="text-calc-green font-bold"><strong>Total Interest Saved:</strong> ₹34,48,196 (43.5%)</div>
              <div className="text-calc-green font-bold"><strong>Revised Tenure:</strong> 11 yr 1 mo (7 yr 5 mo saved)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Takeaway:</strong> Because their EMI stays intact, every annual ₹2.5 lakh drop permanently accelerates regular principal amortization during the remaining months of the year, saving nearly ₹34.5 lakhs.
            </p>
          </div>

          {/* Example 4 */}
          <div className="border-l-4 border-amber-500 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 4 (Edge Case): Large Prepayment Under Reduce EMI for Cash-Flow Relief
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Profile:</strong> Sameer owes ₹40,00,000 at 8.50% p.a. with 15 years (180 months) remaining. Anticipating upcoming childcare expenses, he makes an ₹8,00,000 lump-sum prepayment at Month 24 and explicitly selects <strong>Reduce EMI</strong> to lower monthly fixed obligations while keeping the 15-year deadline.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Original Monthly EMI:</strong> ₹39,390/mo</div>
              <div><strong>Revised Monthly EMI (from Month 25):</strong> ₹30,900/mo</div>
              <div><strong>Monthly Cash-Flow Relief:</strong> ₹8,489/mo</div>
              <div><strong>Original Total Interest:</strong> ₹30,90,125</div>
              <div><strong>New Total Interest:</strong> ₹25,65,773</div>
              <div className="text-calc-green font-bold"><strong>Total Interest Saved:</strong> ₹5,24,352 (17.0%)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Takeaway:</strong> Even though Reduce EMI saves less interest than Reduce Tenure, freeing ₹8,489 every month improves debt-to-income ratios—helpful before applying for an education loan or handling single-income transitions.
            </p>
          </div>
        </div>
      </section>

      {/* BENCHMARK & COMPARISON TABLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Benchmark Comparisons: Timing, Strategy &amp; Mode Trade-offs
        </h2>
        <p className="mb-4">
          To illustrate how timing and impact mode transform your return on prepaid cash, consider a baseline <strong>₹50,00,000 loan at 8.50% p.a. for 20 years</strong> (EMI ₹43,391; baseline interest ₹54,13,879) receiving a single <strong>₹5,00,000 lump-sum prepayment</strong>:
        </p>

        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-calc-green text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Scenario (₹5L Prepayment)</th>
                <th className="px-4 py-3 font-semibold text-right">Revised EMI</th>
                <th className="px-4 py-3 font-semibold text-right">New Payoff</th>
                <th className="px-4 py-3 font-semibold text-right">Interest Saved</th>
                <th className="px-4 py-3 font-semibold text-right">Savings / ₹1 Prepaid</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium text-calc-black">Month 12 — Reduce Tenure</td>
                <td className="px-4 py-3 text-right">₹43,391</td>
                <td className="px-4 py-3 text-right">16 yr 0 mo (4 yr cut)</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">₹16,03,691</td>
                <td className="px-4 py-3 text-right font-semibold">₹3.21 saved</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium text-calc-black">Month 60 (Yr 5) — Reduce Tenure</td>
                <td className="px-4 py-3 text-right">₹43,391</td>
                <td className="px-4 py-3 text-right">17 yr 0 mo (3 yr cut)</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">₹10,69,153</td>
                <td className="px-4 py-3 text-right font-semibold">₹2.14 saved</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-calc-black">Month 120 (Yr 10) — Reduce Tenure</td>
                <td className="px-4 py-3 text-right">₹43,391</td>
                <td className="px-4 py-3 text-right">18 yr 0 mo (2 yr cut)</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">₹5,71,382</td>
                <td className="px-4 py-3 text-right font-semibold">₹1.14 saved</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium text-calc-black">Month 12 — Reduce EMI</td>
                <td className="px-4 py-3 text-right">₹38,964</td>
                <td className="px-4 py-3 text-right">20 yr 0 mo (0 cut)</td>
                <td className="px-4 py-3 text-right font-semibold text-amber-700">₹5,09,408</td>
                <td className="px-4 py-3 text-right font-semibold">₹1.02 saved</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3 mt-8">
          Interest Rate Sensitivity: How Loan Rate Changes the Value of a ₹5,00,000 Prepayment
        </h3>
        <p className="mb-4 text-sm text-gray-600">
          When central bank policy rates shift, the compounding advantage of retiring principal scales sharply. The benchmark table below illustrates how a single ₹5,00,000 prepayment made at Month 12 (under <strong>Reduce Tenure</strong>) impacts a ₹50,00,000, 20-year mortgage across four prevailing interest rates:
        </p>
        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-calc-green text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Annual Interest Rate</th>
                <th className="px-4 py-3 font-semibold text-right">Monthly EMI</th>
                <th className="px-4 py-3 font-semibold text-right">Original Total Interest</th>
                <th className="px-4 py-3 font-semibold text-right">Tenure Cut (Months)</th>
                <th className="px-4 py-3 font-semibold text-right">Interest Saved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">7.50% p.a.</td>
                <td className="px-4 py-3 text-right">₹40,280</td>
                <td className="px-4 py-3 text-right">₹46,67,120</td>
                <td className="px-4 py-3 text-right">43 months</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">₹12,35,840</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">8.50% p.a.</td>
                <td className="px-4 py-3 text-right">₹43,391</td>
                <td className="px-4 py-3 text-right">₹54,13,879</td>
                <td className="px-4 py-3 text-right">48 months</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">₹16,03,691</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">9.25% p.a.</td>
                <td className="px-4 py-3 text-right">₹45,793</td>
                <td className="px-4 py-3 text-right">₹59,90,395</td>
                <td className="px-4 py-3 text-right">51 months</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">₹18,75,420</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">10.00% p.a.</td>
                <td className="px-4 py-3 text-right">₹48,251</td>
                <td className="px-4 py-3 text-right">₹65,80,260</td>
                <td className="px-4 py-3 text-right">55 months</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">₹21,64,910</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3">
          Prepayment vs. Alternative Deployment of Surplus Cash
        </h3>
        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Option for Surplus ₹5 Lakhs</th>
                <th className="px-4 py-3 font-semibold">Expected Gross Return</th>
                <th className="px-4 py-3 font-semibold">Tax &amp; Risk Profile</th>
                <th className="px-4 py-3 font-semibold">Best Fit When</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">Home Loan Prepayment (Reduce Tenure)</td>
                <td className="px-4 py-3">8.5% – 9.5% guaranteed</td>
                <td className="px-4 py-3">Zero market risk; zero tax on interest saved</td>
                <td className="px-4 py-3">Early loan years, New Tax Regime, conservative risk tolerance</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Diversified Equity Mutual Fund</td>
                <td className="px-4 py-3">11% – 13% historical CAGR</td>
                <td className="px-4 py-3">High short-term volatility; 12.5% LTCG above ₹1.25L/yr</td>
                <td className="px-4 py-3">10+ year horizon, strong emergency reserve, low loan rate</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Bank Fixed Deposit (30% Tax Slab)</td>
                <td className="px-4 py-3">7.0% – 7.5% gross (~4.9% net)</td>
                <td className="px-4 py-3">Low risk; interest fully taxed at slab rate</td>
                <td className="px-4 py-3">Only for building mandatory 6-month emergency liquidity</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Home Loan Overdraft (MaxGain)</td>
                <td className="px-4 py-3">Matches loan rate (8.5% – 9.0%)</td>
                <td className="px-4 py-3">Zero risk; 100% withdrawable liquidity</td>
                <td className="px-4 py-3">Business owners or variable-income earners needing liquidity</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3">
          Prepayment Rules &amp; Fee Structure Across Loan Types
        </h3>
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Loan Category</th>
                <th className="px-4 py-3 font-semibold">Typical Prepayment Penalty</th>
                <th className="px-4 py-3 font-semibold">Strategic Guidance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">Floating-Rate Individual Home Loan</td>
                <td className="px-4 py-3 text-calc-green font-semibold">Zero (RBI Mandated)</td>
                <td className="px-4 py-3">Prepay freely whenever surplus cash exceeds emergency buffer.</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Fixed-Rate Home Loan</td>
                <td className="px-4 py-3">2% to 4% + GST</td>
                <td className="px-4 py-3">Check free annual limit (often up to 25% of principal) or refinance to floating.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Loan Against Property / Commercial</td>
                <td className="px-4 py-3">1% to 3% (unless floating individual)</td>
                <td className="px-4 py-3">Verify sanction letter clauses before submitting lump-sum requests.</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Home Saver / Overdraft Loan</td>
                <td className="px-4 py-3 text-calc-green font-semibold">Zero (100% Liquid)</td>
                <td className="px-4 py-3">Park idle funds inside linked OD account instead of permanent prepayment.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* KEY FACTORS & COMMON MISTAKES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Key Factors That Govern Your Prepayment Return &amp; Common Mistakes
        </h2>
        <p className="mb-4">
          Not every rupee prepaid delivers the same savings. Five structural variables determine how strongly a part payment compresses your debt timeline:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">1. Amortization Stage (Remaining Tenure)</h3>
            <p className="text-sm text-gray-600">
              A mortgage&apos;s interest load is front-heavy. Prepaying ₹5 lakhs in Year 1 of a 20-year loan eliminates 19 years of compounding interest on that chunk (saving over ₹16 lakhs), whereas prepaying the identical ₹5 lakhs in Year 17 saves less than ₹1.3 lakhs because the principal was already scheduled to vanish soon.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">2. Nominal Rate &amp; Repo Reset Frequency</h3>
            <p className="text-sm text-gray-600">
              Under RBI&apos;s External Benchmark Lending Rate (EBLR) framework, floating home loan rates reset at least once every three months. Higher rates multiply prepayment benefits exponentially: each 1% jump in mortgage interest increases the lifetime interest saved per lakh prepaid by roughly 18% to 22%.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">3. Frequency &amp; Cash-Flow Cadence</h3>
            <p className="text-sm text-gray-600">
              Making twelve ₹10,000 monthly prepayments beats saving up ₹1,20,000 in a savings account and prepaying once at year-end, because each monthly contribution halts interest accrual 1 to 11 months sooner rather than sitting in a 3% taxable bank account.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">4. Inflation &amp; Real Purchasing Power</h3>
            <p className="text-sm text-gray-600">
              Fixed EMIs become cheaper in real inflation-adjusted terms over 15–20 years as salaries grow. While early prepayments yield high risk-free returns, late-stage prepayments retire cheap future rupees with valuable present-day cash—making early execution crucial.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm md:col-span-2">
            <h3 className="font-bold text-calc-black mb-1">5. Lender Processing Policies &amp; Minimum Thresholds</h3>
            <p className="text-sm text-gray-600">
              Even though RBI prohibits foreclosure and part-payment fees on floating-rate individual loans, banks vary widely in operational friction. Public-sector banks often allow instant online transfers via YONO or net banking for any multiple of ₹1,000, whereas certain private lenders impose a minimum part-payment floor of one or two full EMIs, restrict digital prepayments to a fixed number of transactions per financial year, or require a signed branch mandate to ensure the surplus shrinks tenure instead of monthly installment. Checking these administrative rules upfront prevents unpleasant surprises when you are ready to deploy surplus funds.
            </p>
          </div>
        </div>

        <h3 className="text-xl font-bold text-calc-black mb-3">
          5 Costly Prepayment Mistakes to Avoid
        </h3>
        <p className="mb-4">
          Even disciplined borrowers frequently leave lakhs of rupees on the table—or jeopardize their liquidity—due to five avoidable pitfalls:
        </p>
        <div className="space-y-4">
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">1. Draining Your Emergency Fund to Prepay</h3>
            <p className="text-sm">
              Once cash is permanently prepaid into a standard home loan, you cannot withdraw it back during a medical or job emergency without taking an expensive personal loan or loan top-up. Always retain at least six months of living expenses plus EMIs in liquid savings before making any lump-sum prepayment.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">2. Accepting Default EMI Reduction Without Asking</h3>
            <p className="text-sm">
              Some bank branches automatically reduce your EMI when a large prepayment clears unless you explicitly instruct them in writing or via the online portal to <strong>keep the EMI unchanged and reduce tenure</strong>. Always verify your revised repayment schedule within 15 days of prepaying.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">3. Ignoring Higher-Interest Debt First</h3>
            <p className="text-sm">
              Prepaying an 8.5% mortgage while carrying an 11.5% personal loan, 9.5% car loan, or 36% revolving credit card debt destroys wealth. Follow the debt-avalanche rule: eliminate the highest after-tax interest rate obligation first.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">4. Prepaying Heavily in the Final 20% of Loan Life</h3>
            <p className="text-sm">
              In years 16–20 of a 20-year mortgage, over 80% of your EMI already goes toward principal. At that stage, locking away cash to save minimal remaining interest often underperforms investing in a diversified index fund or retirement vehicle.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">5. Overlooking Balance Transfer Rate Spreads</h3>
            <p className="text-sm">
              If your existing lender charges 9.25% while competing banks offer 8.35% on repo-linked loans, repricing your spread or executing a balance transfer can save as much interest as a hefty prepayment—with zero cash outlay beyond modest processing fees.
            </p>
          </div>
        </div>
      </section>

      {/* OPTIMIZATION TIPS */}
      <section className="bg-emerald-50/60 p-6 rounded-xl border border-emerald-200">
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Proven Strategies to Become Debt-Free Years Ahead of Schedule
        </h2>
        <p className="mb-4">
          You do not need a multi-lakh windfall to crush a 20-year mortgage. Small, automated adjustments synchronized with your salary cycle compound silently in your favor:
        </p>
        <ul className="list-disc pl-6 space-y-3 mb-6">
          <li>
            <strong>The 1-Extra-EMI-Per-Year Rule:</strong> Divide your current EMI by 12 and add that tiny surplus every month—or pay one lump sum equal to one EMI each April. On a 20-year loan at 8.5%, this painless habit trims nearly 3.5 years off your tenure.
          </li>
          <li>
            <strong>Annual 5%–10% EMI Step-Up:</strong> Whenever your household income rises by 8%–12%, bump your monthly extra prepayment by 5% of your EMI. Because your salary grows faster than the step-up, your lifestyle never feels pinched while your loan closes in roughly half the original duration.
          </li>
          <li>
            <strong>Pair Prepayment with a Parallel SIP:</strong> Instead of choosing strictly between debt freedom and wealth creation, test splitting bonuses 50/50—half toward principal reduction and half into an equity SIP via our <Link href="/calculator/finance/sip" className="text-calc-green font-semibold underline">SIP Calculator</Link>. Once the loan closes early, redirect the freed EMI into the SIP to supercharge retirement wealth.
          </li>
          <li>
            <strong>Check New vs. Old Tax Regime Impact:</strong> Under India&apos;s New Tax Regime, self-occupied home loan interest no longer yields a Section 24(b) deduction. That raises your effective borrowing cost to the full nominal rate, making prepayments significantly more lucrative than before. Verify your slab using our <Link href="/calculator/finance/income-tax" className="text-calc-green font-semibold underline">Income Tax Calculator</Link>.
          </li>
          <li>
            <strong>Time Prepayments Right After EMI Deduction:</strong> Submit part-payment transfers immediately after your monthly EMI clears so the entire upcoming 30-day cycle accrues interest on the lower reduced balance.
          </li>
          <li>
            <strong>Negotiate Repo Spreads Before Prepaying:</strong> Before deploying a large lump sum, ask your bank for a rate conversion if newly sanctioned borrowers pay 0.40%–0.75% less than your existing spread. Combining a lower spread with regular prepayments amplifies tenure reduction dramatically.
          </li>
          <li>
            <strong>Evaluate Rental vs. Ownership Cash Flow:</strong> If you are deciding whether to prepay an investment property mortgage or retain leverage for a second unit, check net cash-on-cash performance in our <Link href="/calculator/finance/rental-yield" className="text-calc-green font-semibold underline">Rental Yield Calculator</Link> and check equity ratios using the <Link href="/calculator/finance/ltv" className="text-calc-green font-semibold underline">LTV Calculator</Link>.
          </li>
        </ul>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          Prepayment Readiness Checklist Before You Transfer Funds
        </h3>
        <p className="text-sm text-gray-700 mb-3">
          Run through these seven practical verification steps before executing any sizable part-payment request with your bank or housing finance company:
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-sm">
          <li>Confirm you hold at least 6 months of household expenses plus 6 months of EMIs in a liquid sweep-in FD or liquid mutual fund so a sudden expense never forces you into high-interest debt.</li>
          <li>Confirm all high-cost debts (credit cards, BNPL dues, personal loans above 10%, and high-rate auto loans) are fully zeroed out before sending extra principal toward your mortgage.</li>
          <li>Verify your lender&apos;s minimum part-payment threshold (often 1–2 EMIs), annual online transaction count limit, and ensure your loan is on a zero-penalty floating rate.</li>
          <li>Check whether your bank requires submitting a formal part-payment form or net-banking instruction specifying <strong>Tenure Reduction</strong> rather than defaulting to EMI reduction.</li>
          <li>Cross-check your tax regime choice—under the New Tax Regime you lose Section 24(b) deductions on self-occupied homes, making prepayment savings equal to 100% of your nominal rate.</li>
          <li>Send the transfer immediately after your monthly EMI clears so interest accrues on the lower balance across the maximum possible number of days in the upcoming billing cycle.</li>
          <li>Download the updated amortization schedule 7–14 days after payment and cross-check the closing balance, revised end date, and EMI against your calculator projection; also ask for a revised repayment confirmation email for your records.</li>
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
