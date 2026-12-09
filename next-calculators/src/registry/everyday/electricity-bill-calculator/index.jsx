"use client";

import { useMemo, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Plus, Trash2 } from "lucide-react";
import CustomCalculatorShell from "@/components/calculator/CustomCalculatorShell";
import {
  APPLIANCE_PRESETS,
  DEFAULT_SLABS,
  calculateElectricityBill,
} from "./logic";
import Content from "./content";

const COLORS = ["#15803d", "#f97316", "#3b82f6", "#8b5cf6", "#eab308", "#ec4899", "#06b6d4"];

const formatINR = (val) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(val || 0);

export default function ElectricityBillCalculator({ config }) {
  const [appliances, setAppliances] = useState([
    { id: "a1", preset: "split_ac", name: "Split AC (1.5 Ton)", power: 1200, unit: "W", qty: 1, hours: 7, days: 30 },
    { id: "a2", preset: "fridge", name: "Refrigerator", power: 180, unit: "W", qty: 1, hours: 12, days: 30 },
    { id: "a3", preset: "ceiling_fan", name: "Ceiling Fans", power: 75, unit: "W", qty: 3, hours: 12, days: 30 },
    { id: "a4", preset: "led_bulb", name: "LED Bulbs (9W)", power: 9, unit: "W", qty: 8, hours: 6, days: 30 },
    { id: "a5", preset: "geyser", name: "Water Heater / Geyser", power: 2, unit: "kW", qty: 1, hours: 0.75, days: 30 },
  ]);

  const [tariffMode, setTariffMode] = useState("slab");
  const [flatRate, setFlatRate] = useState(7.0);
  const [slabs, setSlabs] = useState(DEFAULT_SLABS);
  const [fixedCharge, setFixedCharge] = useState(150);
  const [taxPercent, setTaxPercent] = useState(5);

  const results = useMemo(
    () =>
      calculateElectricityBill({
        appliances,
        tariffMode,
        flatRate,
        slabs,
        fixedCharge,
        taxPercent,
      }),
    [appliances, tariffMode, flatRate, slabs, fixedCharge, taxPercent]
  );

  const handlePresetChange = (id, presetId) => {
    const preset = APPLIANCE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setAppliances((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              preset: presetId,
              name: preset.name,
              power: preset.watts,
              unit: "W",
              qty: preset.qty,
              hours: preset.hours,
              days: preset.days,
            }
          : row
      )
    );
  };

  const updateAppliance = (id, field, value) => {
    setAppliances((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const addAppliance = () => {
    setAppliances((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        preset: "custom",
        name: "Custom Appliance",
        power: 150,
        unit: "W",
        qty: 1,
        hours: 4,
        days: 30,
      },
    ]);
  };

  const removeAppliance = (id) => {
    setAppliances((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const updateSlab = (id, field, value) => {
    setSlabs((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value === "" ? "" : Number(value) } : s))
    );
  };

  const chartData = results.appliances
    .filter((a) => a.monthlyKwh > 0)
    .map((a) => ({
      name: a.name,
      value: Number(a.monthlyKwh.toFixed(1)),
    }));

  const leftPanel = (
    <div className="space-y-6">
      {/* Dynamic Appliances Builder */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-calc-black text-base sm:text-lg">
            1. Home Appliances &amp; Usage
          </h2>
          <button
            type="button"
            onClick={addAppliance}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-calc-green text-calc-white text-xs sm:text-sm font-semibold rounded-lg hover:bg-calc-darkGreen transition-colors"
          >
            <Plus size={16} />
            Add Appliance
          </button>
        </div>

        <div className="space-y-3">
          {appliances.map((row, idx) => (
            <div
              key={row.id}
              className="p-3.5 rounded-xl border border-calc-lightGray bg-gray-50/70 space-y-3"
            >
              <div className="flex flex-wrap items-center gap-2 justify-between">
                <select
                  value={row.preset}
                  onChange={(e) => handlePresetChange(row.id, e.target.value)}
                  className="flex-1 min-w-[160px] bg-white border border-calc-lightGray rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold text-calc-black focus:outline-none focus:ring-2 focus:ring-calc-green"
                  aria-label={`Preset for appliance ${idx + 1}`}
                >
                  {APPLIANCE_PRESETS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={row.name}
                  onChange={(e) => updateAppliance(row.id, "name", e.target.value)}
                  placeholder="Appliance name"
                  className="flex-1 min-w-[130px] bg-white border border-calc-lightGray rounded-lg px-3 py-2 text-xs sm:text-sm font-medium text-calc-black focus:outline-none focus:ring-2 focus:ring-calc-green"
                />
                {appliances.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeAppliance(row.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    aria-label="Remove appliance"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-calc-gray block mb-1">
                    Power Rating
                  </label>
                  <div className="flex items-center bg-white border border-calc-lightGray rounded-lg overflow-hidden">
                    <input
                      type="number"
                      min={0}
                      step="any"
                      value={row.power}
                      onChange={(e) => updateAppliance(row.id, "power", e.target.value)}
                      className="w-full px-2 py-1.5 text-xs sm:text-sm font-bold text-calc-black focus:outline-none"
                    />
                    <select
                      value={row.unit}
                      onChange={(e) => updateAppliance(row.id, "unit", e.target.value)}
                      className="bg-calc-green/10 text-calc-green font-bold text-xs px-1.5 py-1.5 focus:outline-none"
                    >
                      <option value="W">W</option>
                      <option value="kW">kW</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-calc-gray block mb-1">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={500}
                    value={row.qty}
                    onChange={(e) => updateAppliance(row.id, "qty", e.target.value)}
                    className="w-full bg-white border border-calc-lightGray rounded-lg px-2.5 py-1.5 text-xs sm:text-sm font-bold text-calc-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-calc-gray block mb-1">
                    Hours / Day
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={24}
                    step="0.25"
                    value={row.hours}
                    onChange={(e) => updateAppliance(row.id, "hours", e.target.value)}
                    className="w-full bg-white border border-calc-lightGray rounded-lg px-2.5 py-1.5 text-xs sm:text-sm font-bold text-calc-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-calc-gray block mb-1">
                    Days / Month
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={31}
                    value={row.days}
                    onChange={(e) => updateAppliance(row.id, "days", e.target.value)}
                    className="w-full bg-white border border-calc-lightGray rounded-lg px-2.5 py-1.5 text-xs sm:text-sm font-bold text-calc-black focus:outline-none"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tariff Mode */}
      <div className="pt-2 border-t border-calc-lightGray space-y-4">
        <h2 className="font-bold text-calc-black text-base sm:text-lg">
          2. Utility Tariff, Fixed Charge &amp; Tax
        </h2>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setTariffMode("slab")}
            className={`px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-colors ${
              tariffMode === "slab"
                ? "bg-calc-green text-calc-white border-calc-green"
                : "bg-gray-50 text-calc-black border-calc-lightGray hover:bg-calc-green/10"
            }`}
          >
            Progressive Slab Rates
          </button>
          <button
            type="button"
            onClick={() => setTariffMode("flat")}
            className={`px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-colors ${
              tariffMode === "flat"
                ? "bg-calc-green text-calc-white border-calc-green"
                : "bg-gray-50 text-calc-black border-calc-lightGray hover:bg-calc-green/10"
            }`}
          >
            Flat Rate per kWh
          </button>
        </div>

        {tariffMode === "flat" ? (
          <div>
            <label className="font-semibold text-calc-black text-sm block mb-2">
              Flat Tariff Rate (₹ per kWh / Unit)
            </label>
            <input
              type="number"
              min={0}
              step="0.1"
              value={flatRate}
              onChange={(e) => setFlatRate(e.target.value)}
              className="w-full bg-calc-green/10 border border-calc-green/20 rounded-lg px-4 py-2.5 text-calc-black font-bold focus:outline-none focus:ring-2 focus:ring-calc-green"
            />
          </div>
        ) : (
          <div className="space-y-2 bg-gray-50 p-3.5 rounded-xl border border-calc-lightGray">
            <p className="text-xs text-calc-gray font-medium mb-2">
              Configure slab span (units in tier) and rate per kWh:
            </p>
            {slabs.map((slab, idx) => {
              const isLast = idx === slabs.length - 1;
              return (
                <div key={slab.id} className="grid grid-cols-2 gap-2 items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-calc-black w-14">
                      Tier {idx + 1}:
                    </span>
                    {isLast ? (
                      <span className="text-xs text-calc-gray font-medium">
                        All remaining units
                      </span>
                    ) : (
                      <div className="flex items-center bg-white border border-calc-lightGray rounded-lg px-2 py-1 flex-1">
                        <input
                          type="number"
                          min={1}
                          value={slab.limitUnits}
                          onChange={(e) => updateSlab(slab.id, "limitUnits", e.target.value)}
                          className="w-full text-xs font-bold text-calc-black focus:outline-none"
                        />
                        <span className="text-[11px] text-calc-gray ml-1">kWh</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center bg-white border border-calc-lightGray rounded-lg px-2 py-1">
                    <span className="text-xs text-calc-green font-bold mr-1">₹</span>
                    <input
                      type="number"
                      min={0}
                      step="0.1"
                      value={slab.rate}
                      onChange={(e) => updateSlab(slab.id, "rate", e.target.value)}
                      className="w-full text-xs font-bold text-calc-black focus:outline-none"
                    />
                    <span className="text-[11px] text-calc-gray ml-1">/kWh</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-semibold text-calc-black text-sm block mb-2">
              Fixed Monthly Charge (₹)
            </label>
            <input
              type="number"
              min={0}
              value={fixedCharge}
              onChange={(e) => setFixedCharge(e.target.value)}
              className="w-full bg-calc-green/10 border border-calc-green/20 rounded-lg px-4 py-2.5 text-calc-black font-bold focus:outline-none focus:ring-2 focus:ring-calc-green"
            />
          </div>
          <div>
            <label className="font-semibold text-calc-black text-sm block mb-2">
              Electricity Tax / Duty (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              step="0.5"
              value={taxPercent}
              onChange={(e) => setTaxPercent(e.target.value)}
              className="w-full bg-calc-green/10 border border-calc-green/20 rounded-lg px-4 py-2.5 text-calc-black font-bold focus:outline-none focus:ring-2 focus:ring-calc-green"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const rightPanel = (
    <div className="w-full space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2 bg-calc-green text-calc-white p-5 rounded-xl shadow-md text-center">
          <p className="text-sm opacity-90 mb-1">Estimated Monthly Electricity Bill</p>
          <p className="text-2xl sm:text-3xl font-bold">{formatINR(results.monthlyBill)}</p>
          <p className="text-xs opacity-90 mt-1">
            Estimated Annual Bill: {formatINR(results.annualBill)} | Blended Rate:{" "}
            ₹{results.effectiveRatePerKwh.toFixed(2)}/kWh
          </p>
        </div>

        <div className="bg-calc-white border border-calc-lightGray p-4 rounded-xl text-center">
          <p className="text-xs text-calc-gray mb-1">Monthly Consumption</p>
          <p className="text-lg font-bold text-calc-black">
            {results.totalMonthlyKwh.toFixed(1)} kWh
          </p>
          <p className="text-xs text-calc-gray mt-0.5">
            {results.totalDailyKwh.toFixed(2)} kWh/day avg
          </p>
        </div>

        <div className="bg-calc-white border border-calc-lightGray p-4 rounded-xl text-center">
          <p className="text-xs text-calc-gray mb-1">Annual Consumption</p>
          <p className="text-lg font-bold text-calc-black">
            {Math.round(results.totalAnnualKwh).toLocaleString("en-IN")} kWh
          </p>
          <p className="text-xs text-calc-gray mt-0.5">1 kWh = 1 Electricity Unit</p>
        </div>

        <div className="bg-calc-white border border-calc-lightGray p-4 rounded-xl text-center">
          <p className="text-xs text-calc-gray mb-1">Energy Charge</p>
          <p className="text-lg font-bold text-calc-black">{formatINR(results.energyCharge)}</p>
        </div>

        <div className="bg-calc-white border border-calc-lightGray p-4 rounded-xl text-center">
          <p className="text-xs text-calc-gray mb-1">Fixed + Tax/Duty ({taxPercent}%)</p>
          <p className="text-lg font-bold text-calc-black">
            {formatINR(results.fixedCharge + results.taxAmount)}
          </p>
          <p className="text-xs text-calc-gray mt-0.5">
            Fixed {formatINR(results.fixedCharge)} + Tax {formatINR(results.taxAmount)}
          </p>
        </div>
      </div>

      {/* Pie Chart */}
      {chartData.length > 0 && (
        <div className="w-full min-w-0">
          <ResponsiveContainer width="100%" height={256} minWidth={0}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={2}
                dataKey="value"
              >
                {chartData.map((entry, idx) => (
                  <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(val) => `${val} kWh/mo`} />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Per-Appliance Breakdown */}
      <div className="bg-calc-white rounded-xl border border-calc-lightGray overflow-hidden shadow-sm">
        <div className="px-4 py-3 bg-gray-50 border-b border-calc-lightGray font-bold text-sm text-calc-black">
          Per-Appliance Usage &amp; Cost Breakdown
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead className="bg-calc-green text-calc-white">
              <tr>
                <th className="px-3 py-2.5 text-left">Appliance</th>
                <th className="px-3 py-2.5 text-right">Monthly kWh</th>
                <th className="px-3 py-2.5 text-right">Share</th>
                <th className="px-3 py-2.5 text-right">Est. Bill Share</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-calc-lightGray">
              {results.appliances.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-3 py-2.5 font-medium text-calc-black">
                    {item.name} ({item.qty}&times;)
                  </td>
                  <td className="px-3 py-2.5 text-right">{item.monthlyKwh.toFixed(1)}</td>
                  <td className="px-3 py-2.5 text-right">{item.sharePercent.toFixed(1)}%</td>
                  <td className="px-3 py-2.5 text-right font-semibold text-calc-green">
                    {formatINR(item.estTotalCostShare)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slab / Tariff Breakdown */}
      {results.slabBreakdown.length > 0 && (
        <div className="bg-calc-white rounded-xl border border-calc-lightGray overflow-hidden shadow-sm">
          <div className="px-4 py-3 bg-gray-50 border-b border-calc-lightGray font-bold text-sm text-calc-black">
            Tariff Tier Calculation
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="px-3 py-2 text-left">Slab / Tier</th>
                  <th className="px-3 py-2 text-right">Units</th>
                  <th className="px-3 py-2 text-right">Rate</th>
                  <th className="px-3 py-2 text-right">Energy Charge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-calc-lightGray">
                {results.slabBreakdown.map((row, idx) => (
                  <tr key={idx}>
                    <td className="px-3 py-2 font-medium">{row.label}</td>
                    <td className="px-3 py-2 text-right">{row.units.toFixed(1)}</td>
                    <td className="px-3 py-2 text-right">₹{row.rate.toFixed(2)}</td>
                    <td className="px-3 py-2 text-right font-semibold">
                      {formatINR(row.amount)}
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
      category="everyday"
      calculator="electricity-bill-calculator"
      config={config}
      leftPanel={leftPanel}
      rightPanel={rightPanel}
    >
      <Content />
    </CustomCalculatorShell>
  );
}
