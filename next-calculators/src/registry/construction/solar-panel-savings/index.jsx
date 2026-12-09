"use client";

import { useMemo, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import CustomCalculatorShell from "@/components/calculator/CustomCalculatorShell";
import { calculateSolarSavings } from "./logic";
import Content from "./content";

const formatINR = (val) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val || 0);

export default function SolarPanelSavingsCalculator({ config }) {
  const [inputs, setInputs] = useState({
    inputMode: "bill",
    monthlyBill: 4500,
    monthlyKwh: 600,
    tariffRate: 7.5,
    roofArea: 450,
    roofAreaUnit: "sqft",
    peakSunHours: 5.0,
    costPerKw: 60000,
    subsidyMode: "flat",
    subsidyValue: 78000,
    performanceRatio: 78,
    degradationRate: 0.55,
    tariffEscalation: 4.0,
    discountRate: 7.0,
  });

  const [showTable, setShowTable] = useState(false);

  const results = useMemo(() => calculateSolarSavings(inputs), [inputs]);

  const updateField = (field, raw) => {
    if (raw === "") {
      setInputs((p) => ({ ...p, [field]: "" }));
      return;
    }
    const num = Number(raw);
    if (!Number.isNaN(num)) {
      setInputs((p) => ({ ...p, [field]: num }));
    }
  };

  const leftPanel = (
    <div className="space-y-5">
      {/* Input Mode Toggle */}
      <div>
        <label className="font-semibold text-calc-black text-sm sm:text-base block mb-2">
          Electricity Consumption Input Mode
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setInputs((p) => ({ ...p, inputMode: "bill" }))}
            className={`px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-colors ${
              inputs.inputMode === "bill"
                ? "bg-calc-green text-calc-white border-calc-green"
                : "bg-gray-50 text-calc-black border-calc-lightGray hover:bg-calc-green/10"
            }`}
          >
            Monthly Bill (₹)
          </button>
          <button
            type="button"
            onClick={() => setInputs((p) => ({ ...p, inputMode: "kwh" }))}
            className={`px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-colors ${
              inputs.inputMode === "kwh"
                ? "bg-calc-green text-calc-white border-calc-green"
                : "bg-gray-50 text-calc-black border-calc-lightGray hover:bg-calc-green/10"
            }`}
          >
            Monthly Units (kWh)
          </button>
        </div>
      </div>

      {/* Monthly Bill or kWh + Tariff Rate */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {inputs.inputMode === "bill" ? (
          <div>
            <label className="font-semibold text-calc-black text-sm block mb-2">
              Avg. Monthly Electricity Bill (₹)
            </label>
            <input
              type="number"
              min={0}
              value={inputs.monthlyBill}
              onChange={(e) => updateField("monthlyBill", e.target.value)}
              className="w-full bg-calc-green/10 border border-calc-green/20 rounded-lg px-4 py-2.5 text-calc-black font-bold focus:outline-none focus:ring-2 focus:ring-calc-green"
            />
          </div>
        ) : (
          <div>
            <label className="font-semibold text-calc-black text-sm block mb-2">
              Avg. Monthly Consumption (kWh)
            </label>
            <input
              type="number"
              min={0}
              value={inputs.monthlyKwh}
              onChange={(e) => updateField("monthlyKwh", e.target.value)}
              className="w-full bg-calc-green/10 border border-calc-green/20 rounded-lg px-4 py-2.5 text-calc-black font-bold focus:outline-none focus:ring-2 focus:ring-calc-green"
            />
          </div>
        )}

        <div>
          <label className="font-semibold text-calc-black text-sm block mb-2">
            Electricity Tariff Rate (₹ / kWh)
          </label>
          <input
            type="number"
            min={0.5}
            step="0.1"
            value={inputs.tariffRate}
            onChange={(e) => updateField("tariffRate", e.target.value)}
            className="w-full bg-calc-green/10 border border-calc-green/20 rounded-lg px-4 py-2.5 text-calc-black font-bold focus:outline-none focus:ring-2 focus:ring-calc-green"
          />
        </div>
      </div>

      {/* Roof Area + Peak Sun Hours */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="font-semibold text-calc-black text-sm block mb-2">
            Available Shadow-Free Roof Area
          </label>
          <div className="flex items-center bg-calc-green/10 border border-calc-green/20 rounded-lg overflow-hidden">
            <input
              type="number"
              min={50}
              value={inputs.roofArea}
              onChange={(e) => updateField("roofArea", e.target.value)}
              className="w-full bg-transparent px-3 py-2.5 text-calc-black font-bold focus:outline-none"
            />
            <select
              value={inputs.roofAreaUnit}
              onChange={(e) => setInputs((p) => ({ ...p, roofAreaUnit: e.target.value }))}
              className="bg-calc-green/20 text-calc-green font-bold px-2.5 py-2.5 focus:outline-none"
            >
              <option value="sqft">sq ft</option>
              <option value="sqm">sq m</option>
            </select>
          </div>
        </div>
        <div>
          <label className="font-semibold text-calc-black text-sm block mb-2">
            Daily Peak Sun Hours (hrs/day)
          </label>
          <input
            type="number"
            min={1}
            max={9}
            step="0.1"
            value={inputs.peakSunHours}
            onChange={(e) => updateField("peakSunHours", e.target.value)}
            className="w-full bg-calc-green/10 border border-calc-green/20 rounded-lg px-4 py-2.5 text-calc-black font-bold focus:outline-none focus:ring-2 focus:ring-calc-green"
          />
        </div>
      </div>

      {/* System Cost & Subsidy */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="font-semibold text-calc-black text-sm block mb-2">
            System Cost per kW (₹/kW)
          </label>
          <input
            type="number"
            min={0}
            step={1000}
            value={inputs.costPerKw}
            onChange={(e) => updateField("costPerKw", e.target.value)}
            className="w-full bg-calc-green/10 border border-calc-green/20 rounded-lg px-4 py-2.5 text-calc-black font-bold focus:outline-none focus:ring-2 focus:ring-calc-green"
          />
        </div>
        <div>
          <label className="font-semibold text-calc-black text-sm block mb-2">
            Government Subsidy ({inputs.subsidyMode === "flat" ? "Flat ₹" : "%"})
          </label>
          <div className="flex items-center bg-calc-green/10 border border-calc-green/20 rounded-lg overflow-hidden">
            <input
              type="number"
              min={0}
              value={inputs.subsidyValue}
              onChange={(e) => updateField("subsidyValue", e.target.value)}
              className="w-full bg-transparent px-3 py-2.5 text-calc-black font-bold focus:outline-none"
            />
            <select
              value={inputs.subsidyMode}
              onChange={(e) =>
                setInputs((p) => ({
                  ...p,
                  subsidyMode: e.target.value,
                  subsidyValue: e.target.value === "percent" ? 30 : 78000,
                }))
              }
              className="bg-calc-green/20 text-calc-green font-bold px-2.5 py-2.5 focus:outline-none"
            >
              <option value="flat">₹ Flat</option>
              <option value="percent">% Cost</option>
            </select>
          </div>
        </div>
      </div>

      {/* Technical & Financial Assumptions */}
      <div className="grid grid-cols-2 gap-4 pt-2 border-t border-calc-lightGray">
        <div>
          <label className="font-semibold text-calc-black text-xs sm:text-sm block mb-1.5">
            Performance Ratio (%)
          </label>
          <input
            type="number"
            min={50}
            max={95}
            step="1"
            value={inputs.performanceRatio}
            onChange={(e) => updateField("performanceRatio", e.target.value)}
            className="w-full bg-gray-50 border border-calc-lightGray rounded-lg px-3 py-2 text-calc-black font-bold focus:outline-none focus:ring-2 focus:ring-calc-green"
          />
        </div>
        <div>
          <label className="font-semibold text-calc-black text-xs sm:text-sm block mb-1.5">
            Annual Degradation (%)
          </label>
          <input
            type="number"
            min={0}
            max={3}
            step="0.05"
            value={inputs.degradationRate}
            onChange={(e) => updateField("degradationRate", e.target.value)}
            className="w-full bg-gray-50 border border-calc-lightGray rounded-lg px-3 py-2 text-calc-black font-bold focus:outline-none focus:ring-2 focus:ring-calc-green"
          />
        </div>
        <div>
          <label className="font-semibold text-calc-black text-xs sm:text-sm block mb-1.5">
            Tariff Escalation (%/yr)
          </label>
          <input
            type="number"
            min={0}
            max={15}
            step="0.5"
            value={inputs.tariffEscalation}
            onChange={(e) => updateField("tariffEscalation", e.target.value)}
            className="w-full bg-gray-50 border border-calc-lightGray rounded-lg px-3 py-2 text-calc-black font-bold focus:outline-none focus:ring-2 focus:ring-calc-green"
          />
        </div>
        <div>
          <label className="font-semibold text-calc-black text-xs sm:text-sm block mb-1.5">
            Discount Rate (%/yr)
          </label>
          <input
            type="number"
            min={0}
            max={18}
            step="0.5"
            value={inputs.discountRate}
            onChange={(e) => updateField("discountRate", e.target.value)}
            className="w-full bg-gray-50 border border-calc-lightGray rounded-lg px-3 py-2 text-calc-black font-bold focus:outline-none focus:ring-2 focus:ring-calc-green"
          />
        </div>
      </div>
    </div>
  );

  const rightPanel = !results ? (
    <div className="text-calc-gray text-center font-medium my-auto min-h-[300px] flex items-center">
      Enter your monthly bill or usage and roof area to calculate solar savings.
    </div>
  ) : (
    <div className="w-full space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2 bg-calc-green text-calc-white p-5 rounded-xl shadow-md text-center">
          <p className="text-sm opacity-90 mb-1">25-Year Net Cumulative Profit (After Payback)</p>
          <p className="text-2xl sm:text-3xl font-bold">{formatINR(results.net25YearProfit)}</p>
          <p className="text-xs opacity-90 mt-1">
            25-Yr Gross Savings: {formatINR(results.total25YearSavings)} | ROI:{" "}
            {results.roi25YearPercent}%
          </p>
        </div>

        <div className="bg-calc-white border border-calc-lightGray p-4 rounded-xl text-center">
          <p className="text-xs text-calc-gray mb-1">Recommended System Size</p>
          <p className="text-lg font-bold text-calc-black">{results.recommendedKw} kW</p>
          <p className="text-xs text-calc-gray mt-0.5">
            ~{results.estimatedPanels} panels (550W) | {results.roofSpaceUsedSqFt} sq ft
          </p>
        </div>

        <div className="bg-calc-white border border-calc-lightGray p-4 rounded-xl text-center">
          <p className="text-xs text-calc-gray mb-1">Year-1 Solar Generation</p>
          <p className="text-lg font-bold text-calc-black">
            {results.year1MonthlyGen} kWh/mo
          </p>
          <p className="text-xs text-calc-gray mt-0.5">
            {results.year1AnnualGen.toLocaleString("en-IN")} kWh/yr ({results.offsetPercent}% bill offset)
          </p>
        </div>

        <div className="bg-calc-white border border-calc-lightGray p-4 rounded-xl text-center">
          <p className="text-xs text-calc-gray mb-1">Net Cost After Subsidy</p>
          <p className="text-lg font-bold text-calc-black">{formatINR(results.netCost)}</p>
          <p className="text-xs text-calc-gray mt-0.5">
            Gross {formatINR(results.grossCost)} &minus; Subsidy {formatINR(results.subsidyAmount)}
          </p>
        </div>

        <div className="bg-calc-white border border-calc-lightGray p-4 rounded-xl text-center">
          <p className="text-xs text-calc-gray mb-1">Payback Period (Simple / Discounted)</p>
          <p className="text-lg font-bold text-calc-green">
            {results.simplePaybackYears ?? ">25"} yrs / {results.discountedPaybackYears ?? ">25"} yrs
          </p>
          <p className="text-xs text-calc-gray mt-0.5">
            Year-1 Savings: {formatINR(results.year1Savings)}
          </p>
        </div>
      </div>

      {results.roofConstrained && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs sm:text-sm text-amber-900">
          <strong>Roof Area Limit Reached:</strong> Full bill offset requires{" "}
          <strong>{results.requiredKw} kW</strong>, while your available roof fits up to{" "}
          <strong>{results.maxRoofKw} kW</strong> (~100 sq ft/kW). Calculations reflect the maximum{" "}
          {results.recommendedKw} kW rooftop fit.
        </div>
      )}

      {/* 25-Year Cumulative Cash Flow Chart */}
      <div className="w-full min-w-0">
        <ResponsiveContainer width="100%" height={256} minWidth={0}>
          <AreaChart
            data={results.cashFlowSchedule}
            margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="year" tickFormatter={(y) => `Y${y}`} tick={{ fontSize: 11 }} />
            <YAxis
              tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`}
              tick={{ fontSize: 11 }}
            />
            <Tooltip
              formatter={(val) => formatINR(val)}
              labelFormatter={(y) => `Year ${y}`}
            />
            <ReferenceLine y={0} stroke="#374151" strokeDasharray="4 4" />
            <Area
              type="monotone"
              dataKey="cumulativeNetCashFlow"
              name="Cumulative Net Cash Flow"
              stroke="#15803d"
              fill="#15803d"
              fillOpacity={0.2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setShowTable((s) => !s)}
          className="px-6 py-3 bg-calc-green text-calc-white rounded-lg font-bold hover:bg-calc-darkGreen transition-colors shadow-sm"
        >
          {showTable ? "Hide 25-Year Cash Flow Table" : "View 25-Year Cash Flow Table"}
        </button>
      </div>

      {showTable && (
        <div className="w-full bg-calc-white rounded-xl border border-calc-lightGray overflow-hidden">
          <div className="max-h-96 overflow-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead className="bg-calc-green text-calc-white sticky top-0">
                <tr>
                  <th className="px-3 py-2.5 text-left">Year</th>
                  <th className="px-3 py-2.5 text-right">Gen (kWh)</th>
                  <th className="px-3 py-2.5 text-right">Tariff</th>
                  <th className="px-3 py-2.5 text-right">Annual Savings</th>
                  <th className="px-3 py-2.5 text-right">Cum. Net Cash Flow</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-calc-lightGray">
                {results.cashFlowSchedule.map((row) => (
                  <tr
                    key={row.year}
                    className={row.cumulativeNetCashFlow >= 0 ? "bg-emerald-50/40" : "hover:bg-gray-50"}
                  >
                    <td className="px-3 py-2 font-medium text-calc-black">Year {row.year}</td>
                    <td className="px-3 py-2 text-right">
                      {row.generationKwh.toLocaleString("en-IN")}
                    </td>
                    <td className="px-3 py-2 text-right">₹{row.tariff.toFixed(2)}</td>
                    <td className="px-3 py-2 text-right">{formatINR(row.annualSavings)}</td>
                    <td
                      className={`px-3 py-2 text-right font-semibold ${
                        row.cumulativeNetCashFlow >= 0 ? "text-calc-green" : "text-red-700"
                      }`}
                    >
                      {formatINR(row.cumulativeNetCashFlow)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <CustomCalculatorShell
      category="construction"
      calculator="solar-panel-savings"
      config={config}
      leftPanel={leftPanel}
      rightPanel={rightPanel}
    >
      <Content />
    </CustomCalculatorShell>
  );
}
