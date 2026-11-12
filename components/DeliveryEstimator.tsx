"use client";

import React, { useState } from "react";
import { Truck, MapPin, Anchor, CheckCircle2, AlertTriangle, HelpCircle, HardHat } from "lucide-react";

export function DeliveryEstimator() {
  const [zipCode, setZipCode] = useState("98101");
  const [distanceMiles, setDistanceMiles] = useState(480);
  const [foundation, setFoundation] = useState("helical");
  const [craneAccess, setCraneAccess] = useState("standard");
  const [roadType, setRoadType] = useState("paved");

  // Transportation calculations: Base logistics ($3,200) + $6.50/mile oversize heavy haul permit
  const transportCost = Math.round(3200 + distanceMiles * 6.8);
  const foundationCost =
    foundation === "helical" ? 8500 : foundation === "slab" ? 14000 : foundation === "stemwall" ? 11500 : 3500;
  const craneCost =
    craneAccess === "standard" ? 3800 : craneAccess === "longreach" ? 7500 : 1800;
  const permitEstimate = 1250;

  const totalLogisticsCost = transportCost + craneCost + permitEstimate;

  const handleZipChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setZipCode(val);
    // Rough distance simulation based on zip code hash
    if (val.length >= 5) {
      const num = parseInt(val.replace(/\D/g, "")) || 50000;
      const simMiles = Math.min(2400, Math.max(80, Math.round((num % 900) * 2.2 + 150)));
      setDistanceMiles(simMiles);
    }
  };

  return (
    <section id="delivery" className="py-10 md:py-14 border-t border-neutral-800 bg-[#0b0d12]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-400 border border-amber-500/20 mb-2">
              <Truck className="h-3.5 w-3.5" />
              <span>Nationwide Heavy-Haul & Site Placement</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              60ft Delivery & Site Logistics
            </h2>
            <p className="mt-1.5 text-neutral-400 max-w-2xl text-xs sm:text-sm">
              A 60-foot architectural residence requires precision transport and placement. Calculate freight, pilot escorts, crane rigging, and foundation engineering for your parcel.
            </p>
          </div>

          <div className="rounded-xl border border-neutral-800 bg-neutral-900/90 p-3 sm:p-4">
            <span className="text-[11px] uppercase text-neutral-400 block tracking-wider">Est. Logistics & Crane Rigging</span>
            <span className="text-xl sm:text-2xl font-extrabold text-amber-400">
              ${totalLogisticsCost.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 rounded-xl border border-neutral-800 bg-neutral-950/70 p-4 sm:p-5 space-y-4">
            {/* Step 1: Destination */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                1. Delivery ZIP Code / Postal Region
              </label>
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <MapPin className="absolute left-3.5 top-3 h-4 w-4 text-neutral-500" />
                  <input
                    type="text"
                    value={zipCode}
                    onChange={handleZipChange}
                    maxLength={10}
                    placeholder="Enter 5-digit ZIP"
                    className="w-full rounded-xl border border-neutral-700 bg-neutral-900/90 pl-10 pr-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
                <div className="rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-2.5 text-xs text-neutral-300 flex items-center gap-2">
                  <span className="font-mono text-amber-400 font-semibold">{distanceMiles} Miles</span>
                  <span className="text-neutral-500">from factory hub</span>
                </div>
              </div>
            </div>

            {/* Step 2: Foundation Engineering Type */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                2. Foundation Engineering System
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    id: "helical",
                    name: "Helical Screw Piles (Recommended)",
                    cost: "$8,500 (avg)",
                    desc: "Minimal ground disturbance, installs in 1 day, ideal for slopes or rocky terrain.",
                  },
                  {
                    id: "slab",
                    name: "Engineered Monolithic Slab",
                    cost: "$14,000 (avg)",
                    desc: "Full slab foundation with integrated radiant heating loops and perimeter insulation.",
                  },
                  {
                    id: "stemwall",
                    name: "Perimeter Concrete Stem Wall",
                    cost: "$11,500 (avg)",
                    desc: "Provides crawlspace access for underfloor plumbing and winter insulation skirts.",
                  },
                  {
                    id: "chassis",
                    name: "Triple-Axle Heavy Mobile Chassis",
                    cost: "$3,500",
                    desc: "Removable or permanent heavy-duty multi-axle chassis for mobile registration (IRC App Q).",
                  },
                ].map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setFoundation(item.id)}
                    className={`cursor-pointer rounded-xl border p-3.5 transition-all ${
                      foundation === item.id
                        ? "border-amber-500 bg-amber-500/10 ring-1 ring-amber-500/50"
                        : "border-neutral-800 bg-neutral-900/50 hover:border-neutral-700"
                    }`}
                  >
                    <div className="flex justify-between text-xs font-semibold text-white mb-1">
                      <span>{item.name}</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">{item.desc}</p>
                    <span className="mt-2 block text-[10px] font-mono text-amber-400">{item.cost}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 3: Crane & Rigging Access */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                3. Site Crane & Unloading Requirements
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    id: "standard",
                    name: "50-Ton Crane Lift",
                    desc: "Standard residential drop (within 40ft of truck pad)",
                    cost: "$3,800",
                  },
                  {
                    id: "longreach",
                    name: "100-Ton Long Reach Crane",
                    desc: "Over tall tree canopy or steep lakeside bank (80ft reach)",
                    cost: "$7,500",
                  },
                  {
                    id: "rolloff",
                    name: "Hydraulic Roll-Off System",
                    desc: "Direct ground placement where crane is restricted",
                    cost: "$1,800",
                  },
                ].map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setCraneAccess(item.id)}
                    className={`cursor-pointer rounded-xl border p-3 transition-all ${
                      craneAccess === item.id
                        ? "border-amber-500 bg-amber-500/10 ring-1 ring-amber-500/50"
                        : "border-neutral-800 bg-neutral-900/50 hover:border-neutral-700"
                    }`}
                  >
                    <div className="text-xs font-semibold text-white mb-1">{item.name}</div>
                    <p className="text-[10px] text-neutral-400">{item.desc}</p>
                    <span className="mt-2 block text-[10px] font-mono text-amber-400">{item.cost}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Logistics Breakdown Card */}
          <div className="lg:col-span-5 rounded-xl border border-neutral-800 bg-neutral-950/80 p-4 sm:p-5 space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <HardHat className="h-5 w-5 text-amber-400" />
              Delivery Cost Breakdown
            </h3>

            <div className="space-y-3 text-xs border-b border-neutral-800 pb-4">
              <div className="flex justify-between text-neutral-300">
                <span>Heavy-Haul Freight ({distanceMiles} miles @ $6.80/mi)</span>
                <span className="font-mono text-white">${transportCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-neutral-300">
                <span>Oversize Load Highway Permits & Pilot Escort Cars</span>
                <span className="font-mono text-white">${permitEstimate.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-neutral-300">
                <span>Certified Rigging Crew & Crane Placement</span>
                <span className="font-mono text-white">${craneCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-neutral-300">
                <span>Estimated Foundation Prep (Payable to local contractor)</span>
                <span className="font-mono text-neutral-400">~${foundationCost.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs uppercase text-neutral-400">Total Turnkey Freight & Setting</span>
                <div className="text-2xl font-bold text-amber-400">${totalLogisticsCost.toLocaleString()}</div>
              </div>
              <div className="rounded-lg bg-neutral-900 border border-neutral-800 px-3 py-1.5 text-[11px] font-mono text-neutral-300">
                1-Day On-Site Set
              </div>
            </div>

            {/* Site Feasibility Checklist */}
            <div className="bg-neutral-900/60 rounded-xl p-4 border border-neutral-800">
              <div className="text-xs font-semibold text-neutral-200 mb-2">
                Site Delivery Feasibility Checklist:
              </div>
              <ul className="space-y-2 text-[11px] text-neutral-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>14ft minimum overhead tree branch / wire clearance</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>65ft straight staging pad for transport semi-trailer</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>Soil bearing capacity test (min 2,000 psf)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>Utility stub-in (septic/sewer, 200A electric, potable water)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
