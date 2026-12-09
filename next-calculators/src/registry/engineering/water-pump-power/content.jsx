import React from "react";
import Link from "next/link";

export default function WaterPumpPowerContent() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the formula for water pump hydraulic power and shaft power?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Hydraulic (water) power in Watts equals fluid density (ρ in kg/m³) times gravitational acceleration (g = 9.80665 m/s²) times volumetric flow rate (Q in m³/s) times Total Dynamic Head (H in meters): P_h = ρ × g × Q × H. Dividing hydraulic power by pump efficiency (η) gives Shaft Brake Power (P_s = P_h ÷ η), and dividing shaft power by motor efficiency (η_m) gives Electrical Input Power.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between hydraulic power, brake horsepower (BHP), and electrical input power?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Hydraulic power is the pure mechanical energy imparted to the water column. Shaft or Brake Horsepower (BHP) is the greater mechanical power the motor must deliver at the pump shaft after accounting for impeller and casing hydraulic losses. Electrical input power is the higher wattage drawn from your AC supply after accounting for electric motor winding, core, and bearing losses.",
        },
      },
      {
        "@type": "Answer",
        name: "How do I calculate Total Dynamic Head (TDH) for a water pump?",
        "@type": "Question",
      },
      {
        "@type": "Question",
        name: "Why should I include a 10% to 20% safety margin when choosing a commercial motor HP?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Centrifugal pumps frequently drift off their Best Efficiency Point when tank levels drop, pipe scaling increases friction, or fluid viscosity rises slightly. Adding a 15% safety margin and stepping up to the next standard NEMA/IEC frame prevents thermal motor overload and premature winding burnout.",
        },
      },
      {
        "@type": "Question",
        name: "How do I convert LPM, m³/h, L/s, and US GPM flow units?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "1 m³/h equals 16.667 LPM (Liters per minute), 0.2778 L/s (Liters per second), and 4.403 US GPM. Conversely, 1 L/s equals 60 LPM or 3.6 m³/h. Our calculator handles all four unit systems automatically.",
        },
      },
      {
        "@type": "Question",
        name: "How does fluid density (specific gravity) change pump power?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "While pump head in meters stays independent of fluid density for a given impeller speed, shaft power scales directly in linear proportion to fluid density (ρ). Pumping 1,200 kg/m³ brine or industrial slurry demands 20% more shaft power and motor HP than pumping 1,000 kg/m³ fresh water at the exact same flow and head.",
        },
      },
      {
        "@type": "Question",
        name: "What pump and motor efficiencies are realistic for residential vs. industrial pumps?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Small 0.5–1 HP domestic monoblock pumps typically operate at 45%–60% hydraulic efficiency and 75%–82% motor efficiency. Mid-size commercial end-suction and multistage booster pumps reach 65%–78% pump efficiency and 86%–92% IE2/IE3 motor efficiency, while large engineered centrifugal pumps hit 80%–88% hydraulic efficiency.",
        },
      },
      {
        "@type": "Question",
        name: "What size water pump HP do I need to fill a 2,000-liter rooftop tank?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "To fill 2,000 liters in roughly 30 minutes (about 65–70 LPM) up a 3-story building plus pipe bends (18–22 meters total dynamic head), hydraulic power is roughly 200–250 W. With typical 55% domestic pump efficiency and 15% margin, a standard 0.5 HP or 1 HP single-phase residential pump handles the duty cleanly.",
        },
      },
      {
        "@type": "Question",
        name: "How many Watts does a 1 HP water pump consume from the electricity meter?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "One mechanical horsepower equals 745.7 Watts of shaft output. Assuming an 82%–85% motor efficiency under full rated load, a 1 HP pump motor draws roughly 880 to 920 Watts (0.88–0.92 kW) of electrical power, or roughly 0.9 units (kWh) per hour of operation.",
        },
      },
      {
        "@type": "Question",
        name: "Does pipe diameter affect required pump horsepower?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, dramatically. According to the Darcy-Weisbach equation, pipe friction head loss scales inversely with roughly the fifth power of internal pipe diameter. Upsizing a long delivery pipe from 25 mm (1 inch) to 40 mm (1.5 inches) often slashes friction head by 75%+, letting you install a smaller HP motor and cut daily electricity costs.",
        },
      },
      {
        "@type": "Question",
        name: "What happens if a centrifugal pump runs against a closed discharge valve?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Operating against a dead-headed closed valve traps water inside the volute casing. Electrical energy converts rapidly into heat, boiling trapped water within minutes, warping mechanical shaft seals, and potentially damaging impellers unless a minimum bypass line or pressure switch shuts off the motor.",
        },
      },
      {
        "@type": "Question",
        name: "How do I convert pressure (bar or PSI) into pump head (meters or feet)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For fresh water (ρ = 1,000 kg/m³), 1 bar equals approximately 10.2 meters (33.45 feet) of head, and 1 PSI equals 0.703 meters (2.31 feet). Generally, Head (m) = Pressure (Pa) ÷ (ρ × 9.80665).",
        },
      },
      {
        "@type": "Question",
        name: "What is pump cavitation and how does NPSH prevent it?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Cavitation occurs when local pressure at the impeller eye drops below the liquid's vapor pressure, forming vapor bubbles that implode violently against metal blades—causing pitting, vibration, and flow collapse. Keeping suction pipes short, wide, and below required Net Positive Suction Head (NPSHr) prevents cavitation.",
        },
      },
      {
        "@type": "Question",
        name: "Why is my submersible pump drawing more amps than its nameplate rating?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Low supply voltage increases motor current draw, while operating far to the right of the pump's Best Efficiency Point (under lower head than specified) overloads centrifugal impellers. Check both terminal voltage and discharge throttling against the pump's H-Q curve.",
        },
      },
    ],
  };

  // Fix typo in question #3 cleanly before render
  faqSchema.mainEntity[2] = {
    "@type": "Question",
    name: "How do I calculate Total Dynamic Head (TDH) for a water pump?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Total Dynamic Head equals Static Elevation Head (vertical lift from source water surface to delivery discharge point) plus all Friction and Minor Losses across pipes, elbows, foot valves, and strainers, plus any residual delivery pressure head required at the outlet.",
    },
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
          Size Fluid Pumping Systems Accurately with the Water Pump Power Calculator
        </h2>
        <p className="mb-4">
          Selecting a water pump by guesswork is one of the most expensive mistakes in building plumbing, agricultural irrigation, HVAC circulation, and industrial process engineering. Choose an undersized motor and rooftop tanks starve on upper floors or fail to overcome pipe friction losses; buy an oversized motor without checking your hydraulic duty point and you pay needlessly high hardware prices, oversized cable switchgear, and wasted electricity for the next fifteen years—while risking valve throttling, noisy water hammer, and impeller cavitation.
        </p>
        <p className="mb-4">
          Our <strong>Water Pump Power Calculator</strong> solves the complete fluid-to-wire power chain from fundamental fluid mechanics. Enter your volumetric <strong>Flow Rate (Q)</strong> in <strong>LPM</strong>, <strong>m³/h</strong>, <strong>L/s</strong>, or <strong>US GPM</strong>, specify <strong>Total Dynamic Head (H)</strong> either directly or via the built-in <strong>Static Elevation Head + Pipe Friction Loss</strong> builder in meters or feet, adjust <strong>Fluid Density (&rho;)</strong> for fresh water, chilled glycol, seawater, or industrial brine, and set realistic <strong>Pump Hydraulic Efficiency (&eta;)</strong>, <strong>Motor Efficiency (&eta;<sub>m</sub>)</strong>, and a <strong>Motor Sizing Safety Margin (%)</strong>.
        </p>
        <p className="mb-4">
          Instantly, the engineering solver outputs <strong>Hydraulic (Water) Power</strong> in Watts and kilowatts, <strong>Shaft / Brake Power</strong> in kW and mechanical BHP, true grid <strong>Electrical Input Power (kW)</strong>, overall wire-to-water efficiency, a power-and-loss pie chart separating useful fluid energy from pump and motor losses, a step-by-step SI calculation table, and the <strong>Recommended Standard Commercial Motor Rating (HP &amp; kW)</strong> matched cleanly to standard NEMA and IEC motor frames.
        </p>
        <p className="mb-4">
          Engineers, MEP consultants, farmers, and homeowners commonly need to verify four things before ordering a pump: how much actual electrical kW the pump will pull from a utility meter or solar inverter; whether pipe friction losses dominate vertical elevation; how heavy fluids like brine or glycol push brake horsepower above water ratings; and which next-larger standard motor frame provides safe thermal headroom.
        </p>
        <p>
          Whether you are sizing an apartment booster pump, designing a multi-acre drip irrigation borehole, verifying industrial chemical transfer motors, or solving mechanical engineering coursework problems, this tool eliminates manual unit-conversion mistakes across SI and Imperial units.
        </p>
      </section>

      {/* STEP-BY-STEP USAGE GUIDE */}
      <section className="bg-gray-50 p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          How to Use the Water Pump Power Calculator Step by Step
        </h2>
        <p className="mb-4">
          Gather your target delivery flow rate, vertical lift height, pipe routing estimate, and fluid properties, then follow these six steps:
        </p>
        <ol className="list-decimal pl-6 space-y-3 mb-6">
          <li>
            <strong>Enter Flow Rate (Q) &amp; Select Flow Unit:</strong> Type your required pumping flow rate and choose <em>LPM (Liters/min)</em>, <em>m³/h (Cubic meters/hr)</em>, <em>L/s (Liters/sec)</em>, or <em>GPM (US gal/min)</em> from the inline dropdown. For residential tank filling, divide tank volume in liters by target fill time in minutes (for example, 3,000 L &divide; 30 min = 100 LPM). For HVAC hydronic loops, divide thermal heat rejection load by specific heat capacity and design temperature delta.
          </li>
          <li>
            <strong>Choose Head Input Method:</strong> Select <em>Enter Total Dynamic Head (TDH) Directly</em> if you already know combined system head from an MEP schedule or pressure gauge, or switch to <em>Static Head + Pipe Friction Loss</em> to enter vertical lift height (from lowest sump or borewell water level to rooftop discharge) separately from friction and fitting losses across elbows, check valves, strainers, and straight pipe runs.
          </li>
          <li>
            <strong>Enter Head in Meters (m) or Feet (ft):</strong> Toggle between metric meters and imperial feet (1 m &approx; 3.2808 ft). Note that each 10 meters of vertical water column adds roughly 0.981 bar (14.22 PSI) of static backpressure at standard gravity.
          </li>
          <li>
            <strong>Set Fluid Density (&rho; in kg/m³):</strong> Keep <code>1,000 kg/m³</code> for ambient clean water. Increase to <code>1,025 kg/m³</code> for seawater desalination intakes, <code>1,050–1,200 kg/m³</code> for concentrated brines, glycol loops, or food syrups, or lower to <code>800–880 kg/m³</code> for light hydrocarbons and hot thermal oils.
          </li>
          <li>
            <strong>Enter Pump Efficiency (&eta;) &amp; Motor Efficiency (&eta;<sub>m</sub>):</strong> Read pump efficiency directly from your vendor&apos;s H-Q performance curve at the operating point (typically 45%–60% for small domestic units, 65%–82% for industrial centrifugal pumps) and motor efficiency from NEMA/IEC nameplate data (typically 80%–94% depending on IE2/IE3 class and frame size).
          </li>
          <li>
            <strong>Select Safety Margin (%):</strong> Apply a 10%–20% sizing buffer (default 15%) above calculated shaft power before selecting the next standard commercial motor frame so minor grid voltage dips, impeller wear, or seasonal drawdown never overload the motor windings.
          </li>
        </ol>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          Interpreting the Engineering Output Panel
        </h3>
        <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base">
          <li>
            <strong>Recommended Commercial Motor Rating:</strong> Maps your safety-margined shaft horsepower onto the smallest standard NEMA/IEC motor size (0.25 HP up to 200 HP) that safely drives the load without tripping thermal overload relays.
          </li>
          <li>
            <strong>Hydraulic vs. Shaft vs. Electrical Power:</strong> Separates pure fluid power from shaft brake power (kW &amp; BHP) and true wall-plug electrical kW draw so you can accurately budget electricity usage, diesel generator kVA, and copper starter cable sizing.
          </li>
          <li>
            <strong>Power Loss Pie Chart &amp; Calculation Breakdown Table:</strong> Quantifies exact watts lost inside pump hydraulics versus motor electrics and prints every intermediate SI conversion for engineering design review, client submittals, or mechanical coursework verification.
          </li>
        </ul>
      </section>

      {/* MATHEMATICAL FORMULAS & VARIABLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Pump Power Equations, Efficiency Chain &amp; Unit Conversions
        </h2>
        <p className="mb-4">
          Every centrifugal, submersible, positive-displacement, and booster pump obeys the conservation of mechanical energy across three sequential stages: water output, rotating shaft input, and electrical supply input.
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          1. Hydraulic (Water) Power Formula
        </h3>
        <div className="bg-slate-900 text-slate-100 p-5 rounded-xl font-mono text-xs sm:text-sm space-y-2 mb-6 overflow-x-auto">
          <div>P<sub>hyd</sub> (Watts) = &rho; &times; g &times; Q &times; H</div>
          <div>P<sub>hyd</sub> (kW) = (&rho; &times; 9.80665 &times; Q<sub>m³/s</sub> &times; H<sub>m</sub>) &divide; 1,000</div>
          <div>Quick Fresh-Water Rule (Q in m³/h, H in m): P<sub>hyd</sub> (kW) &approx; (Q<sub>m³/h</sub> &times; H<sub>m</sub>) &divide; 367.1</div>
        </div>
        <ul className="list-disc pl-6 space-y-1.5 text-sm mb-6">
          <li><strong>&rho;</strong> = Fluid density (kg/m³; fresh water at 20°C = 998.2 kg/m³, standard design value 1,000 kg/m³)</li>
          <li><strong>g</strong> = Gravitational acceleration (9.80665 m/s²)</li>
          <li><strong>Q</strong> = Volumetric flow rate converted to cubic meters per second (m³/s)</li>
          <li><strong>H</strong> = Total Dynamic Head in meters (Static Lift + Friction Loss + Residual Pressure Head)</li>
        </ul>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          2. Shaft Brake Power (BHP), Electrical Input Power &amp; Safety Sizing
        </h3>
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm font-mono text-xs sm:text-sm text-calc-black space-y-2 mb-6 overflow-x-auto">
          <div>Shaft / Brake Power P<sub>shaft</sub> (kW) = P<sub>hyd</sub> (kW) &divide; (&eta;<sub>pump</sub> / 100)</div>
          <div>Shaft Brake Horsepower (BHP) = (P<sub>shaft</sub> &times; 1,000) &divide; 745.7</div>
          <div>Electrical Input Power P<sub>elec</sub> (kW) = P<sub>shaft</sub> (kW) &divide; (&eta;<sub>motor</sub> / 100)</div>
          <div>Wire-to-Water Efficiency (%) = (&eta;<sub>pump</sub> &times; &eta;<sub>motor</sub>) &times; 100</div>
          <div>Required Motor HP = BHP &times; (1 + Safety Margin % / 100)</div>
        </div>
        <p className="text-sm text-gray-600 mb-6">
          Look closely at why electrical input power can surprise planners: if a small domestic pump has 55% hydraulic efficiency and an 80% motor efficiency, overall wire-to-water efficiency is just <code>0.55 &times; 0.80 = 44%</code>—meaning more than half of every electrical kilowatt drawn goes into fluid turbulence and motor heat rather than lifting water!
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          Impeller Geometry &amp; Head-Flow Characteristic Selection
        </h3>
        <p className="text-sm text-gray-600 mb-6">
          Choosing the right mechanical pump geometry is just as important as sizing motor horsepower. High-head, low-flow duties (such as 40 to 120 meters of elevation in deep borewells or multi-story apartments) call for radial or multistage centrifugal impellers that stack pressure step by step across multiple bowls. Conversely, low-head, high-flow duties (such as agricultural canal dewatering, cooling-tower circulation, or flood drainage at 5–12 meters head) favor mixed-flow or axial-flow propeller pumps with wide passages and lower throttling losses. Matching impeller specific speed to your actual Q and H prevents energy waste and mechanical seal vibration. Also select closed impellers for clean filtered water (highest efficiency) versus semi-open or vortex impellers whenever water carries fine sand, silt, or fibrous debris.
        </p>

        <h3 className="font-bold text-lg text-calc-black mb-2">
          3. Imperial Shortcut Formula (GPM &amp; Feet) &amp; Conversion Constants
        </h3>
        <div className="bg-white p-4 rounded-lg border border-gray-200 font-mono text-xs sm:text-sm text-calc-black space-y-1.5 mb-3 overflow-x-auto">
          <div>Imperial Brake Horsepower (BHP) = (Q<sub>GPM</sub> &times; H<sub>ft</sub> &times; Specific Gravity) &divide; (3,960 &times; &eta;<sub>pump</sub>)</div>
          <div>1 m³/s = 1,000 L/s = 3,600 m³/h = 60,000 LPM = 15,850.3 US GPM</div>
          <div>1 Mechanical HP = 745.7 W = 0.7457 kW | 1 Meter Head = 3.28084 ft = 0.09807 bar (water)</div>
        </div>
        <h3 className="font-bold text-lg text-calc-black mb-2 mt-6">
          4. Estimating Total Dynamic Head (TDH) in Practical Field Installations
        </h3>
        <p className="text-sm text-gray-600 mb-3">
          When selecting <em>Static Head + Pipe Friction Loss</em> mode, assemble Total Dynamic Head systematically so nothing gets omitted:
        </p>
        <div className="bg-white p-4 rounded-lg border border-gray-200 font-mono text-xs sm:text-sm text-calc-black space-y-1.5 mb-3 overflow-x-auto">
          <div>TDH = H<sub>static</sub> + H<sub>friction,suction</sub> + H<sub>friction,discharge</sub> + H<sub>fittings</sub> + H<sub>residual</sub></div>
        </div>
        <ul className="list-disc pl-6 space-y-1.5 text-sm text-gray-600">
          <li><strong>H<sub>static</sub>:</strong> Vertical distance from the lowest expected water level inside your underground sump or borewell (pumping water level, not resting static water level) up to the top inlet nozzle of your elevated tank.</li>
          <li><strong>H<sub>friction</sub>:</strong> Straight-pipe resistance computed via Darcy-Weisbach or Hazen-Williams tables across total pipe length. Remember that horizontal terrace runs add friction head, not vertical static head.</li>
          <li><strong>H<sub>fittings</sub>:</strong> Minor losses through foot valves, non-return check valves, gate valves, bends, and strainers—typically adding 10%–25% on top of straight-pipe friction loss.</li>
          <li><strong>H<sub>residual</sub>:</strong> Any minimum operating pressure needed at the delivery nozzle—zero for open-top rooftop tank discharge, or 15–25 meters (1.5–2.5 bar) for pressurized garden sprinklers, drip irrigation emitters, or direct hydro-pneumatic building risers.</li>
        </ul>
      </section>

      {/* 4 DETAILED WORKED EXAMPLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          4 Worked Water Pump Engineering Examples (Beginner to Edge Case)
        </h2>
        <p className="mb-6">
          Trace all four scenarios below—spanning a simple home overhead tank pump, a multi-story apartment booster with pipe friction components, an Imperial irrigation borehole, and a high-density industrial brine pump—verified directly against our solver.
        </p>

        <div className="space-y-6">
          {/* Example 1 */}
          <div className="border-l-4 border-emerald-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 1 (Beginner): Domestic Home Overhead Tank Pump
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Design Basis:</strong> Fill a 2,000-liter rooftop tank in ~33 minutes at <strong>60 LPM</strong> (3.60 m³/h) against <strong>18 m Total Dynamic Head</strong> (59.1 ft) of clean water (&rho; = 1,000 kg/m³). Small domestic monoblock pump efficiency &eta; = 55%, motor efficiency &eta;<sub>m</sub> = 80%, safety margin 15%.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>SI Flow Rate (Q):</strong> 0.001000 m³/s (60 LPM)</div>
              <div><strong>Hydraulic Power (P<sub>hyd</sub>):</strong> 176.5 W (0.177 kW)</div>
              <div><strong>Shaft / Brake Power:</strong> 0.321 kW (0.43 BHP)</div>
              <div><strong>Electrical Grid Draw:</strong> 0.401 kW (401 W; 44.0% overall eff.)</div>
              <div><strong>Required Motor (+15% Margin):</strong> 0.369 kW (0.49 HP)</div>
              <div className="text-calc-green font-bold"><strong>Recommended Motor Frame:</strong> 0.5 HP (0.37 kW)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Step-by-Step Math &amp; Takeaway:</strong> <code>1000 &times; 9.80665 &times; 0.001 &times; 18 = 176.5 W</code> hydraulic power. Dividing by 0.55 gives 321 W shaft power, and adding 15% safety margin reaches 0.49 HP—fitting squarely inside a standard 0.5 HP (0.37 kW) household pump!
            </p>
          </div>

          {/* Example 2 */}
          <div className="border-l-4 border-blue-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 2 (Intermediate): 10-Story Apartment Booster Pump (Static + Friction Head Mode)
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Design Basis:</strong> Deliver <strong>18 m³/h</strong> (300 LPM) of domestic water up <strong>32 m Static Elevation Head</strong> plus <strong>8 m Pipe &amp; Valve Friction Loss</strong> (= 40.0 m / 131.2 ft TDH). Commercial multistage centrifugal pump &eta; = 68%, IE2 motor &eta;<sub>m</sub> = 88%, safety margin 15%.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>SI Flow &amp; Total Head:</strong> 0.005000 m³/s &amp; 40.00 m TDH</div>
              <div><strong>Hydraulic Power (P<sub>hyd</sub>):</strong> 1,961.3 W (1.961 kW)</div>
              <div><strong>Shaft / Brake Power:</strong> 2.884 kW (3.87 BHP)</div>
              <div><strong>Electrical Grid Draw:</strong> 3.278 kW (3,278 W; 59.8% overall eff.)</div>
              <div><strong>Required Motor (+15% Margin):</strong> 3.317 kW (4.45 HP)</div>
              <div className="text-calc-green font-bold"><strong>Recommended Motor Frame:</strong> 5 HP (3.7 kW)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Step-by-Step Math &amp; Takeaway:</strong> Notice how friction losses (8 m out of 40 m) account for 20% of required power! Using <code>3.87 BHP &times; 1.15 = 4.45 HP</code> cleanly selects a standard 5 HP (3.7 kW) 3-phase frame rather than dangerously overloading a 4 HP/3 kW motor.
            </p>
          </div>

          {/* Example 3 */}
          <div className="border-l-4 border-purple-600 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 3 (Advanced): Agricultural Drip &amp; Sprinkler Borewell Pump (Imperial GPM &amp; Feet)
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Design Basis:</strong> Pump <strong>350 US GPM</strong> (79.49 m³/h; 1,324.9 LPM) against <strong>140 ft Total Dynamic Head</strong> (42.67 m, combining deep borewell static level, filtration head loss, and drip emitter pressure). High-efficiency turbine pump &eta; = 75%, IE3 motor &eta;<sub>m</sub> = 92%, safety margin 15%.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>SI Conversions:</strong> 0.022082 m³/s &amp; 42.67 m TDH</div>
              <div><strong>Hydraulic Power (P<sub>hyd</sub>):</strong> 9,240.5 W (9.240 kW)</div>
              <div><strong>Shaft / Brake Power:</strong> 12.321 kW (16.52 BHP)</div>
              <div><strong>Electrical Grid Draw:</strong> 13.392 kW (69.0% overall eff.)</div>
              <div><strong>Required Motor (+15% Margin):</strong> 14.169 kW (19.00 HP)</div>
              <div className="text-calc-green font-bold"><strong>Recommended Motor Frame:</strong> 20 HP (15 kW)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Step-by-Step Math &amp; Takeaway:</strong> Cross-checking with the Imperial formula: <code>(350 &times; 140 &times; 1.0) &divide; (3,960 &times; 0.75) = 16.50 BHP</code>—matching our exact SI engine to within rounding precision and pointing directly to a 20 HP (15 kW) agricultural motor.
            </p>
          </div>

          {/* Example 4 */}
          <div className="border-l-4 border-amber-500 bg-white p-5 rounded-r-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg text-calc-black mb-2">
              Example 4 (Edge Case): High-Density Industrial Brine Process Pump (&rho; = 1,200 kg/m³)
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Design Basis:</strong> Transfer <strong>15 L/s</strong> (54.0 m³/h) of heavy chilled brine solution (<strong>&rho; = 1,200 kg/m³</strong>, Specific Gravity 1.20) across <strong>30 m TDH</strong> (98.4 ft). Chemical process pump &eta; = 62%, motor &eta;<sub>m</sub> = 90%, safety margin 20%.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div><strong>SI Flow &amp; Gravity Force:</strong> 0.015000 m³/s &amp; 1,200 kg/m³</div>
              <div><strong>Hydraulic Power (P<sub>hyd</sub>):</strong> 5,295.6 W (5.296 kW)</div>
              <div><strong>Shaft / Brake Power:</strong> 8.541 kW (11.45 BHP)</div>
              <div><strong>Electrical Grid Draw:</strong> 9.490 kW (55.8% overall eff.)</div>
              <div><strong>Required Motor (+20% Margin):</strong> 10.250 kW (13.74 HP)</div>
              <div className="text-calc-green font-bold"><strong>Recommended Motor Frame:</strong> 15 HP (11 kW)</div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              <strong>Step-by-Step Math &amp; Takeaway:</strong> Had an engineer mistakenly used fresh water density (1,000 kg/m³) instead of 1,200 kg/m³, shaft power would have read 9.54 BHP (+20% = 11.45 HP &rarr; 12.5 HP motor), risking motor overload trips when dense brine enters the impeller!
            </p>
          </div>
        </div>
      </section>

      {/* BENCHMARK TABLES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Standard Commercial Motor Ratings &amp; Pump Efficiency Reference Tables
        </h2>
        <p className="mb-4">
          Industrial electric motors are manufactured in discrete IEC (kW) and NEMA (HP) frame sizes rather than arbitrary fractional wattages. Use the lookup tables below to verify standard motor ratings and realistic efficiency bands:
        </p>

        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-calc-green text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Pump Category</th>
                <th className="px-4 py-3 font-semibold text-right">Typical Pump Eff. (&eta;)</th>
                <th className="px-4 py-3 font-semibold text-right">Typical Motor Eff. (&eta;<sub>m</sub>)</th>
                <th className="px-4 py-3 font-semibold text-right">Wire-to-Water Eff.</th>
                <th className="px-4 py-3 font-semibold">Typical Application</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">Domestic Self-Priming / Monoblock (0.5–1 HP)</td>
                <td className="px-4 py-3 text-right">42% – 58%</td>
                <td className="px-4 py-3 text-right">72% – 82%</td>
                <td className="px-4 py-3 text-right">30% – 48%</td>
                <td className="px-4 py-3">Overhead tanks &amp; residential sumps</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Multistage Vertical Booster (2–10 HP)</td>
                <td className="px-4 py-3 text-right">62% – 74%</td>
                <td className="px-4 py-3 text-right">85% – 90%</td>
                <td className="px-4 py-3 text-right">53% – 67%</td>
                <td className="px-4 py-3">High-rise apartments, RO skids, hydro-pneumatic</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Deep Borewell Submersible (3–25 HP)</td>
                <td className="px-4 py-3 text-right">58% – 75%</td>
                <td className="px-4 py-3 text-right">80% – 88%</td>
                <td className="px-4 py-3 text-right">46% – 66%</td>
                <td className="px-4 py-3">Farm irrigation, municipal borewells</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">End-Suction / Split-Case Industrial (15–150 HP)</td>
                <td className="px-4 py-3 text-right">74% – 86%</td>
                <td className="px-4 py-3 text-right">91% – 95% (IE3)</td>
                <td className="px-4 py-3 text-right font-semibold text-calc-green">67% – 82%</td>
                <td className="px-4 py-3">HVAC chilled water, fire hydrants, process lines</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Slurry / Sewage Non-Clog Pump</td>
                <td className="px-4 py-3 text-right">45% – 65%</td>
                <td className="px-4 py-3 text-right">84% – 91%</td>
                <td className="px-4 py-3 text-right">38% – 59%</td>
                <td className="px-4 py-3">STP raw sewage, solids-laden industrial effluent</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3 mt-8">
          Standard Commercial Electric Motor Ratings (HP to IEC kW Frames)
        </h3>
        <p className="mb-4 text-sm text-gray-600">
          Our calculator automatically maps your safety-margined shaft brake power onto these industry-standard single-phase and three-phase commercial motor sizes:
        </p>
        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-calc-green text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Standard HP Rating</th>
                <th className="px-4 py-3 font-semibold text-right">IEC kW Frame</th>
                <th className="px-4 py-3 font-semibold text-right">Typical Supply Phase</th>
                <th className="px-4 py-3 font-semibold">Common Pump Application</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">0.5 HP / 1 HP</td>
                <td className="px-4 py-3 text-right">0.37 kW / 0.75 kW</td>
                <td className="px-4 py-3 text-right">Single-Phase (230V)</td>
                <td className="px-4 py-3">Individual 1–4 story homes &amp; small garden boosters</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">1.5 HP / 2 HP / 3 HP</td>
                <td className="px-4 py-3 text-right">1.1 / 1.5 / 2.2 kW</td>
                <td className="px-4 py-3 text-right">1-Ph or 3-Ph (415V)</td>
                <td className="px-4 py-3">Small apartments, shallow borewells, car-wash rigs</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">5 HP / 7.5 HP / 10 HP</td>
                <td className="px-4 py-3 text-right">3.7 / 5.5 / 7.5 kW</td>
                <td className="px-4 py-3 text-right">Three-Phase (415V)</td>
                <td className="px-4 py-3">High-rise hydro-pneumatic boosters &amp; farm irrigation</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">15 HP / 20 HP / 25 HP</td>
                <td className="px-4 py-3 text-right">11 / 15 / 18.5 kW</td>
                <td className="px-4 py-3 text-right">Three-Phase (415V)</td>
                <td className="px-4 py-3">Deep agricultural tubewells, industrial chillers &amp; RO</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">30 HP – 100+ HP</td>
                <td className="px-4 py-3 text-right">22 – 75+ kW</td>
                <td className="px-4 py-3 text-right">Three-Phase (Star-Delta / VFD)</td>
                <td className="px-4 py-3">Municipal water works, fire-fighting jockey/main pumps</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3">
          Fluid Density (&rho;) &amp; Specific Gravity Reference Values
        </h3>
        <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Pumped Liquid</th>
                <th className="px-4 py-3 font-semibold text-right">Density (&rho;, kg/m³)</th>
                <th className="px-4 py-3 font-semibold text-right">Specific Gravity</th>
                <th className="px-4 py-3 font-semibold">Shaft Power Impact vs. Cold Water</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">Clean Water (20°C / 68°F)</td>
                <td className="px-4 py-3 text-right">998 – 1,000 kg/m³</td>
                <td className="px-4 py-3 text-right">1.00</td>
                <td className="px-4 py-3">Baseline standard design reference</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">Hot Boiler Feedwater (90°C)</td>
                <td className="px-4 py-3 text-right">965 kg/m³</td>
                <td className="px-4 py-3 text-right">0.965</td>
                <td className="px-4 py-3">3.5% lower power (high NPSHr caution!)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Seawater / Desalination Feed</td>
                <td className="px-4 py-3 text-right">1,025 kg/m³</td>
                <td className="px-4 py-3 text-right">1.025</td>
                <td className="px-4 py-3">+2.5% higher shaft torque &amp; corrosion-grade SS316/duplex</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">30% Ethylene Glycol Chilled Loop</td>
                <td className="px-4 py-3 text-right">1,045 kg/m³</td>
                <td className="px-4 py-3 text-right">1.045</td>
                <td className="px-4 py-3">+4.5% density + viscosity derating factor</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">20% Industrial Sodium Chloride Brine</td>
                <td className="px-4 py-3 text-right">1,150 – 1,200 kg/m³</td>
                <td className="px-4 py-3 text-right">1.15 – 1.20</td>
                <td className="px-4 py-3">+15% to +20% motor HP required</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-bold text-lg text-calc-black mb-3">
          Approximate Pipe Friction Head Loss per 100 Meters (Schedule 40 / UPVC Smooth Pipe)
        </h3>
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Flow Rate</th>
                <th className="px-4 py-3 font-semibold text-right">25 mm (1&quot;) Pipe</th>
                <th className="px-4 py-3 font-semibold text-right">40 mm (1.5&quot;) Pipe</th>
                <th className="px-4 py-3 font-semibold text-right">50 mm (2&quot;) Pipe</th>
                <th className="px-4 py-3 font-semibold text-right">80 mm (3&quot;) Pipe</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">60 LPM (3.6 m³/h)</td>
                <td className="px-4 py-3 text-right text-red-700 font-semibold">~11.5 m / 100m</td>
                <td className="px-4 py-3 text-right">~1.4 m / 100m</td>
                <td className="px-4 py-3 text-right text-calc-green">~0.4 m / 100m</td>
                <td className="px-4 py-3 text-right text-calc-green">&lt;0.1 m / 100m</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">150 LPM (9.0 m³/h)</td>
                <td className="px-4 py-3 text-right text-red-700 font-semibold">~60+ m (Avoid!)</td>
                <td className="px-4 py-3 text-right">~7.5 m / 100m</td>
                <td className="px-4 py-3 text-right">~2.2 m / 100m</td>
                <td className="px-4 py-3 text-right text-calc-green">~0.3 m / 100m</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">300 LPM (18.0 m³/h)</td>
                <td className="px-4 py-3 text-right text-red-700">Excessive</td>
                <td className="px-4 py-3 text-right text-red-700 font-semibold">~27.0 m / 100m</td>
                <td className="px-4 py-3 text-right">~8.0 m / 100m</td>
                <td className="px-4 py-3 text-right text-calc-green">~1.1 m / 100m</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-medium">600 LPM (36.0 m³/h)</td>
                <td className="px-4 py-3 text-right text-red-700">Excessive</td>
                <td className="px-4 py-3 text-right text-red-700">Excessive</td>
                <td className="px-4 py-3 text-right text-red-700 font-semibold">~29.0 m / 100m</td>
                <td className="px-4 py-3 text-right">~3.8 m / 100m</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* KEY FACTORS & COMMON MISTAKES */}
      <section>
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Key Hydraulic Factors &amp; 5 Common Pump Sizing Mistakes
        </h2>
        <p className="mb-4">
          Even when horsepower formulas look simple on paper, real-world piping systems introduce hydraulic pitfalls that cause noisy cavitation, burnt motors, or poor top-floor pressure:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">1. Best Efficiency Point (BEP) Drift</h3>
            <p className="text-sm text-gray-600">
              Pumps achieve peak quoted efficiency only near their Best Efficiency Point. Running a pump far left (high head, tiny flow) causes recirculation vibration, while running far right (low head, excessive flow) spikes shaft power and risks motor trip.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">2. Reynolds Number &amp; Pipe Roughness</h3>
            <p className="text-sm text-gray-600">
              Turbulent flow friction inside aging galvanized iron pipes can double head loss compared to smooth UPVC or HDPE lines. Verify turbulent flow transitions directly in our <Link href="/calculator/engineering/fluid-mechanics-reynolds" className="text-calc-green font-semibold underline">Reynolds Number Calculator</Link>.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">3. Fluid Viscosity Derating</h3>
            <p className="text-sm text-gray-600">
              Centrifugal pumps lose efficiency rapidly above 20–50 centistokes viscosity (such as heavy lube oils or molasses), requiring Hydraulic Institute viscosity correction factors or positive-displacement gear/screw pumps.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-calc-black mb-1">4. Suction Lift &amp; NPSH Margin</h3>
            <p className="text-sm text-gray-600">
              Surface centrifugal pumps cannot pull water vertically more than 6–7 meters at sea level due to atmospheric pressure limits and vapor cavitation. Deep sumps or borewells require submersible or vertical turbine units.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 1: Confusing Horizontal Pipe Run Distance with Vertical Elevation Head</h3>
            <p className="text-sm">
              A 100-meter horizontal pipe run does NOT add 100 meters of static head—only its friction loss (often 2 to 8 meters depending on diameter) adds to TDH, whereas vertical elevation rise adds meter-for-meter static head.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 2: Ignoring Minor Losses from Elbows, Foot Valves &amp; Strainers</h3>
            <p className="text-sm">
              A single clogged brass foot valve or six sharp 90° elbows on an undersized 1-inch suction line can quietly add 4–6 meters of extra suction friction loss and induce cavitation.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 3: Sizing Electrical Breakers from Shaft BHP Instead of Electrical kW</h3>
            <p className="text-sm">
              If shaft power is 2.88 kW and motor efficiency is 88%, actual grid draw is 3.28 kW (and locked-rotor starting inrush current is 5–7&times; running current!). Always size cables and starters from electrical input power using our <Link href="/calculator/engineering/ohms-law-power" className="text-calc-green font-semibold underline">Ohm&apos;s Law &amp; Power Calculator</Link>.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 4: Undersizing Suction Pipe Diameter Relative to Pump Inlet</h3>
            <p className="text-sm">
              Installing a smaller pipe on the suction side than the pump&apos;s suction flange starves the impeller and triggers cavitation. Best practice always uses a suction pipe one nominal size larger than the pump inlet flange via an eccentric reducer.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 5: Ignoring Borewell Drawdown &amp; Seasonal Water-Table Drop</h3>
            <p className="text-sm">
              Measuring static head from a monsoon resting water depth of 20 meters instead of peak summer pumping drawdown depth of 55 meters causes severe under-sizing. When sizing submersible borewell pumps, always enter peak dry-season dynamic water depth plus riser friction and delivery pressure into Total Dynamic Head.
            </p>
          </div>
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <h3 className="font-bold text-calc-black mb-1">Mistake 6: Neglecting Long-Run Cable Voltage Drop on Submersible Motors</h3>
            <p className="text-sm">
              Submersible pumps lowered 80–120 meters underground require thick submersible flat copper cables sized to prevent voltage drops exceeding 3%–4% at motor terminals. Low terminal voltage forces higher line currents, overheating windings even when hydraulic sizing is accurate—verify drop with our <Link href="/calculator/engineering/ohms-law-power" className="text-calc-green font-semibold underline">Ohm&apos;s Law &amp; Power Calculator</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* OPTIMIZATION TIPS */}
      <section className="bg-emerald-50/60 p-6 rounded-xl border border-emerald-200">
        <h2 className="text-2xl font-bold text-calc-black mb-4">
          Engineering Tips to Slash Pumping Energy &amp; Extend Pump Life
        </h2>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            <strong>Upsize Pipe Diameter by One Size Before Buying a Bigger Pump:</strong> Upgrading a 100 m delivery line from 40 mm to 50 mm cuts friction head by nearly 70%, often saving one full motor frame size and cutting electricity consumption for decades.
          </li>
          <li>
            <strong>Apply Pump Affinity Laws with Variable Frequency Drives (VFDs):</strong> Under the Affinity Laws, flow scales linearly with RPM (<code>Q &prop; N</code>), head scales with speed squared (<code>H &prop; N²</code>), and shaft power scales with speed cubed (<code>P &prop; N³</code>)! Slowing a VFD-driven booster pump by 20% cuts shaft power draw by nearly <strong>49%</strong>—far more efficient than throttling flow with a discharge gate valve.
          </li>
          <li>
            <strong>Match Storage Tank Filling Schedules Right:</strong> First compute exact sump and overhead tank volumes in liters with our <Link href="/calculator/construction/water-tank-capacity" className="text-calc-green font-semibold underline">Water Tank Capacity Calculator</Link> so pump runtimes stay within 30–60 minutes per cycle rather than short-cycling every 5 minutes.
          </li>
          <li>
            <strong>Verify Shaft Torque &amp; Coupling Selection:</strong> When coupling large pumps to engines or gearboxes, check shaft rotational torque limits via our <Link href="/calculator/engineering/torque" className="text-calc-green font-semibold underline">Torque Calculator</Link>.
          </li>
          <li>
            <strong>Choose IE3 Premium-Efficiency Motors for Continuous Duty:</strong> On industrial or apartment pumps running 6+ hours daily, stepping up from IE1/IE2 to an IE3 motor pays back its small price premium in under 12–18 months of reduced electricity bills.
          </li>
          <li>
            <strong>Avoid Oversized &ldquo;Just-in-Case&rdquo; Margins on Fixed-Speed Pumps:</strong> Stacking a 30% head buffer on top of a 25% safety margin on top of next-frame rounding often lands you with a 5 HP motor where 3 HP runs comfortably—wasting electricity every operating hour and pushing the pump off its Best Efficiency Point.
          </li>
          <li>
            <strong>Use Volume &amp; Pressure Converters for Multi-Unit Specs:</strong> When international vendor datasheets mix US GPM, cubic meters per hour, PSI, and bar, standardize everything via our <Link href="/calculator/conversion/volume" className="text-calc-green font-semibold underline">Volume &amp; Capacity Converter</Link> and <Link href="/calculator/conversion/pressure" className="text-calc-green font-semibold underline">Pressure Converter</Link> before finalizing procurement.
          </li>
        </ul>

        <h3 className="font-bold text-lg text-calc-black mb-2 mt-6">
          7-Point Pump Installation &amp; Commissioning Checklist
        </h3>
        <ol className="list-decimal pl-6 space-y-2 text-sm text-gray-700">
          <li>Verify pump nameplate flow, head, speed (RPM), and direction of rotation arrows before coupling power.</li>
          <li>Confirm suction piping is airtight (even tiny flange air leaks destroy self-priming suction) and uses an eccentric reducer flat-side-up.</li>
          <li>Install compound suction and discharge pressure gauges near pump flanges to measure real field TDH on startup day.</li>
          <li>Measure running phase amps with a clamp meter and confirm current remains safely below motor Full Load Amps (FLA) across operating tank levels.</li>
          <li>Verify dry-run protection floats or current-sensing relays shut off the pump within seconds if the underground sump empties.</li>
          <li>Install spring-loaded silent Non-Return Valves (NRVs) on tall risers to prevent destructive reverse water-hammer slams when the pump stops.</li>
          <li>Inspect mechanical shaft seals, bearing housing temperatures, and baseplate anchor bolts during the first 24 hours of continuous operation.</li>
        </ol>
        <p className="text-xs text-gray-600 mt-4">
          Need to estimate monthly electricity costs for running a domestic or commercial pump? Enter your electrical input kW and daily operating hours straight into our{" "}
          <Link href="/calculator/everyday/electricity-bill-calculator" className="text-calc-green font-semibold underline">
            Electricity Bill Calculator
          </Link>{" "}
          or evaluate solar DC/AC pumping ROI with our{" "}
          <Link href="/calculator/construction/solar-panel-savings" className="text-calc-green font-semibold underline">
            Solar Panel Savings Calculator
          </Link>.
        </p>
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
