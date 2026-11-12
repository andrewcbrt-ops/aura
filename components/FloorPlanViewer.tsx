"use client";

import React, { useState } from "react";
import { Maximize2, Layers, Bath, BedDouble, ChefHat, Tv, Flame, Shield, Compass } from "lucide-react";

export function FloorPlanViewer() {
  const [selectedRoom, setSelectedRoom] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"architectural" | "structural" | "mep">("architectural");

  const ROOMS = [
    {
      id: 0,
      name: "Master Sanctuary Suite",
      dimensions: "18' × 10' (180 sq.ft)",
      icon: BedDouble,
      description: "King bedroom with floor-to-ceiling panoramic pivot glass, acoustic wall panels, and built-in smoked oak wardrobes.",
      specs: [
        "Motorized Lutron blackout shades",
        "Concealed floating nightstands with wireless Qi chargers",
        "Architectural recessed cove LED ambient lighting (2700K)",
        "Direct private terrace sliding door access",
      ],
      offset: "0' to 18'",
    },
    {
      id: 1,
      name: "Luxury Spa Bath & Finnish Sauna",
      dimensions: "10' × 10' (100 sq.ft)",
      icon: Bath,
      description: "Monolithic quartz walk-in thermostatic rain shower, dual concrete vanity, Japanese soaking tub, and optional cedar sauna.",
      specs: [
        "Ceiling-recessed Hansgrohe Raindance showerhead",
        "Wall-hung Geberit bidet toilet with concealed in-wall cistern",
        "Harvia Cilindro 6.8kW electric Finnish sauna stove",
        "Heated anti-fog architectural mirrors",
      ],
      offset: "18' to 28'",
    },
    {
      id: 2,
      name: "Mechanical & Utility Core",
      dimensions: "6' × 10' (60 sq.ft)",
      icon: Shield,
      description: "Centralized acoustic-damped mechanical room housing ERV, solar inverters, filtration, and stacked laundry.",
      specs: [
        "Broan HRV/ERV fresh air continuous energy recovery ventilation",
        "200A main service panel + Victron Quattro inverter hub",
        "Stacked Bosch Series 8 heat pump washer/dryer",
        "3-stage sediment & UV water purification bank",
      ],
      offset: "28' to 34'",
    },
    {
      id: 3,
      name: "Gourmet Galley Kitchen",
      dimensions: "12' × 10' (120 sq.ft)",
      icon: ChefHat,
      description: "12-foot honed Dekton waterfall island with concealed induction cooktop, integrated Miele appliances, and touchless fixtures.",
      specs: [
        "Bora downdraft ventilation induction cooking",
        "Integrated panel-ready column refrigeration & wine column",
        "Soft-close matte charcoal handleless cabinetry",
        "Under-counter filtered sparkling/boiling water tap",
      ],
      offset: "34' to 46'",
    },
    {
      id: 4,
      name: "Panoramic Living Pavilion",
      dimensions: "14' × 10' (140 sq.ft)",
      icon: Tv,
      description: "Sunken lounge framed by 10ft high glass curtain walls on three sides, suspended bio-ethanol fireplace, and concealed AV.",
      specs: [
        "Floor-to-ceiling triple-glazed multi-slide patio door system",
        "Suspended rotating Cocoon bio-ethanol hearth",
        "Architectural micro-cement floor finish",
        "Flush ceiling in-wall Dolby Atmos audio integration",
      ],
      offset: "46' to 60'",
    },
  ];

  const current = ROOMS[selectedRoom];

  return (
    <section id="floorplan" className="py-10 md:py-14 border-t border-neutral-800 bg-[#090a0d]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-400 border border-amber-500/20 mb-2">
              <Compass className="h-3.5 w-3.5" />
              <span>Interactive 60-Foot Architectural Blueprint</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Space Engineered to the Millimeter
            </h2>
            <p className="mt-1.5 text-neutral-400 max-w-2xl text-xs sm:text-sm">
              60 feet of uninterrupted flow. Click any zone on the architectural CAD drawing below to inspect specifications, mechanical routing, and spatial layout.
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="flex rounded-lg bg-neutral-900 border border-neutral-800 p-1 self-start md:self-auto">
            <button
              onClick={() => setViewMode("architectural")}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
                viewMode === "architectural"
                  ? "bg-amber-500 text-neutral-950 font-semibold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Architectural CAD
            </button>
            <button
              onClick={() => setViewMode("structural")}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
                viewMode === "structural"
                  ? "bg-amber-500 text-neutral-950 font-semibold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Steel Framing
            </button>
            <button
              onClick={() => setViewMode("mep")}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
                viewMode === "mep"
                  ? "bg-amber-500 text-neutral-950 font-semibold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              MEP / Utilities
            </button>
          </div>
        </div>

        {/* CAD Floorplan Canvas */}
        <div className="rounded-xl border border-neutral-800 bg-[#0d1017] p-4 sm:p-5 shadow-2xl overflow-x-auto">
          {/* Blueprint Title Block */}
          <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 border-b border-neutral-800 pb-2 mb-3 min-w-[700px]">
            <div>PROJECT: AURA 60 MONOLITH // DWG NO: A-60-01 // REV: D</div>
            <div className="text-amber-400 font-semibold">VIEW: {viewMode.toUpperCase()} LEVEL 1</div>
            <div>OVERALL DIM: 60&apos;-0&quot; × 10&apos;-0&quot; // CEILING HT: 10&apos;-2&quot;</div>
          </div>

          {/* 60ft Floor Plan Interactive Layout */}
          <div className="min-w-[750px] relative py-4">
            {/* Top dimension ruler */}
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 mb-2 border-b border-dashed border-neutral-800 pb-1">
              <span>0&apos;-0&quot; [AFT]</span>
              <span>18&apos;-0&quot;</span>
              <span>28&apos;-0&quot;</span>
              <span>34&apos;-0&quot;</span>
              <span>46&apos;-0&quot;</span>
              <span>60&apos;-0&quot; [FWD]</span>
            </div>

            {/* The 5 Connected Architectural Zones */}
            <div className="grid grid-cols-12 gap-1.5 h-44 rounded-xl border-2 border-neutral-700 bg-neutral-950 p-2 shadow-inner">
              {/* Zone 1: Master Bedroom (Cols 1-4 = 18ft) */}
              <div
                onClick={() => setSelectedRoom(0)}
                className={`col-span-4 rounded-lg border-2 p-3 flex flex-col justify-between cursor-pointer transition-all ${
                  selectedRoom === 0
                    ? "border-amber-400 bg-amber-500/15 ring-2 ring-amber-400/30"
                    : "border-neutral-800 bg-neutral-900/60 hover:border-neutral-700 hover:bg-neutral-900"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-white flex items-center gap-1.5">
                    <BedDouble className="h-3.5 w-3.5 text-amber-400" />
                    Master Sanctuary
                  </span>
                  <span className="text-[9px] font-mono text-amber-300">18&apos; × 10&apos;</span>
                </div>
                <div className="my-auto flex items-center justify-center">
                  <div className="w-20 h-14 border border-dashed border-neutral-600 rounded flex items-center justify-center text-[9px] text-neutral-400">
                    KING MATTRESS
                  </div>
                </div>
                <div className="text-[9px] text-neutral-400 font-mono">
                  {viewMode === "mep" ? "ZONED MINI-SPLIT + FRESH AIR DUCT" : "PANORAMIC CURTAIN GLAZING"}
                </div>
              </div>

              {/* Zone 2: Spa Bath & Sauna (Cols 5-6 = 10ft) */}
              <div
                onClick={() => setSelectedRoom(1)}
                className={`col-span-2 rounded-lg border-2 p-3 flex flex-col justify-between cursor-pointer transition-all ${
                  selectedRoom === 1
                    ? "border-amber-400 bg-amber-500/15 ring-2 ring-amber-400/30"
                    : "border-neutral-800 bg-neutral-900/60 hover:border-neutral-700 hover:bg-neutral-900"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-white flex items-center gap-1">
                    <Bath className="h-3.5 w-3.5 text-amber-400" />
                    Spa Bath
                  </span>
                </div>
                <div className="my-auto flex flex-col items-center justify-center gap-1">
                  <div className="w-12 h-6 border border-neutral-600 rounded text-[8px] flex items-center justify-center text-neutral-400">
                    SOAK TUB
                  </div>
                  <div className="w-12 h-5 border border-amber-500/40 rounded text-[7px] flex items-center justify-center text-amber-300 bg-amber-500/10">
                    SAUNA
                  </div>
                </div>
                <div className="text-[8px] text-neutral-400 font-mono">10&apos; × 10&apos;</div>
              </div>

              {/* Zone 3: Mechanical & Utility Core (Col 7 = 6ft) */}
              <div
                onClick={() => setSelectedRoom(2)}
                className={`col-span-1 rounded-lg border-2 p-2 flex flex-col justify-between cursor-pointer transition-all ${
                  selectedRoom === 2
                    ? "border-amber-400 bg-amber-500/15 ring-2 ring-amber-400/30"
                    : "border-neutral-800 bg-neutral-900/60 hover:border-neutral-700 hover:bg-neutral-900"
                }`}
              >
                <div className="text-[9px] font-bold text-white flex items-center justify-center">
                  <Shield className="h-3 w-3 text-amber-400" />
                </div>
                <div className="my-auto text-center text-[8px] font-mono text-neutral-400 leading-tight">
                  MECH CORE
                </div>
                <div className="text-[7px] text-neutral-500 font-mono text-center">6&apos;×10&apos;</div>
              </div>

              {/* Zone 4: Galley Kitchen (Cols 8-9 = 12ft) */}
              <div
                onClick={() => setSelectedRoom(3)}
                className={`col-span-2 rounded-lg border-2 p-3 flex flex-col justify-between cursor-pointer transition-all ${
                  selectedRoom === 3
                    ? "border-amber-400 bg-amber-500/15 ring-2 ring-amber-400/30"
                    : "border-neutral-800 bg-neutral-900/60 hover:border-neutral-700 hover:bg-neutral-900"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-white flex items-center gap-1">
                    <ChefHat className="h-3.5 w-3.5 text-amber-400" />
                    Kitchen
                  </span>
                  <span className="text-[9px] font-mono text-amber-300">12&apos; × 10&apos;</span>
                </div>
                <div className="my-auto flex items-center justify-center">
                  <div className="w-full h-8 border border-neutral-600 rounded text-[8px] flex items-center justify-center text-neutral-300 bg-neutral-800/80">
                    12FT WATERFALL ISLAND
                  </div>
                </div>
                <div className="text-[8px] text-neutral-400 font-mono">
                  {viewMode === "mep" ? "DEDICATED 50A INDUCTION + GREYWATER" : "CONCEALED MIELE CORE"}
                </div>
              </div>

              {/* Zone 5: Living Pavilion (Cols 10-12 = 14ft) */}
              <div
                onClick={() => setSelectedRoom(4)}
                className={`col-span-3 rounded-lg border-2 p-3 flex flex-col justify-between cursor-pointer transition-all ${
                  selectedRoom === 4
                    ? "border-amber-400 bg-amber-500/15 ring-2 ring-amber-400/30"
                    : "border-neutral-800 bg-neutral-900/60 hover:border-neutral-700 hover:bg-neutral-900"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-white flex items-center gap-1">
                    <Tv className="h-3.5 w-3.5 text-amber-400" />
                    Living Pavilion
                  </span>
                  <span className="text-[9px] font-mono text-amber-300">14&apos; × 10&apos;</span>
                </div>
                <div className="my-auto flex items-center justify-around">
                  <div className="w-16 h-8 border border-neutral-600 rounded text-[8px] flex items-center justify-center text-neutral-300">
                    LOUNGE
                  </div>
                  <div className="w-5 h-5 rounded-full border border-amber-500 text-[7px] text-amber-400 flex items-center justify-center">
                    🔥
                  </div>
                </div>
                <div className="text-[8px] text-neutral-400 font-mono">
                  {viewMode === "structural" ? "STEEL CANTILEVER HEADER" : "3-SIDED POCKET GLASS"}
                </div>
              </div>
            </div>

            {/* Bottom scale & legend */}
            <div className="mt-4 flex items-center justify-between text-xs font-mono text-neutral-400">
              <span className="text-amber-400">CLICK ANY ROOM ZONE TO INSPECT ARCHITECTURAL SPECIFICATIONS</span>
              <span>TOTAL FOOTPRINT: 600 SQ. FT INTERIOR</span>
            </div>
          </div>
        </div>

        {/* Selected Room Detail Inspector Panel */}
        <div className="mt-4 rounded-xl border border-neutral-800 bg-neutral-900/50 p-4 sm:p-5">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  <current.icon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white">{current.name}</h3>
                  <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                    <span>{current.dimensions}</span>
                    <span>•</span>
                    <span className="text-amber-400">Position: {current.offset} from chassis aft</span>
                  </div>
                </div>
              </div>

              <p className="mt-2.5 text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
                {current.description}
              </p>
            </div>

            <div className="flex-1 max-w-md bg-neutral-950/70 border border-neutral-800/80 rounded-xl p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-400 mb-2">
                Engineered Inclusions & Hardware
              </div>
              <ul className="space-y-1.5">
                {current.specs.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-1.5 text-xs text-neutral-300">
                    <span className="text-amber-400 mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
