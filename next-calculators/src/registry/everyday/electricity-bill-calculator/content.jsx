import React from "react";
import Link from "next/link";

export default function ElectricityBillContent() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How is a monthly electricity bill calculated from appliance wattage?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "First convert each appliance's power rating from Watts to Kilowatts by dividing by 1,000. Multiply kW by quantity, daily hours of operation, and days per month to find monthly kWh (units). Sum all appliances, apply either a flat per-kWh tariff or progressive utility slab rates, add fixed monthly meter charges, and apply state electricity tax or duty.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between this Electricity Bill Calculator and a meter-reading calculator?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A meter-reading calculator works backward from total kWh already recorded on your utility meter, whereas this appliance-and-slab Electricity Bill Calculator builds your bill bottom-up by appliance, wattage, daily schedule, and progressive slab brackets so you can pinpoint exactly which devices drive your bill.",
        },
      },
      {
        "@type": "Question",
        name: "How do progressive electricity slab rates work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Under progressive slab pricing, utility boards charge lower rates for initial baseline consumption (such as 0–100 kWh at ₹4.50/kWh), moderate rates for the next bracket (101–200 kWh at ₹6.50/kWh), and progressively steeper rates for higher brackets (201–400 kWh at ₹8.00/kWh and above 400 kWh at ₹9.50/kWh). Only the units falling inside each tier are billed at that tier's price.",
        },
      },
      {
        "@type": "Question",
        name: "Why is my split AC or refrigerator using fewer kWh than its sticker wattage?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Inverter air conditioners and refrigerators cycle their compressors up and down rather than running at 100% peak wattage continuously. A 1.5-ton inverter AC rated at 1,650W peak typically averages 1,000W to 1,250W across an overnight cycle, while a refrigerator rated at 180W–220W runs its compressor roughly 10 to 14 hours per day.",
        },
      },
      {
        "@type": "Question",
        name: "What is 1 unit of electricity in kWh?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "One commercial electricity unit equals exactly 1 Kilowatt-hour (1 kWh), or 1,000 Watt-hours. Running a 1,000-Watt appliance for 1 hour—or a 100-Watt device for 10 hours—consumes 1 unit of electricity.",
        },
      },
      {
        "@type": "Question",
        name: "Why do I still get an electricity bill when my house is locked for a month?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Every grid connection carries a mandatory fixed monthly meter or sanctioned-load charge regardless of zero usage, plus electricity duty and any standby phantom loads from routers, set-top boxes, or inverters left switched on.",
        },
      },
      {
        "@type": "Question",
        name: "How much electricity does a 1.5-ton split AC consume per hour?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A 5-star 1.5-ton inverter AC averages roughly 0.9 to 1.25 kWh per hour depending on ambient outdoor heat, thermostat setpoint (24°C–26°C vs. 18°C), and room insulation. Non-inverter older window ACs can pull 1.5 to 1.9 kWh per hour continuously.",
        },
      },
      {
        "@type": "Question",
        name: "Does changing ceiling fans to BLDC fans meaningfully reduce electricity bills?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Standard induction ceiling fans draw 70W to 80W, whereas modern BLDC fans consume just 28W to 35W at similar airflow. Across three fans running 12 hours daily, switching to BLDC saves roughly 48 to 55 kWh every month—about ₹400 to ₹500 per month at upper slab rates.",
        },
      },
      {
        "@type": "Question",
        name: "What are fixed charges and electricity duty on a power bill?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Fixed charges recover grid maintenance and transformer capacity per kW of sanctioned load regardless of kWh consumed. Electricity duty (or state tax) is a statutory percentage—typically 4% to 16% depending on the state—applied on energy charges and sometimes fixed charges.",
        },
      },
      {
        "@type": "Question",
        name: "How do I convert Watts to Kilowatts (kW) and back?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Divide Watts by 1,000 to get Kilowatts (for example, 1,500 W ÷ 1,000 = 1.5 kW), and multiply Kilowatts by 1,000 to get Watts. You can toggle between W and kW directly inside each appliance row in this calculator.",
        },
      },
      {
        "@type": "Question",
        name: "Can I use this calculator to estimate solar panel sizing?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Once you compute your average monthly and annual kWh usage here, enter that monthly kWh figure directly into our Solar Panel Savings Calculator to determine the ideal rooftop kW capacity and payback timeline.",
        },
      },
      {
        "@type": "Question",
        name: "What is phantom or standby power draw?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Phantom load is electricity drawn by appliances that appear turned off via remote control—such as smart TVs, microwave clocks, gaming consoles, Wi-Fi routers, and laptop bricks left plugged in. Together they often add 15 to 40 kWh per month to a household bill.",
        },
      },
      {
        "@type": "Question",
        name: "How can I check an appliance's exact wattage if no sticker is visible?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Check the manufacturer's specification sheet online using the model number, inspect the nameplate near the power cord entry, or use a ₹800–₹1,200 plug-in wattmeter socket to measure real-time Watts and daily kWh directly.",
        },
      },
      {
        "@type": "Question",
        name: "Does running heavy appliances during off-peak hours lower my residential bill?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "If your utility uses a standard flat or slab residential tariff, the rate per kWh stays identical day and night. However, in regions with Time-of-Day (ToD) smart-meter tariffs, shifting laundry, EV charging, and dishwashers to solar midday or late-night hours lowers energy charges by 10% to 20%.",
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
          Pinpoint Every Rupee on Your Power Bill with the Appliance &amp; Slab Electricity Bill Calculator
        </h2>
        <p className="mb-4">
          When a monthly electricity bill jumps unexpectedly from ₹1,600 in February to ₹5,200 in May, most utility statements offer zero visibility into which appliances actually caused the surge. Your electricity distribution company (DISCOM) only prints a single aggregate meter reading in kilowatt-hours (kWh) multiplied across confusing progressive tariff tiers, plus fixed sanctioned-load charges, fuel and power purchase adjustment surcharges (FPPAS), meter rent, and state electricity duty. Without itemizing your home&apos;s load profile, cutting your bill feels like shooting in the dark.
        </p>
        <p className="mb-4">
          Our <strong>Electricity Bill Calculator</strong> solves that blind spot by modeling your entire home, apartment, or small-office energy footprint from the bottom up. Instead of guessing from total meter numbers, you assemble a dynamic appliance inventory using instant presets—split air conditioners, refrigerators, ceiling fans, LED bulbs, storage geysers, washing machines, induction cooktops, microwaves, desktop workstations, laptops, and water pumps—or add unlimited custom devices entered in either <strong>Watts (W)</strong> or <strong>Kilowatts (kW)</strong>.
        </p>
        <p className="mb-4">
          Whether you need to diagnose why summer cooling bills spike, split shared PG or roommate utilities with mathematical fairness, evaluate the running cost of adding an electric water heater, induction stove, or gaming PC, compare flat versus tiered society sub-meter tariffs, or size your annual kWh load before buying rooftop solar panels, this calculator computes <strong>daily, monthly, and annual kWh units</strong> alongside exact <strong>energy charges, fixed meter charges, taxes/duty, blended rate per unit, and per-appliance cost share</strong>.
        </p>
        <p className="mb-4">
          Every calculation runs privately inside your browser with live updates as you adjust hours, quantities, or slab brackets. You also receive a clear visual pie chart ranking appliances by energy share and a tier-by-tier tariff table showing exactly how many units land in each billing slab.
        </p>
        <p>
          Looking for a quick meter-reading subtraction tool instead? If you already have last month&apos;s and this month&apos;s kWh meter readings in hand, try our companion{" "}
          <Link href="/calculator/everyday/electricity" className="text-calc-green font-semibold underline">
            Meter Reading Electricity Bill Calculator
          </Link>{" "}
          for fast single-number billing checks.
        </p>
      </section>

      {/* STEP-BY-STEP USAGE GUIDE */}
      <section className="bg-gray-50 p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          How to Use the Electricity Bill Calculator Step by Step
        </h2>
        <p className="mb-4">
          To get projections that closely mirror your utility invoice, gather the rated wattages from appliance labels and copy your tariff slabs from a recent bill. Follow these six steps inside the interactive tool above:
        </p>
        <ol className="list-decimal pl-6 space-y-3 mb-6">
          <li>
            <strong>Select Presets or Add Custom Appliances:</strong> Start with the pre-loaded household items (Split AC, Refrigerator, Ceiling Fans, LED Bulbs, Geyser) or click <em>Add Appliance</em> to append additional devices. Choosing a preset from the dropdown automatically populates realistic wattage, quantity, daily hours, and monthly operating days, which you can customize freely. You can also delete unused rows using the trash icon.
          </li>
          <li>
            <strong>Enter Power Rating (W or kW):</strong> Input the running wattage printed on the device&apos;s rating label or user manual, and toggle the unit selector between <strong>W</strong> (Watts) and <strong>kW</strong> (Kilowatts). Remember to use realistic <em>average running wattage</em> for inverter ACs and refrigerators rather than peak startup surge numbers, and convert horse power (HP) motors roughly at 1 HP &approx; 746–850 Watts electrical input.
          </li>
          <li>
            <strong>Set Quantity, Hours/Day, and Days/Month:</strong> Multiply identical lights or fans efficiently using the Quantity field (for example, 8 LED bulbs at 9W each), enter daily runtime (fractional hours like <code>0.75</code> for 45 minutes or <code>0.5</code> for 30 minutes work seamlessly), and specify active days per month (such as 15 days for washing machines, 26 days for work-from-home monitors, or 30 days for continuous household loads).
          </li>
          <li>
            <strong>Choose Utility Tariff Mode:</strong> Select <em>Progressive Slab Rates</em> to model tiered DISCOM pricing—and edit any tier&apos;s unit span and per-kWh rate to match your state electricity board—or switch to <em>Flat Rate per kWh</em> if you live in a fixed-rate society sub-meter, commercial connection, or international flat-rate utility zone.
          </li>
          <li>
            <strong>Input Fixed Monthly Charge &amp; Tax/Duty (%):</strong> Enter your monthly fixed meter or sanctioned-load fee (₹) and state electricity duty percentage (%) shown on your latest utility bill. Together, these complete the gap between raw energy charges and your final payable invoice.
          </li>
        </ol>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          Understanding Your Audit Results &amp; Breakdown Tables
        </h3>
        <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base">
          <li>
            <strong>Estimated Monthly &amp; Annual Bill Banner:</strong> Displays total payable bill plus your blended effective rate per kWh across all slabs.
          </li>
          <li>
            <strong>Daily, Monthly &amp; Annual kWh Cards:</strong> Translates appliance hours into exact electricity units (1 kWh = 1 Unit) across daily, monthly, and 12-month horizons.
          </li>
          <li>
            <strong>Energy Share Pie Chart &amp; Per-Appliance Cost Table:</strong> Visually ranks every appliance by percentage share of kWh consumed and allocates your real monthly bill proportionately so you immediately spot the top 20% of appliances causing 80% of your cost.
          </li>
          <li>
            <strong>Tariff Tier Calculation Table:</strong> Shows precisely how many units were billed inside Tier 1, Tier 2, Tier 3, and top penalty slabs.
          </li>
        </ul>
      </section>

      {/* MATHEMATICAL FORMULAS & VARIABLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Electricity Consumption, kWh &amp; Progressive Slab Formulas Explained
        </h2>
        <p className="mb-4">
          Every utility company converts electrical power and operating time into billable energy using a straightforward physics-to-billing pipeline. Mastering these five equations lets you verify any meter bill by hand.
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          1. Appliance Energy Consumption Formula (Watts to kWh Units)
        </h3>
        <div className="bg-slate-900 text-slate-100 p-5 rounded-xl font-mono text-xs sm:text-sm space-y-2 mb-6 overflow-x-auto">
          <div>Power (kW) = Wattage (W) &divide; 1,000</div>
          <div>Daily Energy (kWh/day) = Power (kW) &times; Quantity &times; Hours per Day</div>
          <div>Monthly Units (kWh/month) = Daily Energy &times; Days per Month</div>
          <div>Total Monthly kWh = &Sigma; (Monthly Units of All Appliances)</div>
        </div>
        <p className="text-sm text-gray-600 mb-6">
          Notice the critical distinction between <strong>Power (W or kW)</strong> and <strong>Energy (kWh)</strong>: Power is an instantaneous rate, like a car&apos;s speedometer, whereas Energy (kWh) is total distance traveled over time. A 2,000W (2 kW) electric geyser used for 45 minutes (0.75 hours) daily burns <code>2 &times; 0.75 &times; 30 = 45 kWh/month</code>, whereas three 75W ceiling fans running 12 hours daily burn <code>0.075 &times; 3 &times; 12 &times; 30 = 81 kWh/month</code>—almost twice as much total energy despite one-ninth the instantaneous wattage!
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          2. Flat Rate vs. Progressive Slab Energy Charge Formula
        </h3>
        <p className="text-sm text-gray-600 mb-3">
          Under flat billing, Energy Charge equals <code>Total Monthly kWh &times; Flat Rate</code>. Under progressive utility slabs, units fill each tier sequentially up to tier capacity <em>L<sub>i</sub></em>:
        </p>
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm font-mono text-xs sm:text-sm text-calc-black space-y-2 mb-6 overflow-x-auto">
          <div>Energy Charge = &Sigma; [ Units in Tier<sub>i</sub> &times; Rate<sub>i</sub> ]</div>
          <div>Blended Energy Rate (₹/kWh) = Energy Charge &divide; Total Monthly kWh</div>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          3. Fixed Charge, Electricity Tax/Duty &amp; Final Bill Formula
        </h3>
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm font-mono text-xs sm:text-sm text-calc-black space-y-2 mb-4 overflow-x-auto">
          <div>Pre-Tax Subtotal = Energy Charge + Fixed Monthly Charge</div>
          <div>Tax / Duty Amount = Pre-Tax Subtotal &times; (Tax Percentage &divide; 100)</div>
          <div>Estimated Monthly Bill = Pre-Tax Subtotal + Tax / Duty Amount</div>
          <div>Appliance Est. Bill Share = (Appliance Monthly kWh &divide; Total Monthly kWh) &times; Estimated Monthly Bill</div>
        </div>
        <h3 className="font-bold text-lg text-calc-black mb-2 mt-6">
          4. Understanding Duty Cycles, Inverter Modulation &amp; Power Factor
        </h3>
        <p className="text-sm text-gray-600 mb-3">
          When translating nameplate labels into daily kWh, keep three real-world electrical behaviors in mind:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sm text-gray-600 mb-4">
          <li>
            <strong>Compressor Duty Cycle (Refrigerators &amp; Freezers):</strong> A frost-free refrigerator stays plugged into the wall 24 hours a day, yet its compressor cycles on and off via thermostat sensing. Entering full nameplate wattage (e.g., 180W) multiplied by 10 to 14 active compressor hours matches real-world monthly kWh far better than multiplying by 24 hours.
          </li>
          <li>
            <strong>Variable-Speed Inverter Modulation (Split ACs &amp; Inverter Washers):</strong> Conventional fixed-speed ACs run at 100% power whenever the compressor engages. Inverter ACs ramp down to 35%–60% capacity once the room cools. Using average running wattage (e.g., 1.1–1.25 kW for a 1.5-ton 5-star unit) prevents over-predicting overnight bills.
          </li>
          <li>
            <strong>Active Watts (W) vs. Apparent Volt-Amps (VA):</strong> Home electric meters bill active real power in kWh (Watts &times; hours &divide; 1,000), while backup inverters and UPS devices display VA ratings. If an appliance lists only Volts and Amps, remember that <code>Watts = Volts &times; Amps &times; Power Factor</code> (usually 0.80–0.98 for modern electronics). Explore voltage-current-power math directly in our <Link href="/calculator/engineering/ohms-law-power" className="text-calc-green font-semibold underline">Ohm&apos;s Law &amp; Power Calculator</Link> or convert units via the <Link href="/calculator/conversion/power" className="text-calc-green font-semibold underline">Power Converter</Link>.
          </li>
        </ul>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          5. Estimating Marginal Cost of Adding a New Appliance
        </h3>
        <div className="bg-white p-4 rounded-lg border border-gray-200 font-mono text-xs sm:text-sm text-calc-black mb-3 overflow-x-auto">
          Marginal Monthly Cost = Added Appliance kWh &times; Top Slab Rate &times; (1 + Tax Rate %)
        </div>
        <p className="text-sm text-gray-600">
          Suppose your home already consumes 380 kWh/month and you buy a 1,800W induction cooktop running 1 hour daily (+54 kWh). Because 20 units land in Tier 3 (₹8.00) and 34 units spill into Tier 4 (₹9.50), plus 5% duty, that single cooktop adds ₹507.15/month rather than the ₹243 you might expect using a Tier-1 rate.
        </p>
      </section>

      {/* 4 DETAILED WORKED EXAMPLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          4 Worked Electricity Bill Examples (Beginner to Edge Case)
        </h2>
        <p className="mb-6">
          Below are four complete household and remote-work billing scenarios verified directly through our calculation engine so you can trace every kilowatt-hour and rupee.
        </p>

        <div className="space-y-6">
          {/* Example 1 */}
          <div className="border-l-4 border-emerald-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 1 (Beginner): Budget 1-BHK Apartment on Flat Society Sub-Meter Rate
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Setup:</strong> 2 ceiling fans (75W, 10h/day), 5 LED bulbs (9W, 6h/day), 1 refrigerator (150W avg, 12h/day), and TV + Wi-Fi (100W, 4h/day) for 30 days/month. Flat rate ₹6.00/kWh, fixed charge ₹100, electricity duty 5%.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Monthly / Daily Usage:</strong> 119.1 kWh/mo (3.97 kWh/day)</div>
              <div><strong>Annual Usage:</strong> 1,429.2 kWh/year</div>
              <div><strong>Energy Charge (119.1 &times; ₹6):</strong> ₹714.60</div>
              <div><strong>Fixed + 5% Tax:</strong> ₹100.00 + ₹40.73 = ₹140.73</div>
              <div className="text-calc-green font-bold"><strong>Monthly / Annual Bill:</strong> ₹855.33 / ₹10,263.96</div>
              <div><strong>Top Driver:</strong> Refrigerator (54 kWh, 45.3% share, ₹387.81)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Takeaway:</strong> In a non-AC 1-BHK, the refrigerator (₹387.81) and two ceiling fans (₹323.17) together account for 83.1% of the entire bill, whereas five LED bulbs cost just ₹58.17 per month.
            </p>
          </div>

          {/* Example 2 */}
          <div className="border-l-4 border-blue-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 2 (Intermediate): Standard 3-BHK Household in Summer under Progressive Slabs
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Setup:</strong> 1 Split AC 1.5 Ton (1.2 kW avg, 7h/day), 1 Fridge (180W, 12h/day), 3 Ceiling Fans (75W, 12h/day), 8 LED Bulbs (9W, 6h/day), and 1 Geyser (2 kW, 0.75h/day). Progressive slabs (0–100 @ ₹4.50, 101–200 @ ₹6.50, 201–400 @ ₹8.00, 400+ @ ₹9.50), fixed charge ₹150, tax 5%.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Monthly / Daily Usage:</strong> 455.8 kWh/mo (15.19 kWh/day)</div>
              <div><strong>Blended Energy Rate:</strong> ₹7.09/kWh</div>
              <div><strong>Slab Energy Charge:</strong> ₹3,229.72 (55.76 units hit top ₹9.50 tier)</div>
              <div><strong>Fixed + 5% Tax:</strong> ₹150.00 + ₹168.99 = ₹318.99</div>
              <div className="text-calc-green font-bold"><strong>Monthly / Annual Bill:</strong> ₹3,548.71 / ₹42,584.47</div>
              <div><strong>Top Driver:</strong> Split AC (252 kWh, 55.3% share, ₹1,962.16)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Takeaway:</strong> That single split AC pushes total usage past 400 kWh, making every extra hour of cooling cost ₹9.50 + tax instead of ₹4.50. Trimming AC runtime from 7 hours to 5 hours saves 72 kWh/month—almost ₹680/month immediately!
            </p>
            <div className="mt-4 overflow-x-auto rounded-lg border border-gray-200">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="bg-gray-100 text-calc-black">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Appliance (Example 2)</th>
                    <th className="px-3 py-2 font-semibold text-right">Monthly kWh</th>
                    <th className="px-3 py-2 font-semibold text-right">% Share</th>
                    <th className="px-3 py-2 font-semibold text-right">Allocated Monthly Bill</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-3 py-2 font-medium">Split AC (1.5T, 1.2 kW avg &times; 7h)</td>
                    <td className="px-3 py-2 text-right">252.0 kWh</td>
                    <td className="px-3 py-2 text-right">55.3%</td>
                    <td className="px-3 py-2 text-right font-semibold text-calc-green">₹1,962.16</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-3 py-2 font-medium">Ceiling Fans (3 &times; 75W &times; 12h)</td>
                    <td className="px-3 py-2 text-right">81.0 kWh</td>
                    <td className="px-3 py-2 text-right">17.8%</td>
                    <td className="px-3 py-2 text-right font-semibold">₹630.69</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium">Refrigerator (180W &times; 12h duty)</td>
                    <td className="px-3 py-2 text-right">64.8 kWh</td>
                    <td className="px-3 py-2 text-right">14.2%</td>
                    <td className="px-3 py-2 text-right font-semibold">₹504.56</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-3 py-2 font-medium">Water Heater / Geyser (2 kW &times; 0.75h)</td>
                    <td className="px-3 py-2 text-right">45.0 kWh</td>
                    <td className="px-3 py-2 text-right">9.9%</td>
                    <td className="px-3 py-2 text-right font-semibold">₹350.39</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium">LED Bulbs (8 &times; 9W &times; 6h)</td>
                    <td className="px-3 py-2 text-right">13.0 kWh</td>
                    <td className="px-3 py-2 text-right">2.8%</td>
                    <td className="px-3 py-2 text-right font-semibold">₹100.91</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Example 3 */}
          <div className="border-l-4 border-purple-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 3 (Advanced): Dual-AC Work-From-Home Household with Gaming PC &amp; Induction Cooking
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Setup:</strong> Bedroom AC (1.4 kW, 8h, 30d), Home-Office AC (1.1 kW, 6h, 26d), Workstation/Gaming PC (450W, 9h, 26d), Induction Cooktop (1.8 kW, 1.5h, 30d), and Base Fridge+Fans+Lights (450W combined avg, 12h, 30d). Default progressive slabs, fixed charge ₹250, state duty 8%.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Monthly / Daily Usage:</strong> 855.9 kWh/mo (28.53 kWh/day)</div>
              <div><strong>Annual Usage:</strong> 10,270.8 kWh/year</div>
              <div><strong>Energy Charge (Blended ₹8.21/kWh):</strong> ₹7,031.05</div>
              <div><strong>Fixed + 8% Tax:</strong> ₹250.00 + ₹582.48 = ₹832.48</div>
              <div className="text-calc-green font-bold"><strong>Monthly / Annual Bill:</strong> ₹7,863.53 / ₹94,362.41</div>
              <div><strong>ACs + PC Share:</strong> 71.6% of total monthly bill (₹5,630.99)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Takeaway:</strong> At 856 kWh/month (₹94,362/year), this household is an ideal candidate for a 7 kW to 8 kW rooftop solar system—evaluate exact solar payback inside our <Link href="/calculator/construction/solar-panel-savings" className="text-calc-green font-semibold underline">Solar Panel Savings Calculator</Link>.
            </p>
            <div className="mt-4 overflow-x-auto rounded-lg border border-gray-200">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="bg-gray-100 text-calc-black">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Appliance (Example 3)</th>
                    <th className="px-3 py-2 font-semibold text-right">Monthly kWh</th>
                    <th className="px-3 py-2 font-semibold text-right">% Share</th>
                    <th className="px-3 py-2 font-semibold text-right">Allocated Monthly Bill</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-3 py-2 font-medium">Bedroom AC (1.4 kW &times; 8h &times; 30d)</td>
                    <td className="px-3 py-2 text-right">336.0 kWh</td>
                    <td className="px-3 py-2 text-right">39.3%</td>
                    <td className="px-3 py-2 text-right font-semibold text-calc-green">₹3,086.98</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-3 py-2 font-medium">Home-Office AC (1.1 kW &times; 6h &times; 26d)</td>
                    <td className="px-3 py-2 text-right">171.6 kWh</td>
                    <td className="px-3 py-2 text-right">20.0%</td>
                    <td className="px-3 py-2 text-right font-semibold">₹1,576.57</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium">Fridge + Fans + Lights (450W &times; 12h)</td>
                    <td className="px-3 py-2 text-right">162.0 kWh</td>
                    <td className="px-3 py-2 text-right">18.9%</td>
                    <td className="px-3 py-2 text-right font-semibold">₹1,488.37</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-3 py-2 font-medium">Workstation / Gaming PC (450W &times; 9h &times; 26d)</td>
                    <td className="px-3 py-2 text-right">105.3 kWh</td>
                    <td className="px-3 py-2 text-right">12.3%</td>
                    <td className="px-3 py-2 text-right font-semibold">₹967.44</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium">Induction Cooktop (1.8 kW &times; 1.5h &times; 30d)</td>
                    <td className="px-3 py-2 text-right">81.0 kWh</td>
                    <td className="px-3 py-2 text-right">9.5%</td>
                    <td className="px-3 py-2 text-right font-semibold">₹744.18</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Example 4 */}
          <div className="border-l-4 border-amber-500 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 4 (Edge Case): Locked Apartment with Only Standby Router &amp; Fixed Meter Fee
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Setup:</strong> Family travels for a month leaving only one 12W Wi-Fi/ONT router plugged in 24/7 (30 days). Default Tier 1 rate ₹4.50/kWh, fixed meter charge ₹150, electricity duty 5%.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>Monthly Consumption:</strong> 8.64 kWh (0.29 kWh/day)</div>
              <div><strong>Energy Charge (8.64 &times; ₹4.50):</strong> ₹38.88</div>
              <div><strong>Fixed Meter Charge:</strong> ₹150.00 (75.6% of total bill!)</div>
              <div><strong>5% Tax on Subtotal:</strong> ₹9.44</div>
              <div className="text-calc-green font-bold"><strong>Total Minimum Bill:</strong> ₹198.32/mo</div>
              <div><strong>Annual Standby Cost:</strong> ₹2,379.89/year</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Takeaway:</strong> Even near-zero usage never results in a ₹0 bill because sanctioned-load fixed charges apply every billing cycle regardless of meter movement.
            </p>
          </div>
        </div>
      </section>

      {/* BENCHMARK TABLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Appliance Wattage Reference &amp; Monthly Cost Benchmark Table
        </h2>
        <p className="mb-4">
          Do not know your appliance&apos;s exact nameplate rating? Use these industry-typical power draw ranges and monthly unit estimates (modeled at an illustrative ₹7.50/kWh blended tariff) when building your inventory:
        </p>

        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-calc-green text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Household Appliance</th>
                <th className="px-4 py-3 font-semibold">Typical Running Power</th>
                <th className="px-4 py-3 font-semibold">Sample Daily Usage</th>
                <th className="px-4 py-3 font-semibold text-right">Monthly kWh</th>
                <th className="px-4 py-3 font-semibold text-right">Est. Monthly Cost (@ ₹7.50)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">Split AC (1.5 Ton 5-Star Inverter)</td>
                <td className="px-4 py-3">950 – 1,350 W avg</td>
                <td className="px-4 py-3">8 hrs/day</td>
                <td className="px-4 py-3 text-right">264.0 kWh</td>
                <td className="px-4 py-3 text-right font-semibold">₹1,980</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Window AC (1.5 Ton Non-Inverter)</td>
                <td className="px-4 py-3">1,500 – 1,850 W</td>
                <td className="px-4 py-3">8 hrs/day</td>
                <td className="px-4 py-3 text-right">396.0 kWh</td>
                <td className="px-4 py-3 text-right font-semibold text-red-700">₹2,970</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Electric Geyser (Storage 25L)</td>
                <td className="px-4 py-3">2,000 W</td>
                <td className="px-4 py-3">45 min/day</td>
                <td className="px-4 py-3 text-right">45.0 kWh</td>
                <td className="px-4 py-3 text-right font-semibold">₹338</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Double-Door Frost-Free Fridge</td>
                <td className="px-4 py-3">160 – 220 W (12h duty)</td>
                <td className="px-4 py-3">12 hrs compressor/day</td>
                <td className="px-4 py-3 text-right">64.8 kWh</td>
                <td className="px-4 py-3 text-right font-semibold">₹486</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Induction Cooktop</td>
                <td className="px-4 py-3">1,600 – 2,000 W</td>
                <td className="px-4 py-3">1 hr/day</td>
                <td className="px-4 py-3 text-right">54.0 kWh</td>
                <td className="px-4 py-3 text-right font-semibold">₹405</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Standard Induction Ceiling Fan</td>
                <td className="px-4 py-3">70 – 80 W</td>
                <td className="px-4 py-3">12 hrs/day</td>
                <td className="px-4 py-3 text-right">27.0 kWh</td>
                <td className="px-4 py-3 text-right font-semibold">₹203</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">BLDC Energy-Saving Ceiling Fan</td>
                <td className="px-4 py-3">28 – 35 W</td>
                <td className="px-4 py-3">12 hrs/day</td>
                <td className="px-4 py-3 text-right">11.5 kWh</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">₹86</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Gaming PC / Workstation</td>
                <td className="px-4 py-3">350 – 550 W avg</td>
                <td className="px-4 py-3">6 hrs/day</td>
                <td className="px-4 py-3 text-right">81.0 kWh</td>
                <td className="px-4 py-3 text-right font-semibold">₹608</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Front-Load Washing Machine (No Heater)</td>
                <td className="px-4 py-3">400 – 550 W</td>
                <td className="px-4 py-3">1 hr (15 days/mo)</td>
                <td className="px-4 py-3 text-right">7.5 kWh</td>
                <td className="px-4 py-3 text-right font-semibold">₹56</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">LED Bulb (9W)</td>
                <td className="px-4 py-3">9 W</td>
                <td className="px-4 py-3">6 hrs/day</td>
                <td className="px-4 py-3 text-right">1.6 kWh</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">₹12</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3 mt-8">
          Utility Tariff Structures Compared: Domestic Slabs vs. Flat Society &amp; Commercial Rates
        </h3>
        <p className="mb-4 text-sm text-gray-600">
          Different connection categories bill the exact same kilowatt-hour consumption very differently. Knowing which billing structure applies to your meter ensures accurate inputs:
        </p>
        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-calc-green text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Connection Type</th>
                <th className="px-4 py-3 font-semibold">Pricing Pattern</th>
                <th className="px-4 py-3 font-semibold">Typical Per-kWh Range</th>
                <th className="px-4 py-3 font-semibold">Fixed Charge &amp; Tax Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">Direct State DISCOM (Residential)</td>
                <td className="px-4 py-3">Progressive 3–5 Tier Slabs</td>
                <td className="px-4 py-3">₹3.00 – ₹10.50 / kWh</td>
                <td className="px-4 py-3">Sanctioned kW fixed fee + 5%–16% electricity duty</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Gated Society Dual-Meter / Prepaid</td>
                <td className="px-4 py-3">Flat Grid Rate + DG Backup Rate</td>
                <td className="px-4 py-3">₹6.50 – ₹8.50 (Grid) / ₹18–₹26 (DG)</td>
                <td className="px-4 py-3">Use Flat Rate mode for grid; run DG separately</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Commercial Shop / Small Office</td>
                <td className="px-4 py-3">Flat or High-Base 2-Tier Slab</td>
                <td className="px-4 py-3">₹8.50 – ₹13.00 / kWh</td>
                <td className="px-4 py-3">Higher demand charge per kVA + commercial duty</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Dedicated EV Home Charging Meter</td>
                <td className="px-4 py-3">Subsidized Flat Tariff</td>
                <td className="px-4 py-3">₹4.50 – ₹6.00 / kWh</td>
                <td className="px-4 py-3">Special EV tariff in Delhi, Maharashtra &amp; select states</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3 mt-8">
          Appliance Upgrade Payback Benchmark (Old Standard vs. High-Efficiency Models)
        </h3>
        <p className="mb-4 text-sm text-gray-600">
          Evaluating whether to replace an aging appliance or keep running it? Below is a practical ROI comparison modeled at a ₹8.00/kWh marginal tariff:
        </p>
        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-calc-green text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Efficiency Upgrade</th>
                <th className="px-4 py-3 font-semibold">Power Drop</th>
                <th className="px-4 py-3 font-semibold text-right">Monthly kWh Saved</th>
                <th className="px-4 py-3 font-semibold text-right">Annual Savings (@ ₹8)</th>
                <th className="px-4 py-3 font-semibold text-right">Typical Payback</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">3x Induction Fans &rarr; BLDC Fans (12h/d)</td>
                <td className="px-4 py-3">225W &rarr; 90W total</td>
                <td className="px-4 py-3 text-right">48.6 kWh</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">₹4,666 / yr</td>
                <td className="px-4 py-3 text-right">~1.8 – 2.2 yrs</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">10x CFL/Tube (40W) &rarr; LED (18W) (6h/d)</td>
                <td className="px-4 py-3">400W &rarr; 180W total</td>
                <td className="px-4 py-3 text-right">39.6 kWh</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">₹3,802 / yr</td>
                <td className="px-4 py-3 text-right">~6 – 9 months</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Old Non-Inverter AC &rarr; 5-Star Inverter (7h/d, 7m)</td>
                <td className="px-4 py-3">1,750W &rarr; 1,100W avg</td>
                <td className="px-4 py-3 text-right">136.5 kWh (summer)</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">₹7,644 / yr</td>
                <td className="px-4 py-3 text-right">~4.5 – 5.5 yrs</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">15-Yr Leaky Fridge &rarr; 4-Star Inverter Fridge</td>
                <td className="px-4 py-3">320W (16h) &rarr; 140W (11h)</td>
                <td className="px-4 py-3 text-right">107.4 kWh</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">₹10,310 / yr</td>
                <td className="px-4 py-3 text-right">~2.5 – 3.0 yrs</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3 mt-8">
          BEE Star Rating Comparison (ISEER Cooling Efficiency Impact)
        </h3>
        <p className="mb-4 text-sm text-gray-600">
          For air conditioners and refrigerators, India&apos;s Bureau of Energy Efficiency (BEE) assigns star ratings based on seasonal energy efficiency ratios (ISEER). Running a 1.5-ton AC for 8 hours/day over a 6-month (180-day) cooling season highlights how dramatically star ratings change electricity bills:
        </p>
        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">1.5-Ton AC Star Rating</th>
                <th className="px-4 py-3 font-semibold">Typical ISEER Range</th>
                <th className="px-4 py-3 font-semibold text-right">Season Consumption (180d &times; 8h)</th>
                <th className="px-4 py-3 font-semibold text-right">Season Cost (@ ₹8.50/kWh)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">2-Star / Old Fixed-Speed</td>
                <td className="px-4 py-3">3.30 – 3.49</td>
                <td className="px-4 py-3 text-right">~2,250 kWh</td>
                <td className="px-4 py-3 text-right font-semibold text-red-700">₹19,125</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">3-Star Inverter Split AC</td>
                <td className="px-4 py-3">3.80 – 4.39</td>
                <td className="px-4 py-3 text-right">~1,840 kWh</td>
                <td className="px-4 py-3 text-right font-semibold">₹15,640</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">5-Star Inverter Split AC</td>
                <td className="px-4 py-3">5.00+</td>
                <td className="px-4 py-3 text-right">~1,480 kWh</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">₹12,580</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3">
          How Progressive Slabs Magnify High-Consumption Appliances
        </h3>
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Monthly Usage Band</th>
                <th className="px-4 py-3 font-semibold text-right">Energy Charge (Sample Slabs)</th>
                <th className="px-4 py-3 font-semibold text-right">Bill incl. ₹150 Fixed + 5% Tax</th>
                <th className="px-4 py-3 font-semibold text-right">Effective ₹ / kWh</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">100 kWh (Minimal)</td>
                <td className="px-4 py-3 text-right">₹450.00</td>
                <td className="px-4 py-3 text-right">₹630.00</td>
                <td className="px-4 py-3 text-right">₹6.30</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">250 kWh (Moderate)</td>
                <td className="px-4 py-3 text-right">₹1,500.00</td>
                <td className="px-4 py-3 text-right">₹1,732.50</td>
                <td className="px-4 py-3 text-right">₹6.93</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">500 kWh (Summer AC)</td>
                <td className="px-4 py-3 text-right">₹3,650.00</td>
                <td className="px-4 py-3 text-right">₹3,990.00</td>
                <td className="px-4 py-3 text-right">₹7.98</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">800 kWh (Dual AC / EV)</td>
                <td className="px-4 py-3 text-right">₹6,500.00</td>
                <td className="px-4 py-3 text-right">₹6,982.50</td>
                <td className="px-4 py-3 text-right font-semibold text-red-700">₹8.73</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* KEY FACTORS & COMMON MISTAKES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Key Factors Affecting Your Power Bill &amp; Common Estimation Mistakes
        </h2>
        <p className="mb-4">
          Why do homeowners&apos; manual estimates frequently miss actual utility bills by 20% to 40%? Understanding these physical and tariff dynamics prevents billing surprises:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">1. Ambient Temperature &amp; Compressor Duty Cycle</h3>
            <p className="text-sm text-gray-600">
              During 44°C heatwaves, both air conditioners and refrigerators work far harder to reject heat. An inverter AC that sips 850W in March can pull 1,450W continuously in May—raising kWh consumption by 50% even with identical hours on the remote timer.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">2. Sanctioned Load &amp; Bi-Monthly Billing Cycles</h3>
            <p className="text-sm text-gray-600">
              Several state DISCOMs issue bi-monthly (60-day) bills while scaling slab thresholds by two. If you compare a 60-day bill against a 30-day calculator estimate without doubling slab caps or dividing total units by two, figures will look mismatched.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">3. Heating Element Hidden Spikes</h3>
            <p className="text-sm text-gray-600">
              Any appliance that creates heat—geysers, room heaters, hair dryers, electric kettles, washing machine hot-wash cycles, and dishwashers—consumes 1,500W to 2,500W instantaneously. Using a 2 kW space heater 6 hours daily in winter adds 360 kWh/month by itself.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">4. Inverter &amp; UPS Charging Losses</h3>
            <p className="text-sm text-gray-600">
              Homes with frequent power cuts lose 15%–25% of energy in battery round-trip charging efficiency and continuous float charging. Adding a 30W–50W continuous load accounts for inverter self-consumption.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 1: Multiplying Total kWh by the Cheapest Tier-1 Rate</h3>
            <p className="text-sm">
              Assuming your 500 kWh summer bill costs ₹4.50/unit understates your energy charge by nearly ₹1,400. Progressive slabs ensure heavy consumption gets billed at the highest brackets.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 2: Entering Refrigerator Hours as 24 Hours at Full Peak Wattage</h3>
            <p className="text-sm">
              A fridge stays plugged in 24 hours, yet its compressor cycles off once the cabinet reaches setpoint—meaning effective runtime at nameplate wattage is typically 10 to 13 hours/day, not 24.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 3: Ignoring Fixed Charges, FAC/FPPAS &amp; Electricity Duty</h3>
            <p className="text-sm">
              Many bills add ₹100–₹400 in fixed sanctioned-load fees plus fuel adjustment surcharges (FPPAS) and 5%–16% electricity duty. Always include fixed charges and tax % to match your final payable invoice.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 4: Confusing VA (Volt-Amps) with Watts (W)</h3>
            <p className="text-sm">
              Power strips, UPS backups, and motor labels sometimes list VA instead of Watts. Convert using power factor (Watts &approx; VA &times; PF, typically 0.8 for electronics) or inspect circuit power directly with our <Link href="/calculator/engineering/ohms-law-power" className="text-calc-green font-semibold underline">Ohm&apos;s Law &amp; Power Calculator</Link>.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 5: Overlooking Seasonal Compressor &amp; Heating Duty Swings</h3>
            <p className="text-sm">
              Copying a winter bill&apos;s refrigerator or geyser runtime blindly into summer months causes huge budgeting errors. In May heatwaves, AC compressors run at nearly double their March average power draw, while geysers drop from 60 minutes daily in January to zero in May. Build two separate presets—Summer Profile and Winter Profile—to forecast your true 12-month expenditure accurately.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 6: Ignoring Line Losses &amp; Long Heavy-Gauge Cable Drops</h3>
            <p className="text-sm">
              In independent houses, farmhouses, or workshops with long cable runs feeding submersible pumps or air conditioners, undersized copper/aluminum wiring drops terminal voltage and dissipates energy as wasted wire heat. Check resistive power losses with our <Link href="/calculator/engineering/electrical-power-loss" className="text-calc-green font-semibold underline">Electrical Power Loss Calculator</Link> if cables run warm under load.
            </p>
          </div>
        </div>
      </section>

      {/* OPTIMIZATION TIPS */}
      <section className="bg-emerald-50/60 p-6 rounded-xl border border-emerald-200">
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Practical Tips to Cut Your Monthly Electricity Bill by 20% to 35%
        </h2>
        <p className="mb-4 text-sm text-gray-700">
          Reducing your monthly consumption does not require living in discomfort. Because progressive slabs punish your highest units most severely, modest efficiency upgrades yield disproportionately large rupee savings:
        </p>
        <ul className="list-disc pl-6 space-y-3 mb-6">
          <li>
            <strong>Keep ACs at 24°C–25°C Paired with a Ceiling Fan:</strong> Every 1°C rise in AC thermostat setting trims compressor consumption by roughly 5%–6%, while a low-wattage fan circulates cooled air evenly across the room so 25°C feels as crisp as 22°C.
          </li>
          <li>
            <strong>Upgrade Legacy Ceiling Fans to BLDC Motors:</strong> Replacing three 75W fans running 12 hours daily with 30W BLDC units cuts 48.6 kWh every month—paying back the fan upgrade cost in under 14 months at upper slab tariffs.
          </li>
          <li>
            <strong>Eliminate Standby Vampire Loads with Smart Power Strips:</strong> Putting TVs, soundbars, consoles, and desktop monitors on one switched strip eliminates 20–35 kWh of silent 24/7 trickle draw.
          </li>
          <li>
            <strong>Clean AC Filters &amp; Descale Geysers Every Season:</strong> Dust-clogged AC coils force longer compressor cycles (+10%–15% kWh), while calcified geyser heating elements slow water heating significantly.
          </li>
          <li>
            <strong>Offset Top-Slab Usage with Rooftop Solar:</strong> If your monthly usage consistently tops 350+ kWh, eliminating your highest ₹8–₹10/kWh slabs with solar delivers rapid 3-to-4-year paybacks—model exact savings in our <Link href="/calculator/construction/solar-panel-savings" className="text-calc-green font-semibold underline">Solar Panel Savings Calculator</Link>.
          </li>
          <li>
            <strong>Track Monthly Utility Costs Inside Your Household Budget:</strong> Feed your estimated annual power outlay into our <Link href="/calculator/everyday/expense" className="text-calc-green font-semibold underline">Monthly Expense Calculator</Link> so seasonal summer spikes never derail monthly savings goals.
          </li>
          <li>
            <strong>Watch for Time-of-Day (ToD) &amp; Smart Meter Transitions:</strong> Several Indian state electricity commissions are rolling out Time-of-Day tariffs for residential consumers above 10 kW or EV connections. Shifting high-wattage laundry, dishwashing, and battery charging into daytime solar hours (9 AM to 4 PM) instead of evening peak hours (6 PM to 10 PM) reduces per-unit billing without lowering comfort—and pairs naturally with rooftop solar net-metering credits.
          </li>
        </ul>

        <h3 className="font-bold text-lg text-calc-black mb-3">
          Room-by-Room Power Savings Action Plan
        </h3>
        <p className="text-sm text-gray-700 mb-3">
          Apply targeted efficiency habits across every zone of your home to keep total consumption below expensive upper utility slabs year-round:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white p-4 rounded-lg border border-emerald-200">
            <h4 className="font-bold text-calc-black mb-1">Bedrooms &amp; Living Room</h4>
            <p className="text-gray-600">
              Use AC sleep-mode timers so compressors shut off 90 minutes before waking up while room thermal mass stays cool; seal door bottom gaps with ₹250 weather-stripping tape to stop cold air escaping into hallways, and pair 25°C cooling with low-wattage BLDC fans.
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-emerald-200">
            <h4 className="font-bold text-calc-black mb-1">Kitchen &amp; Utility Area</h4>
            <p className="text-gray-600">
              Keep 2–3 inches of ventilation clearance behind your refrigerator coils, defrost manual-defrost freezers before ice builds past 6 mm, avoid placing hot food inside the fridge, and run washing machines on full-load cold-water cycles unless sanitizing linens.
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-emerald-200">
            <h4 className="font-bold text-calc-black mb-1">Bathrooms &amp; Hot Water</h4>
            <p className="text-gray-600">
              Switch storage geysers on 20–30 minutes before bathing and off immediately afterward instead of leaving thermostats cycling 24/7. Lowering geyser thermostat setpoints from 70°C to 55°C cuts standby heat loss significantly, or consider a solar water heater for large families.
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-emerald-200">
            <h4 className="font-bold text-calc-black mb-1">Home Office &amp; Entertainment</h4>
            <p className="text-gray-600">
              Configure desktop PCs to enter deep sleep after 15 minutes of inactivity rather than running full-wattage GPU idle loops overnight, switch monitors off during lunch breaks, and use energy-sipping laptops instead of towers for routine document or browser tasks.
            </p>
          </div>
        </div>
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
