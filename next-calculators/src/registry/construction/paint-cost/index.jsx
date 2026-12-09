"use client";

import { useMemo, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Plus, Trash2 } from "lucide-react";
import CustomCalculatorShell from "@/components/calculator/CustomCalculatorShell";
import { calculatePaintCost } from "./logic";
import Content from "./content";

const COLORS = ["#15803d", "#3b82f6", "#f97316"];

const formatINR = (val) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val || 0);

const makeRoom = (idx, unit) => ({
  id: `room-${Date.now()}-${idx}`,
  name: idx === 1 ? "Living Room" : idx === 2 ? "Master Bedroom" : `Room ${idx}`,
  length: unit === "m" ? 4.5 : 15,
  width: unit === "m" ? 3.6 : 12,
  height: unit === "m" ? 3.0 : 10,
  includeCeiling: true,
  doors: 1,
  doorWidth: unit === "m" ? 0.9 : 3,
  doorHeight: unit === "m" ? 2.1 : 7,
  windows: 2,
  windowWidth: unit === "m" ? 1.2 : 4,
  windowHeight: unit === "m" ? 1.2 : 4,
});

export default function PaintCostCalculator({ config }) {
  const [unit, setUnit] = useState("ft");
  const [rooms, setRooms] = useState([
    {
      id: "r1",
      name: "Living Room",
      length: 16,
      width: 12,
      height: 10,
      includeCeiling: true,
      doors: 1,
      doorWidth: 3,
      doorHeight: 7,
      windows: 2,
      windowWidth: 4,
      windowHeight: 4,
    },
    {
      id: "r2",
      name: "Master Bedroom",
      length: 13,
      width: 11,
      height: 10,
      includeCeiling: true,
      doors: 1,
      doorWidth: 3,
      doorHeight: 7,
      windows: 1,
      windowWidth: 4,
      windowHeight: 4,
    },
  ]);

  const [coats, setCoats] = useState(2);
  const [coverageRate, setCoverageRate] = useState(240); // 1-coat spread
  const [priceUnit, setPriceUnit] = useState("liter");
  const [paintPrice, setPaintPrice] = useState(450);

  const [includePrimer, setIncludePrimer] = useState(true);
  const [primerCoverage, setPrimerCoverage] = useState(110);
  const [primerPrice, setPrimerPrice] = useState(220);

  const [includeLabor, setIncludeLabor] = useState(true);
  const [laborRate, setLaborRate] = useState(18);

  const handleUnitSwitch = (nextUnit) => {
    if (nextUnit === unit) return;
    const conv = nextUnit === "m" ? 0.3048 : 1 / 0.3048;
    const areaConv = nextUnit === "m" ? 1 / 10.76391 : 10.76391;
    setUnit(nextUnit);
    setRooms((prev) =>
      prev.map((r) => ({
        ...r,
        length: Number((Number(r.length) * conv).toFixed(2)),
        width: Number((Number(r.width) * conv).toFixed(2)),
        height: Number((Number(r.height) * conv).toFixed(2)),
        doorWidth: Number((Number(r.doorWidth) * conv).toFixed(2)),
        doorHeight: Number((Number(r.doorHeight) * conv).toFixed(2)),
        windowWidth: Number((Number(r.windowWidth) * conv).toFixed(2)),
        windowHeight: Number((Number(r.windowHeight) * conv).toFixed(2)),
      }))
    );
    setCoverageRate((c) => Number((Number(c) * areaConv).toFixed(1)));
    setPrimerCoverage((c) => Number((Number(c) * areaConv).toFixed(1)));
    setLaborRate((l) => Number((Number(l) / areaConv).toFixed(1)));
  };

  const updateRoom = (id, field, val) => {
    setRooms((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: val } : r)));
  };

  const addRoom = () => {
    setRooms((prev) => [...prev, makeRoom(prev.length + 1, unit)]);
  };

  const removeRoom = (id) => {
    setRooms((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const results = useMemo(
    () =>
      calculatePaintCost({
        unit,
        rooms,
        coats,
        coverageRate,
        priceUnit,
        paintPrice,
        includePrimer,
        primerCoverage,
        primerPrice,
        includeLabor,
        laborRate,
      }),
    [
      unit,
      rooms,
      coats,
      coverageRate,
      priceUnit,
      paintPrice,
      includePrimer,
      primerCoverage,
      primerPrice,
      includeLabor,
      laborRate,
    ]
  );

  const chartData = [
    { name: "Paint Material", value: Math.round(results.paintCost) },
    ...(includePrimer ? [{ name: "Primer", value: Math.round(results.primerCost) }] : []),
    ...(includeLabor ? [{ name: "Labor Cost", value: Math.round(results.laborCost) }] : []),
  ].filter((d) => d.value > 0);

  const areaUnitLabel = unit === "m" ? "sq m" : "sq ft";
  const areaDisplayFactor = unit === "m" ? 1 / 10.7639104 : 1;

  const leftPanel = (
    <div className="space-y-6">
      {/* Measurement Unit */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-bold text-calc-black text-base">1. Room Dimensions</span>
        <div className="inline-flex rounded-lg border border-calc-lightGray overflow-hidden">
          <button
            type="button"
            onClick={() => handleUnitSwitch("ft")}
            className={`px-3 py-1.5 text-xs font-bold ${
              unit === "ft" ? "bg-calc-green text-white" : "bg-white text-calc-black"
            }`}
          >
            Feet (ft)
          </button>
          <button
            type="button"
            onClick={() => handleUnitSwitch("m")}
            className={`px-3 py-1.5 text-xs font-bold ${
              unit === "m" ? "bg-calc-green text-white" : "bg-white text-calc-black"
            }`}
          >
            Meters (m)
          </button>
        </div>
      </div>

      {/* Multi-Room List */}
      <div className="space-y-4">
        {rooms.map((room, idx) => (
          <div
            key={room.id}
            className="p-4 rounded-xl border border-calc-lightGray bg-gray-50/70 space-y-3"
          >
            <div className="flex items-center gap-2 justify-between">
              <input
                type="text"
                value={room.name}
                onChange={(e) => updateRoom(room.id, "name", e.target.value)}
                placeholder={`Room ${idx + 1}`}
                className="flex-1 bg-white border border-calc-lightGray rounded-lg px-3 py-1.5 text-sm font-bold text-calc-black focus:outline-none focus:ring-2 focus:ring-calc-green"
              />
              <label className="flex items-center gap-1.5 text-xs font-semibold text-calc-black cursor-pointer">
                <input
                  type="checkbox"
                  checked={room.includeCeiling}
                  onChange={(e) => updateRoom(room.id, "includeCeiling", e.target.checked)}
                  className="accent-calc-green w-4 h-4"
                />
                Ceiling
              </label>
              {rooms.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeRoom(room.id)}
                  className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                  aria-label="Remove room"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[11px] font-semibold text-calc-gray block mb-1">
                  Length ({unit})
                </label>
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={room.length}
                  onChange={(e) => updateRoom(room.id, "length", e.target.value)}
                  className="w-full bg-white border border-calc-lightGray rounded-lg px-2.5 py-1.5 text-sm font-bold"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-calc-gray block mb-1">
                  Width ({unit})
                </label>
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={room.width}
                  onChange={(e) => updateRoom(room.id, "width", e.target.value)}
                  className="w-full bg-white border border-calc-lightGray rounded-lg px-2.5 py-1.5 text-sm font-bold"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-calc-gray block mb-1">
                  Height ({unit})
                </label>
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={room.height}
                  onChange={(e) => updateRoom(room.id, "height", e.target.value)}
                  className="w-full bg-white border border-calc-lightGray rounded-lg px-2.5 py-1.5 text-sm font-bold"
                />
              </div>
            </div>

            {/* Doors & Windows */}
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 pt-1">
              <div className="sm:col-span-1">
                <label className="text-[10px] font-semibold text-calc-gray block mb-0.5">
                  Doors
                </label>
                <input
                  type="number"
                  min={0}
                  value={room.doors}
                  onChange={(e) => updateRoom(room.id, "doors", e.target.value)}
                  className="w-full bg-white border border-calc-lightGray rounded px-2 py-1 text-xs font-bold"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="text-[10px] font-semibold text-calc-gray block mb-0.5">
                  Door W ({unit})
                </label>
                <input
                  type="number"
                  min={0}
                  step="0.1"
                  value={room.doorWidth}
                  onChange={(e) => updateRoom(room.id, "doorWidth", e.target.value)}
                  className="w-full bg-white border border-calc-lightGray rounded px-2 py-1 text-xs font-bold"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="text-[10px] font-semibold text-calc-gray block mb-0.5">
                  Door H ({unit})
                </label>
                <input
                  type="number"
                  min={0}
                  step="0.1"
                  value={room.doorHeight}
                  onChange={(e) => updateRoom(room.id, "doorHeight", e.target.value)}
                  className="w-full bg-white border border-calc-lightGray rounded px-2 py-1 text-xs font-bold"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="text-[10px] font-semibold text-calc-gray block mb-0.5">
                  Windows
                </label>
                <input
                  type="number"
                  min={0}
                  value={room.windows}
                  onChange={(e) => updateRoom(room.id, "windows", e.target.value)}
                  className="w-full bg-white border border-calc-lightGray rounded px-2 py-1 text-xs font-bold"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="text-[10px] font-semibold text-calc-gray block mb-0.5">
                  Win W ({unit})
                </label>
                <input
                  type="number"
                  min={0}
                  step="0.1"
                  value={room.windowWidth}
                  onChange={(e) => updateRoom(room.id, "windowWidth", e.target.value)}
                  className="w-full bg-white border border-calc-lightGray rounded px-2 py-1 text-xs font-bold"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="text-[10px] font-semibold text-calc-gray block mb-0.5">
                  Win H ({unit})
                </label>
                <input
                  type="number"
                  min={0}
                  step="0.1"
                  value={room.windowHeight}
                  onChange={(e) => updateRoom(room.id, "windowHeight", e.target.value)}
                  className="w-full bg-white border border-calc-lightGray rounded px-2 py-1 text-xs font-bold"
                />
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addRoom}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 border-2 border-dashed border-calc-green/40 text-calc-green font-bold text-sm rounded-xl hover:bg-calc-green/5 transition-colors"
        >
          <Plus size={16} />
          Add Another Room
        </button>
      </div>

      {/* Paint, Primer & Labor */}
      <div className="pt-3 border-t border-calc-lightGray space-y-4">
        <h2 className="font-bold text-calc-black text-base">
          2. Coats, Coverage, Primer &amp; Labor
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-semibold text-calc-black text-xs sm:text-sm block mb-1.5">
              Number of Coats
            </label>
            <select
              value={coats}
              onChange={(e) => setCoats(Number(e.target.value))}
              className="w-full bg-calc-green/10 border border-calc-green/20 rounded-lg px-3 py-2.5 text-calc-black font-bold"
            >
              <option value={1}>1 Coat (Same-Shade Repaint)</option>
              <option value={2}>2 Coats (Standard Finish)</option>
              <option value={3}>3 Coats (Dark-to-Light Change)</option>
            </select>
          </div>
          <div>
            <label className="font-semibold text-calc-black text-xs sm:text-sm block mb-1.5">
              1-Coat Coverage ({areaUnitLabel}/L)
            </label>
            <input
              type="number"
              min={10}
              value={coverageRate}
              onChange={(e) => setCoverageRate(e.target.value)}
              className="w-full bg-calc-green/10 border border-calc-green/20 rounded-lg px-3 py-2.5 text-calc-black font-bold"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-semibold text-calc-black text-xs sm:text-sm block mb-1.5">
              Paint Price (₹)
            </label>
            <div className="flex items-center bg-calc-green/10 border border-calc-green/20 rounded-lg overflow-hidden">
              <input
                type="number"
                min={0}
                value={paintPrice}
                onChange={(e) => setPaintPrice(e.target.value)}
                className="w-full bg-transparent px-3 py-2.5 font-bold text-calc-black focus:outline-none"
              />
              <select
                value={priceUnit}
                onChange={(e) => setPriceUnit(e.target.value)}
                className="bg-calc-green/20 text-calc-green font-bold px-2 py-2.5 text-xs focus:outline-none"
              >
                <option value="liter">/ Liter</option>
                <option value="gallon">/ Gallon</option>
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="font-semibold text-calc-black text-xs sm:text-sm">
                Labor Rate (₹/{areaUnitLabel})
              </label>
              <input
                type="checkbox"
                checked={includeLabor}
                onChange={(e) => setIncludeLabor(e.target.checked)}
                className="accent-calc-green w-4 h-4"
              />
            </div>
            <input
              type="number"
              min={0}
              disabled={!includeLabor}
              value={laborRate}
              onChange={(e) => setLaborRate(e.target.value)}
              className="w-full bg-gray-50 border border-calc-lightGray rounded-lg px-3 py-2.5 text-calc-black font-bold disabled:opacity-50"
            />
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-gray-50 border border-calc-lightGray space-y-2">
          <label className="flex items-center gap-2 font-semibold text-sm text-calc-black cursor-pointer">
            <input
              type="checkbox"
              checked={includePrimer}
              onChange={(e) => setIncludePrimer(e.target.checked)}
              className="accent-calc-green w-4 h-4"
            />
            Include 1 Coat Wall Primer
          </label>
          {includePrimer && (
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="text-[11px] font-semibold text-calc-gray block mb-1">
                  Primer Coverage ({areaUnitLabel}/L)
                </label>
                <input
                  type="number"
                  min={10}
                  value={primerCoverage}
                  onChange={(e) => setPrimerCoverage(e.target.value)}
                  className="w-full bg-white border border-calc-lightGray rounded-lg px-2.5 py-1.5 text-sm font-bold"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-calc-gray block mb-1">
                  Primer Price (₹/L)
                </label>
                <input
                  type="number"
                  min={0}
                  value={primerPrice}
                  onChange={(e) => setPrimerPrice(e.target.value)}
                  className="w-full bg-white border border-calc-lightGray rounded-lg px-2.5 py-1.5 text-sm font-bold"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const rightPanel = (
    <div className="w-full space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2 bg-calc-green text-calc-white p-5 rounded-xl shadow-md text-center">
          <p className="text-sm opacity-90 mb-1">Estimated Grand Total Cost</p>
          <p className="text-2xl sm:text-3xl font-bold">{formatINR(results.grandTotalExact)}</p>
          <p className="text-xs opacity-90 mt-1">
            Retail Bucket Estimate ({results.paintPack.totalPackedLiters}L paint):{" "}
            {formatINR(results.grandTotalPacked)}
          </p>
        </div>

        <div className="bg-calc-white border border-calc-lightGray p-4 rounded-xl text-center">
          <p className="text-xs text-calc-gray mb-1">Paint Volume Needed</p>
          <p className="text-lg font-bold text-calc-black">
            {results.exactPaintLiters.toFixed(1)} L ({results.exactPaintGallons.toFixed(1)} gal)
          </p>
          <p className="text-xs text-calc-gray mt-0.5">
            Buy: {results.paintPack.buckets.map((b) => `${b.count}×${b.size}L`).join(" + ") || "0L"}
          </p>
        </div>

        <div className="bg-calc-white border border-calc-lightGray p-4 rounded-xl text-center">
          <p className="text-xs text-calc-gray mb-1">Net Paintable Area</p>
          <p className="text-lg font-bold text-calc-black">
            {(results.totalNetSqFt * areaDisplayFactor).toFixed(1)} {areaUnitLabel}
          </p>
          <p className="text-xs text-calc-gray mt-0.5">
            ({results.totalNetSqFt.toFixed(0)} sq ft / {results.totalNetSqM.toFixed(1)} sq m)
          </p>
        </div>

        <div className="bg-calc-white border border-calc-lightGray p-4 rounded-xl text-center">
          <p className="text-xs text-calc-gray mb-1">Paint + Primer Cost</p>
          <p className="text-lg font-bold text-calc-black">
            {formatINR(results.paintCost + results.primerCost)}
          </p>
          <p className="text-xs text-calc-gray mt-0.5">
            Paint {formatINR(results.paintCost)} | Primer {formatINR(results.primerCost)} (
            {results.exactPrimerLiters.toFixed(1)} L)
          </p>
        </div>

        <div className="bg-calc-white border border-calc-lightGray p-4 rounded-xl text-center">
          <p className="text-xs text-calc-gray mb-1">Estimated Labor Cost</p>
          <p className="text-lg font-bold text-calc-black">{formatINR(results.laborCost)}</p>
          <p className="text-xs text-calc-gray mt-0.5">
            Gross Wall {(results.totalGrossWallSqFt * areaDisplayFactor).toFixed(0)} + Ceiling{" "}
            {(results.totalCeilingSqFt * areaDisplayFactor).toFixed(0)} &minus; Openings{" "}
            {(results.totalDeductionSqFt * areaDisplayFactor).toFixed(0)} {areaUnitLabel}
          </p>
        </div>
      </div>

      {chartData.length > 0 && (
        <div className="w-full min-w-0">
          <ResponsiveContainer width="100%" height={240} minWidth={0}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={82}
                paddingAngle={2}
                dataKey="value"
              >
                {chartData.map((entry, idx) => (
                  <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(val) => formatINR(val)} />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Room-by-Room Breakdown */}
      <div className="bg-calc-white rounded-xl border border-calc-lightGray overflow-hidden shadow-sm">
        <div className="px-4 py-3 bg-gray-50 border-b border-calc-lightGray font-bold text-sm text-calc-black">
          Room-by-Room Area, Paint &amp; Budget Breakdown
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead className="bg-calc-green text-calc-white">
              <tr>
                <th className="px-3 py-2.5 text-left">Room</th>
                <th className="px-3 py-2.5 text-right">Net Area ({areaUnitLabel})</th>
                <th className="px-3 py-2.5 text-right">Paint (L)</th>
                <th className="px-3 py-2.5 text-right">Est. Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-calc-lightGray">
              {results.rooms.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-3 py-2.5 font-medium text-calc-black">{r.name}</td>
                  <td className="px-3 py-2.5 text-right">
                    {(r.netSqFt * areaDisplayFactor).toFixed(1)}
                  </td>
                  <td className="px-3 py-2.5 text-right">{r.paintLiters.toFixed(1)} L</td>
                  <td className="px-3 py-2.5 text-right font-semibold text-calc-green">
                    {formatINR(r.roomTotalCost)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <CustomCalculatorShell
      category="construction"
      calculator="paint-cost"
      config={config}
      leftPanel={leftPanel}
      rightPanel={rightPanel}
    >
      <Content />
    </CustomCalculatorShell>
  );
}
