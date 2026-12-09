import React from "react";
import Link from "next/link";

export default function SolarPanelSavingsContent() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I calculate the right solar panel system size from my electricity bill?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Divide your average monthly electricity bill by your blended per-kWh tariff rate to find monthly kWh usage, multiply by 12 for annual kWh, and divide by annual generation per 1 kW (Peak Sun Hours × Performance Ratio × 365). Finally, verify that your shadow-free roof offers roughly 90 to 100 sq ft per kW.",
        },
      },
      {
        "@type": "Question",
        name: "How much electricity does a 1 kW solar system generate per day and per year?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "At 5.0 peak sun hours per day and a realistic 78% system performance ratio, 1 kW of rooftop solar produces about 3.9 kWh per day, 118 kWh per month, or roughly 1,420 kWh in Year 1. Depending on regional sunlight and shading, Indian installations typically yield 1,350 to 1,550 kWh per kW annually.",
        },
      },
      {
        "@type": "Question",
        name: "How much shadow-free roof area is needed for a 3 kW or 5 kW solar system?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Using high-efficiency 540W–580W Mono-PERC or TOPCon modules, allow approximately 85 to 100 square feet (8 to 9.5 sq meters) per kW including inter-row tilt spacing and maintenance walkways. A 3 kW system needs roughly 270–300 sq ft, while a 5 kW system requires 450–500 sq ft.",
        },
      },
      {
        "@type": "Question",
        name: "What is Performance Ratio (PR) in solar calculations?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Performance Ratio measures the fraction of theoretical solar irradiation that actually becomes usable AC electricity at your meter after real-world losses from inverter conversion, panel heat derating, DC/AC cabling resistance, dust soiling, and minor mismatch. Well-built residential systems typically achieve 75% to 82% PR.",
        },
      },
      {
        "@type": "Question",
        name: "How fast do solar panels degrade each year?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tier-1 monocrystalline solar panels typically experience 1.5%–2% initial light-induced degradation in Year 1 followed by 0.40% to 0.55% linear output decline annually. After 25 years, a well-maintained panel still delivers roughly 84% to 87% of its original rated output.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between simple payback and discounted payback period?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Simple payback counts how many years of nominal electricity bill savings equal your net upfront solar cost. Discounted payback discounts each future year's savings back to today's present value using your opportunity cost of capital (discount rate, e.g., 7%), showing when the project breaks even in real time-value-of-money terms.",
        },
      },
      {
        "@type": "Question",
        name: "How does government solar subsidy work under PM Surya Ghar Muft Bijli Yojana?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For eligible residential on-grid rooftop systems in India using DCR (Domestic Content Requirement) panels, central financial assistance currently provides ₹30,000 per kW up to 2 kW, plus ₹18,000 for the 3rd kW—capping at ₹78,000 total for 3 kW and larger systems. Some states offer additional state-level top-ups.",
        },
      },
      {
        "@type": "Question",
        name: "Can solar panels reduce my electricity bill to zero?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Grid-tied solar with net metering can offset 100% of your variable energy charges (kWh units), though most utilities still bill mandatory fixed sanctioned-load meter charges and minimum duties every month regardless of net export balance.",
        },
      },
      {
        "@type": "Question",
        name: "What happens if my roof area is smaller than the kW size needed for my full bill?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You should still install the maximum capacity your shadow-free roof accommodates. Because progressive electricity slabs charge the highest rates on your top units, even offsetting 30% to 50% of consumption wipes out your most expensive penalty slabs first and still delivers a 3-to-4-year payback.",
        },
      },
      {
        "@type": "Question",
        name: "Should I buy an on-grid solar system or a hybrid battery system?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "If your neighborhood experiences reliable grid power or rare short outages, an on-grid system without batteries costs 35%–45% less, avoids battery replacement costs every 5–7 years, and achieves much faster payback. Choose hybrid systems only if prolonged grid blackouts happen frequently.",
        },
      },
      {
        "@type": "Question",
        name: "How does utility tariff escalation affect 25-year solar ROI?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Grid electricity prices rise historically by 3% to 6% per year due to coal, transmission, and distribution cost inflation. Locking in free rooftop generation shields you from decades of tariff hikes, boosting 25-year cumulative net profit substantially.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need structural reinforcement on my RCC roof slab before installing solar?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Standard solar arrays add roughly 15 to 22 kg per square meter (3–4.5 lb/sq ft) including aluminum or galvanized mounting structures—well within normal RCC slab live-load margins. However, verify slab condition and waterproofing integrity first, especially on older roofs.",
        },
      },
      {
        "@type": "Question",
        name: "How often do solar panels need cleaning and maintenance?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Dry dust, bird droppings, and urban smog can reduce output by 10% to 25% if ignored. Gently rinsing panels with plain water early morning or late evening every 2 to 3 weeks (more frequently in dusty summer months) maintains peak generation with minimal ongoing cost.",
        },
      },
      {
        "@type": "Question",
        name: "Does net metering work during a power outage?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Standard on-grid inverters incorporate mandatory anti-islanding protection that shuts off solar export within milliseconds of a grid blackout to protect utility lineworkers from back-feed electrocution. Backup power during grid failure requires a hybrid inverter plus lithium/tubular battery bank.",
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
          Model Real 25-Year Rooftop ROI with the Solar Panel Savings Calculator
        </h2>
        <p className="mb-4">
          Switching to rooftop solar is no longer an ideological luxury—it has become one of the highest-yielding, lowest-risk home and commercial infrastructure upgrades available today. With residential upper-tier electricity tariffs routinely crossing ₹7.50 to ₹10.50 per kWh and central rooftop solar subsidies trimming upfront hardware outlays, a properly sized grid-tied solar PV system typically pays for itself in 3 to 4.5 years and generates essentially free clean electricity for another two decades.
        </p>
        <p className="mb-4">
          Yet sales brochures and hurried quotes often exaggerate solar returns by assuming 100% laboratory panel efficiency, zero roof temperature or inverter conversion losses, unlimited roof capacity, and zero output decline over 25 years. Our <strong>Solar Panel Savings Calculator</strong> gives you an engineering-grade financial projection grounded in real-world photovoltaic physics. Whether you enter your average <strong>monthly electricity bill (₹)</strong> or exact <strong>monthly kWh usage</strong>, the model checks your shadow-free <strong>roof area (sq ft or sq m)</strong> so you never oversize beyond physical terrace limits, factors in local <strong>peak sun hours</strong>, applies a realistic <strong>performance ratio (PR)</strong>, deducts either a flat government subsidy or percentage incentive, and simulates <strong>25 full years</strong> of panel degradation alongside utility tariff inflation.
        </p>
        <p className="mb-4">
          Homeowners and project planners searching for solar ROI answers typically need clarity on five key decisions: how many kilowatts (kW) of solar capacity actually fit on an existing roof; how many 550W panels are required; what net capital outlay remains after central or state subsidy; how quickly the investment breaks even on both nominal and time-value-of-money (discounted) bases; and what total cumulative wealth a 25-year solar asset creates compared to keeping money in bank deposits.
        </p>
        <p className="mb-4">
          Within seconds, you receive your recommended kW capacity, estimated 550W panel count, Year-1 monthly and annual generation, gross versus net installation cost, Year-1 savings, both <strong>Simple Payback Period</strong> and time-value-adjusted <strong>Discounted Payback Period</strong>, 25-year cumulative net profit, ROI percentage, an interactive break-even area chart, and a complete 25-year annual cash-flow schedule.
        </p>
        <p>
          If you do not yet know your monthly kilowatt-hour baseline, first run your home appliances through our{" "}
          <Link href="/calculator/everyday/electricity-bill-calculator" className="text-calc-green font-semibold underline">
            Electricity Bill Calculator
          </Link>{" "}
          or check your last two meter readings using our{" "}
          <Link href="/calculator/everyday/electricity" className="text-calc-green font-semibold underline">
            Electricity Meter Reading Calculator
          </Link>.
        </p>
      </section>

      {/* STEP-BY-STEP USAGE GUIDE */}
      <section className="bg-gray-50 p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          How to Use the Solar Panel Savings Calculator Step by Step
        </h2>
        <p className="mb-4">
          Follow these six steps using your latest utility bill and rough terrace measurements to build a realistic feasibility model:
        </p>
        <ol className="list-decimal pl-6 space-y-3 mb-6">
          <li>
            <strong>Select Input Mode (Monthly Bill vs. Monthly kWh):</strong> Toggle between entering your average monthly electricity bill in rupees (averaged across summer and winter months) or your exact monthly unit consumption in kWh. Entering average annual kWh divided by 12 eliminates seasonal summer bias.
          </li>
          <li>
            <strong>Enter Electricity Tariff Rate (₹/kWh):</strong> Input your effective per-unit grid rate (for example, ₹7.50/kWh). Notice that if your household sits in high progressive slabs (400+ units/month), offsetting top-tier units saves ₹8.50–₹10.00 per kWh.
          </li>
          <li>
            <strong>Input Shadow-Free Roof Area &amp; Peak Sun Hours:</strong> Measure usable terrace space free from parapet walls, water tanks, elevator shafts, and neighbor tree shadows in either <strong>sq ft</strong> or <strong>sq m</strong>. Set Peak Sun Hours (typically 4.5 to 5.5 hours/day across most of India; 5.0 is a solid national baseline).
          </li>
          <li>
            <strong>Set System Cost per kW &amp; Government Subsidy:</strong> Enter turnkey vendor pricing per kW including structure, inverter, DC/AC protection, earthing, and net metering (typically ₹52,000–₹68,000/kW for residential on-grid systems). Switch subsidy mode between <em>₹ Flat</em> (such as ₹78,000 PM Surya Ghar cap for 3 kW+ homes) or <em>% Cost</em> (useful for commercial accelerated depreciation or custom rebates).
          </li>
          <li>
            <strong>Review Technical &amp; Financial Assumptions:</strong> Keep the default 78% Performance Ratio, 0.55%/yr annual panel degradation, 4.0%/yr tariff escalation, and 7.0%/yr discount rate—or customize them to stress-test conservative vs. optimistic scenarios.
          </li>
          <li>
            <strong>Inspect Payback, Roof Constraints &amp; 25-Year Cash Flow:</strong> Check whether your roof area constrains full bill offset (flagged automatically if your load exceeds 100 sq ft/kW roof capacity), review Simple vs. Discounted Payback, explore the cumulative cash-flow curve, and click <em>View 25-Year Cash Flow Table</em> for year-by-year numbers.
          </li>
        </ol>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          Key Metrics Explained on Your Results Dashboard
        </h3>
        <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base">
          <li>
            <strong>Recommended System Size (kW) &amp; Panel Count:</strong> Sized automatically to match your annual load while staying strictly within usable roof area (~100 sq ft/kW and ~550W per module).
          </li>
          <li>
            <strong>Net Cost After Subsidy:</strong> Gross system outlay minus applicable subsidy—your true out-of-pocket capital investment.
          </li>
          <li>
            <strong>Simple vs. Discounted Payback:</strong> Simple payback marks the calendar year nominal savings recover net cost; discounted payback adjusts future cash flows by your discount rate (for example, 7% FD alternative return) for apples-to-apples financial rigor.
          </li>
          <li>
            <strong>25-Year Net Cumulative Profit &amp; ROI:</strong> Total electricity bill savings over 25 years minus initial net investment.
          </li>
        </ul>
      </section>

      {/* MATHEMATICAL FORMULAS & VARIABLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Solar Sizing, Degradation &amp; 25-Year Financial Formulas Explained
        </h2>
        <p className="mb-4">
          Accurate solar engineering combines photovoltaic physics with discounted cash-flow (DCF) capital budgeting. Every metric inside our calculator follows these transparent formulas:
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          1. System Sizing &amp; Roof Area Constraint Equations
        </h3>
        <div className="bg-slate-900 text-slate-100 p-5 rounded-xl font-mono text-xs sm:text-sm space-y-2 mb-6 overflow-x-auto">
          <div>Target Annual Load (kWh/yr) = Monthly kWh &times; 12</div>
          <div>Annual Generation per 1 kW = Peak Sun Hours &times; (Performance Ratio % &divide; 100) &times; 365</div>
          <div>Required System Size (kW) = Target Annual Load &divide; Annual Generation per 1 kW</div>
          <div>Max Roof Capacity (kW) = Shadow-Free Roof Area (sq ft) &divide; 100</div>
          <div>Recommended System Size (kW) = min(Required System Size, Max Roof Capacity)</div>
          <div>Estimated 550W Panels = ceil(Recommended kW &times; 1,000 &divide; 550)</div>
        </div>
        <p className="text-sm text-gray-600 mb-6">
          Notice why Performance Ratio (PR) matters: a 1 kW array receiving 5.0 Peak Sun Hours theoretically sees 5.0 kWh/day of solar insolation, yet heat on rooftop modules (60°C cell temperatures drop voltage), inverter efficiency (97%), DC/AC cable drops, and dust reduce net AC energy delivered to your meter by roughly 22% (PR = 78%), leaving <code>5.0 &times; 0.78 &times; 365 = 1,423.5 kWh/year</code> per kW.
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          2. Multi-Year Degradation, Tariff Inflation &amp; Cash-Flow Model (Year t = 1 to 25)
        </h3>
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm font-mono text-xs sm:text-sm text-calc-black space-y-2 mb-6 overflow-x-auto">
          <div>Net Cost = (Recommended kW &times; Cost per kW) &minus; Subsidy</div>
          <div>Gen<sub>t</sub> (kWh) = Year-1 Generation &times; (1 &minus; Degradation Rate)<sup>t &minus; 1</sup></div>
          <div>Tariff<sub>t</sub> (₹/kWh) = Base Tariff &times; (1 + Tariff Escalation)<sup>t &minus; 1</sup></div>
          <div>Annual Savings<sub>t</sub> = Gen<sub>t</sub> &times; Tariff<sub>t</sub></div>
          <div>Discounted Savings<sub>t</sub> = Annual Savings<sub>t</sub> &divide; (1 + Discount Rate)<sup>t</sup></div>
          <div>25-Year ROI (%) = [ (&Sigma; Annual Savings<sub>1..25</sub> &minus; Net Cost) &divide; Net Cost ] &times; 100</div>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          3. Why Discounted Payback Beats Simple Payback for Big Investments
        </h3>
        <p className="text-sm text-gray-600 mb-6">
          Simple payback treats ₹54,000 saved in Year 4 identically to ₹54,000 in cash today, ignoring the 7% interest that money could otherwise earn in a fixed deposit or debt fund. Discounted payback applies a 7% annual discount factor so every rupee of future electricity savings is measured in today&apos;s purchasing power—proving that even after opportunity cost, rooftop solar remains extraordinarily profitable.
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-3">
          4. Where the 22% Real-World Loss Goes (Typical 78% Performance Ratio Breakdown)
        </h3>
        <div className="overflow-x-auto mb-4 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Loss Mechanism</th>
                <th className="px-4 py-3 font-semibold text-right">Typical Derating Loss</th>
                <th className="px-4 py-3 font-semibold">Engineering Cause &amp; Mitigation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">High Roof Cell Temperature</td>
                <td className="px-4 py-3 text-right">7% – 10%</td>
                <td className="px-4 py-3">Solar cells heat up to 55–65°C under sun; elevated rails improve airflow.</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Dust, Bird Droppings &amp; Soiling</td>
                <td className="px-4 py-3 text-right">4% – 6%</td>
                <td className="px-4 py-3">Dry urban dust blocks photons; bi-weekly water rinsing keeps loss low.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Inverter DC-to-AC Conversion</td>
                <td className="px-4 py-3 text-right">2.5% – 3.5%</td>
                <td className="px-4 py-3">Tier-1 string inverters achieve 97%+ Euro efficiency under normal loads.</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">DC/AC Cable &amp; Mismatch Losses</td>
                <td className="px-4 py-3 text-right">2.5% – 4.0%</td>
                <td className="px-4 py-3">Proper 4–6 sq mm UV cables and half-cut cells minimize ohmic voltage drop.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Grid Outage / Anti-Islanding Downtime</td>
                <td className="px-4 py-3 text-right">1% – 3%</td>
                <td className="px-4 py-3">On-grid inverters pause export during daytime neighborhood grid outages.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 4 DETAILED WORKED EXAMPLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          4 Worked Solar Panel Savings Examples (Beginner to Edge Case)
        </h2>
        <p className="mb-6">
          Below are four real-world rooftop solar scenarios verified directly against our 25-year engineering model, spanning a starter 2.5 kW home, a standard 5 kW villa, a large commercial building, and a roof-constrained high-bill house.
        </p>

        <div className="space-y-6">
          {/* Example 1 */}
          <div className="border-l-4 border-emerald-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 1 (Beginner): Compact 2–3 kW Residential System with Central Subsidy
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Inputs:</strong> Monthly Bill ₹2,200 @ ₹7.50/kWh (293.3 kWh/mo) | Roof 300 sq ft | Peak Sun 5.0 hrs | Cost ₹60,000/kW | Flat Subsidy ₹60,000 | PR 78%, Degradation 0.55%/yr, Escalation 4%/yr, Discount Rate 7%/yr.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Recommended Size:</strong> 2.47 kW (~5 panels of 550W)</div>
              <div><strong>Year-1 Output:</strong> 3,516 kWh/yr (293 kWh/mo; 99.9% offset)</div>
              <div><strong>Gross / Subsidy / Net Cost:</strong> ₹1,48,200 &minus; ₹60,000 = ₹88,200</div>
              <div><strong>Year-1 Bill Savings:</strong> ₹26,370 (₹2,198/mo)</div>
              <div className="text-calc-green font-bold"><strong>Payback (Simple / Discounted):</strong> 3.2 yrs / 3.8 yrs</div>
              <div className="text-calc-green font-bold"><strong>25-Year Net Profit:</strong> ₹9,29,140 (1,053% ROI)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Step-by-Step Math &amp; Takeaway:</strong> At 5.0 peak sun hours &times; 78% PR &times; 365 days, 1 kW generates 1,423.5 kWh/year. Offsetting 3,520 kWh/year (293.3 kWh/mo &times; 12) requires <code>3,520 &divide; 1,423.5 = 2.47 kW</code>, fitting comfortably inside the 300 sq ft roof (max 3.0 kW). Even for a modest ₹2,200/month bill, ₹60,000 subsidy cuts net outlay under ₹90,000, breaking even in 3.2 years simple (3.8 years discounted) and generating ₹9,29,140 net 25-year profit.
            </p>
          </div>

          {/* Example 2 */}
          <div className="border-l-4 border-blue-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 2 (Intermediate): Standard 5 kW Independent House / Duplex with AC Load
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Inputs:</strong> Monthly Bill ₹4,500 @ ₹7.50/kWh (600 kWh/mo) | Roof 550 sq ft | Peak Sun 5.0 hrs | Cost ₹60,000/kW | Flat Subsidy ₹78,000 (PM Surya Ghar cap) | PR 78%, Degradation 0.55%/yr, Escalation 4%/yr, Discount Rate 7%/yr.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Recommended Size:</strong> 5.06 kW (~10 panels, 506 sq ft used)</div>
              <div><strong>Year-1 Output:</strong> 7,203 kWh/yr (600 kWh/mo; 100% offset)</div>
              <div><strong>Gross / Subsidy / Net Cost:</strong> ₹3,03,600 &minus; ₹78,000 = ₹2,25,600</div>
              <div><strong>Year-1 Bill Savings:</strong> ₹54,022 (Year 10: ₹73,167/yr)</div>
              <div className="text-calc-green font-bold"><strong>Payback (Simple / Discounted):</strong> 4.0 yrs / 4.8 yrs</div>
              <div className="text-calc-green font-bold"><strong>25-Year Net Profit:</strong> ₹18,58,505 (824% ROI)</div>
            </div>
            <div className="mt-4 overflow-x-auto rounded-lg border border-gray-200">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="bg-gray-100 text-calc-black">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Milestone Year</th>
                    <th className="px-3 py-2 font-semibold text-right">Generation</th>
                    <th className="px-3 py-2 font-semibold text-right">Grid Tariff</th>
                    <th className="px-3 py-2 font-semibold text-right">Annual Savings</th>
                    <th className="px-3 py-2 font-semibold text-right">Cum. Net Cash Flow</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-3 py-2 font-medium">Year 1</td>
                    <td className="px-3 py-2 text-right">7,203 kWh</td>
                    <td className="px-3 py-2 text-right">₹7.50</td>
                    <td className="px-3 py-2 text-right">₹54,022</td>
                    <td className="px-3 py-2 text-right text-red-700">&minus;₹1,71,578</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-3 py-2 font-medium">Year 5</td>
                    <td className="px-3 py-2 text-right">7,046 kWh</td>
                    <td className="px-3 py-2 text-right">₹8.77</td>
                    <td className="px-3 py-2 text-right">₹61,819</td>
                    <td className="px-3 py-2 text-right font-semibold text-calc-green">+₹63,674</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium">Year 10</td>
                    <td className="px-3 py-2 text-right">6,854 kWh</td>
                    <td className="px-3 py-2 text-right">₹10.67</td>
                    <td className="px-3 py-2 text-right">₹73,167</td>
                    <td className="px-3 py-2 text-right font-semibold text-calc-green">+₹4,06,047</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-3 py-2 font-medium">Year 25</td>
                    <td className="px-3 py-2 text-right">6,310 kWh</td>
                    <td className="px-3 py-2 text-right">₹19.22</td>
                    <td className="px-3 py-2 text-right">₹1,21,307</td>
                    <td className="px-3 py-2 text-right font-bold text-calc-green">+₹18,58,505</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Step-by-Step Math &amp; Takeaway:</strong> Notice how tariff escalation and net-metering compounding reshape the long-term return: in Year 1 the 5.06 kW plant produces 7,203 kWh worth ₹54,022 at ₹7.50/kWh, recovering the entire ₹2,25,600 net outlay by Year 4.0 (or Year 4.8 discounted at 7%). Even after modest 0.55%/year module degradation lowers output to 6,310 kWh in Year 25, 4% annual grid tariff growth raises Year-25 annual savings to ₹1,21,307—delivering ₹18,58,505 in pure post-payback profit.
            </p>
          </div>

          {/* Example 3 */}
          <div className="border-l-4 border-purple-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 3 (Advanced): Commercial / Clinic Building Sized Directly from kWh Usage
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Inputs:</strong> Monthly Usage 1,200 kWh @ ₹9.50/kWh commercial rate | Roof 110 sq m (1,184 sq ft) | Peak Sun 5.2 hrs | Cost ₹52,000/kW (economy of scale) | Tax/Accelerated Benefit 20% | PR 80%, Degradation 0.50%/yr, Escalation 5%/yr, Discount Rate 8%/yr.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Recommended Size:</strong> 9.48 kW (~18 panels, 948 sq ft used)</div>
              <div><strong>Year-1 Output:</strong> 14,394 kWh/yr (1,200 kWh/mo; 100% offset)</div>
              <div><strong>Gross / 20% Benefit / Net Cost:</strong> ₹4,92,960 &minus; ₹98,592 = ₹3,94,368</div>
              <div><strong>Year-1 Savings:</strong> ₹1,36,747 (₹11,396/mo)</div>
              <div className="text-calc-green font-bold"><strong>Payback (Simple / Discounted):</strong> 2.8 yrs / 3.2 yrs</div>
              <div className="text-calc-green font-bold"><strong>25-Year Net Profit:</strong> ₹56,79,070 (1,440% ROI)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Step-by-Step Math &amp; Takeaway:</strong> Commercial properties pay steeper ₹9.50–₹12/kWh daytime tariffs (when solar generation peaks!) and qualify for 40% accelerated tax depreciation in India—modeled here conservatively as a 20% net capital credit. Generating 14,394 kWh in Year 1 saves ₹1,36,747 immediately, compressing payback below 3 years and building ₹56.79 lakhs in cumulative net cash flow across 25 years.
            </p>
          </div>

          {/* Example 4 */}
          <div className="border-l-4 border-amber-500 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 4 (Edge Case): Roof-Area Constrained Townhouse with Partial Bill Offset
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Inputs:</strong> Monthly Bill ₹7,000 @ ₹8.00/kWh (875 kWh/mo) | Shadow-Free Roof ONLY 250 sq ft | Peak Sun 4.5 hrs | Cost ₹62,000/kW | Flat Subsidy ₹78,000 | PR 75%, Degradation 0.60%/yr, Escalation 4%/yr, Discount Rate 7%/yr.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Load Requires vs. Max Roof Fit:</strong> 8.52 kW needed vs. 2.50 kW max</div>
              <div><strong>Recommended Capped Size:</strong> 2.50 kW (5 panels; 29.3% bill offset)</div>
              <div><strong>Year-1 Output:</strong> 3,080 kWh/yr (257 kWh/mo)</div>
              <div><strong>Net Cost After Subsidy:</strong> ₹1,55,000 &minus; ₹78,000 = ₹77,000</div>
              <div className="text-calc-green font-bold"><strong>Payback (Simple / Discounted):</strong> 3.0 yrs / 3.5 yrs</div>
              <div className="text-calc-green font-bold"><strong>25-Year Net Profit:</strong> ₹8,66,954 (1,126% ROI)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Step-by-Step Math &amp; Takeaway:</strong> Full offset of 10,500 kWh/year at 4.5 sun hours and 75% PR (1,231.9 kWh/kW/yr) demands 8.52 kW, yet 250 sq ft holds at most <code>250 &divide; 100 = 2.50 kW</code>. Even though the capped 2.5 kW array offsets just 29.3% of total usage, those 257 monthly solar units erase the household&apos;s costliest ₹8.00/kWh top-slab consumption first—recovering the ₹77,000 net cost in just 3.0 years!
            </p>
          </div>
        </div>
      </section>

      {/* ON-GRID VS HYBRID VS SOLAR WATER HEATER */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Comparing Solar Architectures: On-Grid vs. Hybrid Battery vs. Off-Grid
        </h2>
        <p className="mb-4 text-sm text-gray-600">
          Before finalizing vendor specs, confirm which solar topology fits your local grid reliability. Adding unnecessary batteries can double payback duration without improving energy generation:
        </p>
        <div className="overflow-x-auto mb-6 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-calc-green text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Solar Topology</th>
                <th className="px-4 py-3 font-semibold">Approx. Cost / kW</th>
                <th className="px-4 py-3 font-semibold">Subsidy Eligible?</th>
                <th className="px-4 py-3 font-semibold">Typical Simple Payback</th>
                <th className="px-4 py-3 font-semibold">Best Use Case</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">On-Grid (Net Metered)</td>
                <td className="px-4 py-3">₹52,000 – ₹65,000/kW</td>
                <td className="px-4 py-3 text-calc-green font-semibold">Yes (Full DCR)</td>
                <td className="px-4 py-3 font-semibold">3.0 – 4.5 years</td>
                <td className="px-4 py-3">Urban &amp; suburban homes with stable grid supply</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Hybrid (Grid + Lithium Battery)</td>
                <td className="px-4 py-3">₹85,000 – ₹1,15,000/kW</td>
                <td className="px-4 py-3">Partial / Inverter Excluded</td>
                <td className="px-4 py-3">5.8 – 8.5 years</td>
                <td className="px-4 py-3">Areas with frequent 2–6 hr daytime grid cuts</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Off-Grid (Standalone)</td>
                <td className="px-4 py-3">₹80,000 – ₹1,05,000/kW</td>
                <td className="px-4 py-3 text-red-700">No</td>
                <td className="px-4 py-3">7.0 – 10+ years</td>
                <td className="px-4 py-3">Remote farmhouses without utility grid lines</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-600">
          Notice also that homes relying on 2,000W electric geysers for large joint families can sometimes pair a 3 kW on-grid PV system with a dedicated evacuated-tube solar water heater, shrinking daytime thermal load further without oversized battery banks.
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-3 mt-8">
          25-Year Opportunity Cost Benchmark: ₹2.25 Lakhs in Solar vs. FD vs. Equity SIP
        </h3>
        <p className="mb-4 text-sm text-gray-600">
          Because electricity bill savings are not taxed as personal income, every rupee saved on your monthly DISCOM bill is equivalent to earning roughly ₹1.43 pre-tax in the 30% income tax bracket. Comparing the ₹2,25,600 net investment from Example 2 against conventional financial assets illustrates why rooftop solar ranks among the strongest capital allocations available:
        </p>
        <div className="overflow-x-auto mb-4 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">₹2,25,600 Capital Deployment</th>
                <th className="px-4 py-3 font-semibold">Risk &amp; Liquidity Profile</th>
                <th className="px-4 py-3 font-semibold">Tax Treatment</th>
                <th className="px-4 py-3 font-semibold text-right">25-Year Cumulative Net Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">5 kW Rooftop Solar (Example 2)</td>
                <td className="px-4 py-3">Low risk; tied to roof structure</td>
                <td className="px-4 py-3 text-calc-green font-semibold">100% Tax-Free Savings</td>
                <td className="px-4 py-3 text-right font-bold text-calc-green">₹18.59L net savings (+hardware)</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Bank FD @ 7.0% (30% Tax Slab)</td>
                <td className="px-4 py-3">Very low risk; liquid</td>
                <td className="px-4 py-3">Taxed yearly (~4.82% post-tax)</td>
                <td className="px-4 py-3 text-right">~₹5.06L net gain</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Equity Index Fund @ 11% CAGR</td>
                <td className="px-4 py-3">High short-term market volatility</td>
                <td className="px-4 py-3">12.5% LTCG on exit</td>
                <td className="px-4 py-3 text-right">~₹24.7L post-tax gain</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* BENCHMARK TABLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Solar System Size, Roof Area &amp; Regional Sunlight Reference Tables
        </h2>
        <p className="mb-4">
          Use these quick-reference benchmarks to match standard residential system sizes against roof space, typical turnkey budgets, and regional solar irradiation:
        </p>

        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-calc-green text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">System Size</th>
                <th className="px-4 py-3 font-semibold">Approx. 550W Panels</th>
                <th className="px-4 py-3 font-semibold">Min. Shadow-Free Roof</th>
                <th className="px-4 py-3 font-semibold text-right">Est. Annual Gen (PR 78%, 5h)</th>
                <th className="px-4 py-3 font-semibold text-right">Ideal Monthly Bill Range</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">1 kW</td>
                <td className="px-4 py-3">2 panels</td>
                <td className="px-4 py-3">100 sq ft (9.3 sq m)</td>
                <td className="px-4 py-3 text-right">~1,424 kWh/yr</td>
                <td className="px-4 py-3 text-right">₹800 – ₹1,200</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">2 kW</td>
                <td className="px-4 py-3">4 panels</td>
                <td className="px-4 py-3">200 sq ft (18.6 sq m)</td>
                <td className="px-4 py-3 text-right">~2,847 kWh/yr</td>
                <td className="px-4 py-3 text-right">₹1,600 – ₹2,400</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">3 kW</td>
                <td className="px-4 py-3">6 panels</td>
                <td className="px-4 py-3">300 sq ft (27.9 sq m)</td>
                <td className="px-4 py-3 text-right">~4,271 kWh/yr</td>
                <td className="px-4 py-3 text-right">₹2,500 – ₹3,500</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">5 kW</td>
                <td className="px-4 py-3">10 panels</td>
                <td className="px-4 py-3">500 sq ft (46.5 sq m)</td>
                <td className="px-4 py-3 text-right">~7,118 kWh/yr</td>
                <td className="px-4 py-3 text-right">₹4,200 – ₹5,800</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">8 kW</td>
                <td className="px-4 py-3">15 panels</td>
                <td className="px-4 py-3">800 sq ft (74.3 sq m)</td>
                <td className="px-4 py-3 text-right">~11,388 kWh/yr</td>
                <td className="px-4 py-3 text-right">₹7,000 – ₹9,500</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">10 kW</td>
                <td className="px-4 py-3">19 panels</td>
                <td className="px-4 py-3">1,000 sq ft (92.9 sq m)</td>
                <td className="px-4 py-3 text-right">~14,235 kWh/yr</td>
                <td className="px-4 py-3 text-right">₹9,000 – ₹12,500</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3 mt-8">
          Turnkey Cost Breakdown for a Standard 5 kW On-Grid Rooftop System
        </h3>
        <p className="mb-4 text-sm text-gray-600">
          When evaluating vendor quotations around ₹55,000 to ₹65,000 per kW (₹2,75,000 to ₹3,25,000 gross for 5 kW before ₹78,000 subsidy), here is how quality engineering budgets allocate hardware and installation:
        </p>
        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-calc-green text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Cost Component</th>
                <th className="px-4 py-3 font-semibold text-right">Typical Share</th>
                <th className="px-4 py-3 font-semibold">Quality Specification to Verify</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">Solar PV Modules (DCR 550W &times; 9–10)</td>
                <td className="px-4 py-3 text-right">48% – 54%</td>
                <td className="px-4 py-3">ALMM-approved Tier-1 Mono-PERC or N-Type TOPCon with 25-yr warranty</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">On-Grid String Inverter (5 kW)</td>
                <td className="px-4 py-3 text-right">16% – 20%</td>
                <td className="px-4 py-3">IP65 outdoor-rated dual-MPPT inverter with Wi-Fi app &amp; 7–10 yr warranty</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Mounting Structure &amp; Fasteners</td>
                <td className="px-4 py-3 text-right">10% – 14%</td>
                <td className="px-4 py-3">Hot-dip galvanized (HDGI 80+ micron) or anodized aluminum + SS304 bolts</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">DCDB/ACDB, Cables, Earthing &amp; LA</td>
                <td className="px-4 py-3 text-right">8% – 10%</td>
                <td className="px-4 py-3">TUV 4 sq mm solar DC wire, Type-II SPDs, lightning arrester, 3 earth pits</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Installation, Net Metering &amp; Liaison</td>
                <td className="px-4 py-3 text-right">8% – 12%</td>
                <td className="px-4 py-3">DISCOM feasibility, bi-directional meter testing &amp; PM Surya Ghar portal filing</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3">
          Typical Daily Peak Sun Hours by Region
        </h3>
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Geographic Zone</th>
                <th className="px-4 py-3 font-semibold">Avg. Peak Sun Hours</th>
                <th className="px-4 py-3 font-semibold">Est. Annual Yield / kW (PR 78%)</th>
                <th className="px-4 py-3 font-semibold">Key Weather Consideration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">Rajasthan, Gujarat &amp; Ladakh</td>
                <td className="px-4 py-3">5.4 – 6.0 hrs/day</td>
                <td className="px-4 py-3">1,535 – 1,705 kWh/kW</td>
                <td className="px-4 py-3">High irradiation; wash dust every 10–14 days</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Maharashtra, Telangana, Karnataka &amp; TN</td>
                <td className="px-4 py-3">4.8 – 5.3 hrs/day</td>
                <td className="px-4 py-3">1,365 – 1,510 kWh/kW</td>
                <td className="px-4 py-3">Strong year-round output; monsoon cloud dip Jul–Aug</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Delhi NCR, UP, Punjab &amp; Haryana</td>
                <td className="px-4 py-3">4.6 – 5.1 hrs/day</td>
                <td className="px-4 py-3">1,310 – 1,450 kWh/kW</td>
                <td className="px-4 py-3">Winter fog reduces Dec–Jan output; summer peaks match ACs</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Kerala, Coastal &amp; Northeast India</td>
                <td className="px-4 py-3">4.1 – 4.6 hrs/day</td>
                <td className="px-4 py-3">1,165 – 1,310 kWh/kW</td>
                <td className="px-4 py-3">Longer monsoon cloud cover; use marine-grade corrosion mounts</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* KEY FACTORS & COMMON MISTAKES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Key Engineering Factors &amp; 5 Costly Solar Buyer Mistakes
        </h2>
        <p className="mb-4">
          Two identically priced 5 kW quotes can perform 25% differently over 25 years depending on tilt angle, shading, inverter sizing, and net-metering rules. Watch closely for these design factors and traps:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">1. Partial Shading Losses</h3>
            <p className="text-sm text-gray-600">
              In traditional string inverters, shading just 10% of one panel behind an overhead water tank or parapet wall can drag down output across the entire connected string by 30%–50%. Map afternoon and winter shadows carefully or specify half-cut modules / micro-inverters.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">2. Azimuth &amp; Roof Tilt Angle</h3>
            <p className="text-sm text-gray-600">
              In the Northern Hemisphere (including all of India), panels should face <strong>true South</strong> tilted close to your city&apos;s latitude (typically 12° in Bengaluru/Chennai to 28° in Delhi) to maximize annual kWh capture and self-cleaning rain runoff.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">3. Net Metering vs. Gross Metering</h3>
            <p className="text-sm text-gray-600">
              Under <strong>Net Metering</strong>, exported midday solar units credit 1:1 against evening imports—delivering full retail tariff value (₹7–₹10/kWh). Under Gross Metering, export feed-in rates can be much lower (₹2.50–₹3.50/kWh). Verify state net-metering caps before installing &gt;5 kW or &gt;10 kW systems.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">4. Inverter Warranty &amp; Replacement Budget</h3>
            <p className="text-sm text-gray-600">
              Solar panels carry 25-year performance warranties, whereas string inverters typically carry 5-to-10-year warranties and may require one replacement around Year 11–14 (~₹35,000–₹55,000 for 5 kW). Including a slightly conservative PR or discount rate keeps your 25-year ROI grounded.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 1: Oversizing Beyond Annual Consumption Without Export Compensation</h3>
            <p className="text-sm">
              Installing a 10 kW array when your home uses 450 kWh/month wastes capital if your local DISCOM settles surplus year-end net-metering units at ₹2/kWh or lapses unused credits annually. Size closely to 95%–105% of annual kWh demand.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 2: Buying Non-DCR Panels When Claiming Central Residential Subsidy</h3>
            <p className="text-sm">
              India&apos;s PM Surya Ghar subsidy strictly requires Domestic Content Requirement (DCR) panels manufactured with Indian solar cells and modules. Installing imported non-DCR panels disqualifies subsidy disbursement after inspection.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 3: Compromising on Structure Galvanizing &amp; Earthing</h3>
            <p className="text-sm">
              Cheap mild-steel painted structures rust within 3 years, and skipping separate DC/AC chemical earthing pits + Surge Protection Devices (SPDs) exposes expensive inverters to monsoon lightning surges. Insist on hot-dip galvanized or anodized aluminum rails.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 4: Drilling Unsealed Anchors Into Older RCC Roof Slabs</h3>
            <p className="text-sm">
              Unsealed anchor bolts puncture roof waterproofing membranes and cause ceiling dampness during monsoons. Always require chemical anchor grouting + elastomeric PU/epoxy waterproofing seals around every baseplate—or non-penetrating ballasted structures on finished terrace tiles. Check roof slab parameters via our <Link href="/calculator/construction/roof-slab-estimator" className="text-calc-green font-semibold underline">Roof Slab Estimator</Link>.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 5: Ignoring Annual Utility Tariff Escalation &amp; Performance Ratio</h3>
            <p className="text-sm">
              Evaluating solar at 100% nameplate output with frozen electricity prices skews long-term planning in opposite directions. A realistic 78% Performance Ratio keeps Year-1 kWh expectations honest, while modeling a modest 4% annual tariff escalation reveals why solar cash savings more than double between Year 1 and Year 20 even after gradual 0.55%/yr module degradation.
            </p>
          </div>
        </div>
      </section>

      {/* OPTIMIZATION TIPS */}
      <section className="bg-emerald-50/60 p-6 rounded-xl border border-emerald-200">
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          How to Maximize Solar Savings &amp; Accelerate Payback
        </h2>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            <strong>Audit &amp; Trim Waste Before Sizing Solar:</strong> Swapping old induction fans for BLDC fans and tuning AC temperatures first via our <Link href="/calculator/everyday/electricity-bill-calculator" className="text-calc-green font-semibold underline">Electricity Bill Calculator</Link> often lets a household drop from a 5 kW array to a 3.5 kW array—saving ₹90,000 in upfront solar hardware!
          </li>
          <li>
            <strong>Evaluate Solar Financing vs. Cash Using Real ROI:</strong> With 25-year solar IRRs routinely exceeding 22%–28% tax-free, even taking a 7%–8.5% subsidized solar loan via our <Link href="/calculator/finance/emi" className="text-calc-green font-semibold underline">EMI Calculator</Link> frequently leaves monthly loan EMIs close to your eliminated electricity bill!
          </li>
          <li>
            <strong>Check Sanctioned Load Alignment:</strong> Most DISCOMs cap net-metered rooftop capacity at 100% of your meter&apos;s sanctioned load (e.g., 5 kW sanctioned load allows up to 5 kW solar). Upgrade sanctioned load on your utility portal before applying for net metering if required.
          </li>
          <li>
            <strong>Build Solar Readiness Into New Home Construction:</strong> Planning a new house with our <Link href="/calculator/construction/construction-cost" className="text-calc-green font-semibold underline">House Construction Cost Estimator</Link>? Route a dedicated 25 mm solar DC/AC conduit pipe from terrace to meter board during brick/plaster work and position overhead water tanks on the north edge of the terrace so the south roof remains 100% shadow-free.
          </li>
          <li>
            <strong>Verify Inverter &amp; Cable Sizing:</strong> Confirm string voltage and AC current limits stay safe under peak midday irradiance using our <Link href="/calculator/engineering/ohms-law-power" className="text-calc-green font-semibold underline">Ohm&apos;s Law &amp; Power Calculator</Link>.
          </li>
          <li>
            <strong>Monitor Monthly Generation Against Seasonal Targets:</strong> Check your inverter telemetry app once a month during the first year and compare actual kWh produced against the seasonal solar curve (remembering that clear spring and autumn months generate 20%–30% more power than monsoon July–August). Rapid drops in output usually point to dust buildup or a tripped AC breaker rather than permanent panel failure.
          </li>
          <li>
            <strong>Keep Physical Documentation for Warranty &amp; Insurance:</strong> Store panel serial-number flash reports, inverter warranty certificates, net-metering commissioning letters, and property homeowner insurance endorsements together—most modern home-insurance policies can add rooftop solar hardware protection against storm or hail damage for a nominal annual rider.
          </li>
        </ul>

        <h3 className="font-bold text-lg text-calc-black mb-2 mt-6">
          8-Point Solar Rooftop Commissioning &amp; Quality Checklist
        </h3>
        <ol className="list-decimal pl-6 space-y-2 text-sm text-gray-700">
          <li>Verify serial numbers and DCR authenticity certificates for every module prior to rooftop mounting.</li>
          <li>Confirm true South orientation (or East-West split for pitched metal roofs) and clean 15°–25° tilt clearance free from parapet shadows.</li>
          <li>Inspect every roof-anchor fastener for chemical epoxy grouting and PU waterproofing sealant before concrete curing.</li>
          <li>Verify separate DC, AC, and Lightning Arrester chemical earthing pits with low earth-resistance testing.</li>
          <li>Check DCDB and ACDB surge protection devices (SPDs) and DC isolator MCB ratings match inverter specifications.</li>
          <li>Ensure the inverter Wi-Fi telemetry app logs daily kWh generation cleanly on your phone before releasing final payment.</li>
          <li>Cross-check the first full bi-directional net-metered utility bill to confirm exported kWh credits offset imported units accurately.</li>
          <li>Schedule simple bi-weekly early-morning water rinses to prevent summer dust buildup from shaving 10%–15% off output.</li>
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
