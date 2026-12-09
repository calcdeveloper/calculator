"use client";

import { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import CustomCalculatorShell from "@/components/calculator/CustomCalculatorShell";
import { calculateHomeLoanPrepayment } from "./logic";
import Content from "./content";

const formatINR = (val) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val || 0);

const formatDuration = (months) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (y === 0) return `${m} mo`;
  if (m === 0) return `${y} yr`;
  return `${y} yr ${m} mo`;
};

export default function HomeLoanPrepaymentCalculator({ config }) {
  const [inputs, setInputs] = useState({
    principal: 4500000,
    annualRate: 8.5,
    tenureYears: 18,
    tenureMonths: 0,
    prepaymentAmount: 300000,
    prepaymentType: "one_time",
    startMonth: 12,
    impactMode: "reduce_tenure",
  });

  const [showSchedule, setShowSchedule] = useState(false);

  const results = useMemo(() => calculateHomeLoanPrepayment(inputs), [inputs]);

  const updateField = (field, raw, min = 0, max = Infinity) => {
    if (raw === "") {
      setInputs((prev) => ({ ...prev, [field]: "" }));
      return;
    }
    const num = Number(raw);
    if (!Number.isNaN(num)) {
      setInputs((prev) => ({ ...prev, [field]: Math.max(min, Math.min(max, num)) }));
    }
  };

  const handleDownloadPDF = () => {
    if (!results?.schedule?.length) return;
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Home Loan Prepayment Schedule", 14, 18);
    doc.setFontSize(10);
    doc.text(
      `Principal: Rs. ${results.principal.toLocaleString("en-IN")} | Interest Saved: Rs. ${results.interestSaved.toLocaleString("en-IN")} | Revised Tenure: ${formatDuration(results.newMonths)}`,
      14,
      26
    );
    autoTable(doc, {
      startY: 32,
      head: [["Month", "EMI (Rs.)", "Principal", "Interest", "Prepayment", "Closing Balance"]],
      body: results.schedule.map((row) => [
        row.month,
        row.emi.toLocaleString("en-IN"),
        row.principal.toLocaleString("en-IN"),
        row.interest.toLocaleString("en-IN"),
        row.prepayment.toLocaleString("en-IN"),
        row.balance.toLocaleString("en-IN"),
      ]),
      theme: "striped",
      headStyles: { fillColor: [21, 128, 61] },
    });
    doc.save("home-loan-prepayment-schedule.pdf");
  };

  const chartData = results
    ? [
        {
          name: "Without Prepayment",
          Principal: results.principal,
          Interest: results.originalTotalInterest,
        },
        {
          name: "With Prepayment",
          Principal: results.principal,
          Interest: results.newTotalInterest,
        },
      ]
    : [];

  const leftPanel = (
    <div className="space-y-6">
      {/* Remaining Principal */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="font-semibold text-calc-black text-sm sm:text-base">
            Remaining Loan Principal
          </label>
          <div className="flex items-center bg-calc-green/10 rounded-lg px-3 py-1.5 border border-calc-green/20">
            <span className="text-calc-green font-bold mr-1">₹</span>
            <input
              type="number"
              value={inputs.principal}
              onChange={(e) => updateField("principal", e.target.value, 0, 500000000)}
              className="bg-transparent text-calc-green font-bold focus:outline-none w-28 text-right"
            />
          </div>
        </div>
        <input
          type="range"
          min={100000}
          max={Math.max(20000000, Number(inputs.principal) || 0)}
          step={50000}
          value={Number(inputs.principal) || 0}
          onChange={(e) => updateField("principal", e.target.value)}
          className="w-full h-2 bg-calc-lightGray rounded-lg appearance-none cursor-pointer accent-calc-green"
        />
      </div>

      {/* Annual Interest Rate */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="font-semibold text-calc-black text-sm sm:text-base">
            Annual Interest Rate (%)
          </label>
          <div className="flex items-center bg-calc-green/10 rounded-lg px-3 py-1.5 border border-calc-green/20">
            <input
              type="number"
              step="0.05"
              value={inputs.annualRate}
              onChange={(e) => updateField("annualRate", e.target.value, 0, 30)}
              className="bg-transparent text-calc-green font-bold focus:outline-none w-20 text-right"
            />
            <span className="text-calc-green font-bold ml-1">%</span>
          </div>
        </div>
        <input
          type="range"
          min={4}
          max={16}
          step={0.1}
          value={Number(inputs.annualRate) || 0}
          onChange={(e) => updateField("annualRate", e.target.value)}
          className="w-full h-2 bg-calc-lightGray rounded-lg appearance-none cursor-pointer accent-calc-green"
        />
      </div>

      {/* Remaining Tenure (Years + Months) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="font-semibold text-calc-black text-sm block mb-2">
            Remaining Tenure (Years)
          </label>
          <input
            type="number"
            min={0}
            max={40}
            value={inputs.tenureYears}
            onChange={(e) => updateField("tenureYears", e.target.value, 0, 40)}
            className="w-full bg-calc-green/10 border border-calc-green/20 rounded-lg px-4 py-2.5 text-calc-black font-bold focus:outline-none focus:ring-2 focus:ring-calc-green"
          />
        </div>
        <div>
          <label className="font-semibold text-calc-black text-sm block mb-2">
            Additional Months (0–11)
          </label>
          <input
            type="number"
            min={0}
            max={11}
            value={inputs.tenureMonths}
            onChange={(e) => updateField("tenureMonths", e.target.value, 0, 11)}
            className="w-full bg-calc-green/10 border border-calc-green/20 rounded-lg px-4 py-2.5 text-calc-black font-bold focus:outline-none focus:ring-2 focus:ring-calc-green"
          />
        </div>
      </div>

      {/* Prepayment Type */}
      <div>
        <label className="font-semibold text-calc-black text-sm sm:text-base block mb-2">
          Prepayment Frequency
        </label>
        <div className="grid grid-cols-3 gap-2">
          {[
            { value: "one_time", label: "One-Time" },
            { value: "monthly", label: "Monthly Extra" },
            { value: "annual", label: "Annual Extra" },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setInputs((p) => ({ ...p, prepaymentType: opt.value }))}
              className={`px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-colors ${
                inputs.prepaymentType === opt.value
                  ? "bg-calc-green text-calc-white border-calc-green"
                  : "bg-calc-lightGray/20 text-calc-black border-calc-lightGray hover:bg-calc-green/10"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Prepayment Amount */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="font-semibold text-calc-black text-sm sm:text-base">
            {inputs.prepaymentType === "monthly"
              ? "Extra Monthly Prepayment"
              : inputs.prepaymentType === "annual"
              ? "Annual Prepayment Amount"
              : "One-Time Lump Sum Prepayment"}
          </label>
          <div className="flex items-center bg-calc-green/10 rounded-lg px-3 py-1.5 border border-calc-green/20">
            <span className="text-calc-green font-bold mr-1">₹</span>
            <input
              type="number"
              value={inputs.prepaymentAmount}
              onChange={(e) => updateField("prepaymentAmount", e.target.value, 0, 500000000)}
              className="bg-transparent text-calc-green font-bold focus:outline-none w-28 text-right"
            />
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={
            inputs.prepaymentType === "monthly"
              ? 200000
              : Math.max(2000000, Number(inputs.prepaymentAmount) || 0)
          }
          step={inputs.prepaymentType === "monthly" ? 1000 : 10000}
          value={Number(inputs.prepaymentAmount) || 0}
          onChange={(e) => updateField("prepaymentAmount", e.target.value)}
          className="w-full h-2 bg-calc-lightGray rounded-lg appearance-none cursor-pointer accent-calc-green"
        />
      </div>

      {/* Start Month & Impact Mode */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="font-semibold text-calc-black text-sm block mb-2">
            Start Prepayment at Month #
          </label>
          <input
            type="number"
            min={1}
            max={Math.max(1, (Number(inputs.tenureYears) || 0) * 12 + (Number(inputs.tenureMonths) || 0))}
            value={inputs.startMonth}
            onChange={(e) => updateField("startMonth", e.target.value, 1, 480)}
            className="w-full bg-calc-green/10 border border-calc-green/20 rounded-lg px-4 py-2.5 text-calc-black font-bold focus:outline-none focus:ring-2 focus:ring-calc-green"
          />
        </div>
        <div>
          <label className="font-semibold text-calc-black text-sm block mb-2">
            Prepayment Impact Mode
          </label>
          <select
            value={inputs.impactMode}
            onChange={(e) => setInputs((p) => ({ ...p, impactMode: e.target.value }))}
            className="w-full bg-calc-green/10 border border-calc-green/20 rounded-lg px-4 py-2.5 text-calc-black font-bold focus:outline-none focus:ring-2 focus:ring-calc-green"
          >
            <option value="reduce_tenure">Reduce Loan Tenure (Max Savings)</option>
            <option value="reduce_emi">Reduce Monthly EMI (Keep Tenure)</option>
          </select>
        </div>
      </div>
    </div>
  );

  const rightPanel = !results ? (
    <div className="text-calc-gray text-center font-medium my-auto min-h-[300px] flex items-center">
      Enter valid principal and remaining tenure to calculate prepayment savings.
    </div>
  ) : (
    <div className="w-full space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2 bg-calc-green text-calc-white p-5 rounded-xl shadow-md text-center">
          <p className="text-sm opacity-90 mb-1">Total Interest Saved</p>
          <p className="text-2xl sm:text-3xl font-bold">{formatINR(results.interestSaved)}</p>
          <p className="text-xs opacity-90 mt-1">
            {results.impactMode === "reduce_tenure"
              ? `Tenure reduced by ${formatDuration(results.monthsSaved)} (${results.interestSavedPercent}% interest cut)`
              : `EMI reduced by ${formatINR(results.emiReduction)}/month (${results.interestSavedPercent}% interest cut)`}
          </p>
        </div>

        <div className="bg-calc-white border border-calc-lightGray p-4 rounded-xl text-center">
          <p className="text-xs text-calc-gray mb-1">Revised Payoff Timeline</p>
          <p className="text-lg font-bold text-calc-black">{formatDuration(results.newMonths)}</p>
          <p className="text-xs text-calc-gray mt-0.5">
            vs. {formatDuration(results.originalMonths)} original
          </p>
        </div>

        <div className="bg-calc-white border border-calc-lightGray p-4 rounded-xl text-center">
          <p className="text-xs text-calc-gray mb-1">
            {results.impactMode === "reduce_emi" ? "Revised Monthly EMI" : "Monthly EMI (Unchanged)"}
          </p>
          <p className="text-lg font-bold text-calc-black">{formatINR(results.revisedEmi)}</p>
          <p className="text-xs text-calc-gray mt-0.5">
            Original: {formatINR(results.originalEmi)}
          </p>
        </div>

        <div className="bg-calc-white border border-calc-lightGray p-4 rounded-xl text-center">
          <p className="text-xs text-calc-gray mb-1">New Total Interest</p>
          <p className="text-lg font-bold text-calc-black">{formatINR(results.newTotalInterest)}</p>
        </div>

        <div className="bg-calc-white border border-calc-lightGray p-4 rounded-xl text-center">
          <p className="text-xs text-calc-gray mb-1">Total Prepayment Applied</p>
          <p className="text-lg font-bold text-calc-black">{formatINR(results.totalPrepaid)}</p>
        </div>
      </div>

      {/* Original vs New Cost Comparison Table */}
      <div className="bg-calc-white rounded-xl border border-calc-lightGray overflow-hidden shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-calc-green text-calc-white">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Comparison Metric</th>
              <th className="px-4 py-3 text-right font-semibold">Original</th>
              <th className="px-4 py-3 text-right font-semibold">With Prepayment</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-calc-lightGray">
            <tr>
              <td className="px-4 py-3 font-medium text-calc-black">Total Interest</td>
              <td className="px-4 py-3 text-right text-calc-gray">
                {formatINR(results.originalTotalInterest)}
              </td>
              <td className="px-4 py-3 text-right font-semibold text-calc-green">
                {formatINR(results.newTotalInterest)}
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium text-calc-black">Total Outflow (P + I)</td>
              <td className="px-4 py-3 text-right text-calc-gray">
                {formatINR(results.originalTotalCost)}
              </td>
              <td className="px-4 py-3 text-right font-semibold text-calc-black">
                {formatINR(results.newTotalCost)}
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium text-calc-black">Loan Payoff Duration</td>
              <td className="px-4 py-3 text-right text-calc-gray">
                {formatDuration(results.originalMonths)}
              </td>
              <td className="px-4 py-3 text-right font-semibold text-calc-black">
                {formatDuration(results.newMonths)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Chart */}
      <div className="w-full min-w-0">
        <ResponsiveContainer width="100%" height={256} minWidth={0}>
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis
              tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`}
              tick={{ fontSize: 12 }}
            />
            <Tooltip formatter={(val) => formatINR(val)} />
            <Legend />
            <Bar dataKey="Principal" stackId="a" fill="#15803d" />
            <Bar dataKey="Interest" stackId="a" fill="#f97316" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Schedule Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          type="button"
          onClick={() => setShowSchedule((s) => !s)}
          className="px-6 py-3 bg-calc-green text-calc-white rounded-lg font-bold hover:bg-calc-darkGreen transition-colors shadow-sm"
        >
          {showSchedule ? "Hide Prepayment Schedule" : "View Prepayment Schedule"}
        </button>
        <button
          type="button"
          onClick={handleDownloadPDF}
          className="px-6 py-3 bg-calc-black text-calc-white rounded-lg font-bold hover:bg-calc-gray transition-colors shadow-sm"
        >
          Download PDF
        </button>
      </div>

      {/* Schedule Table */}
      {showSchedule && (
        <div className="w-full bg-calc-white rounded-xl border border-calc-lightGray overflow-hidden">
          <div className="max-h-96 overflow-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead className="bg-calc-green text-calc-white sticky top-0">
                <tr>
                  <th className="px-3 py-2.5 text-left">Month</th>
                  <th className="px-3 py-2.5 text-right">Principal</th>
                  <th className="px-3 py-2.5 text-right">Interest</th>
                  <th className="px-3 py-2.5 text-right">Prepayment</th>
                  <th className="px-3 py-2.5 text-right">Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-calc-lightGray">
                {results.schedule.map((row) => (
                  <tr
                    key={row.month}
                    className={row.prepayment > 0 ? "bg-emerald-50/70" : "hover:bg-gray-50"}
                  >
                    <td className="px-3 py-2 font-medium text-calc-black">{row.month}</td>
                    <td className="px-3 py-2 text-right">{row.principal.toLocaleString("en-IN")}</td>
                    <td className="px-3 py-2 text-right">{row.interest.toLocaleString("en-IN")}</td>
                    <td className="px-3 py-2 text-right font-semibold text-calc-green">
                      {row.prepayment > 0 ? row.prepayment.toLocaleString("en-IN") : "-"}
                    </td>
                    <td className="px-3 py-2 text-right font-semibold">
                      {row.balance.toLocaleString("en-IN")}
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
      category="finance"
      calculator="home-loan-prepayment"
      config={config}
      leftPanel={leftPanel}
      rightPanel={rightPanel}
    >
      <Content />
    </CustomCalculatorShell>
  );
}
