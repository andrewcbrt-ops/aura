"use client";

import React, { useState } from "react";
import { Check, Sparkles, Sun, Moon, Layers, ShieldCheck, Flame, Zap, Wind, Eye } from "lucide-react";

export interface ModelConfiguration {
  edition: string;
  editionPrice: number;
  cladding: string;
  claddingPrice: number;
  glazing: string;
  glazingPrice: number;
  skydeck: boolean;
  sauna: boolean;
  mieleAppliances: boolean;
  radiantFloors: boolean;
  smartHome: boolean;
  offGridSolar: boolean;
}

interface ModelCustomizerProps {
  config: ModelConfiguration;
  onChangeConfig: (newConfig: ModelConfiguration) => void;
  onReserve: () => void;
}

export function ModelCustomizer({ config, onChangeConfig, onReserve }: ModelCustomizerProps) {
  const [activeTab, setActiveTab] = useState<"edition" | "cladding" | "glazing" | "upgrades">("edition");
  const [isNightMode, setIsNightMode] = useState(false);

  const EDITIONS = [
    {
      id: "nordic",
      name: "The Nordic Minimalist",
      price: 189000,
      description: "Charred Shou Sugi Ban exterior, panoramic living pavilion, and minimalist oak galley.",
      badge: "Flagship Base",
      sqft: "580 sq.ft",
      beds: "1 Bed / 1 Bath",
    },
    {
      id: "executive",
      name: "The Executive Haven",
      price: 215000,
      description: "Dual master suites with acoustic glass studio, concealed workstation, and marble wine bar.",
      badge: "Popular for Work",
      sqft: "620 sq.ft",
      beds: "2 Beds / 2 Baths",
    },
    {
      id: "alpine",
      name: "The Alpine Sanctuary",
      price: 229000,
      description: "Integrated Finnish cedar sauna, suspended bio-ethanol fireplace, and ski/gear drying mudroom.",
      badge: "Extreme Cold Rated",
      sqft: "600 sq.ft",
      beds: "1 Bed / 1.5 Baths + Sauna",
    },
    {
      id: "autonomous",
      name: "The Autonomous Terra",
      price: 248000,
      description: "Full off-grid autonomy: 12kW bifacial solar roof, 30kWh LiFePO4 bank, and atmospheric water generator.",
      badge: "100% Off-Grid Ready",
      sqft: "600 sq.ft",
      beds: "1-2 Beds / 1 Bath",
    },
  ];

  const CLADDINGS = [
    {
      id: "shou-sugi-ban",
      name: "Shou Sugi Ban (Yakisugi Cedar)",
      price: 0,
      color: "#18181b",
      description: "Traditional Japanese flame-charred cedar. Class A fire, insect & rot proof.",
      pattern: "bg-neutral-900 border-neutral-700",
    },
    {
      id: "black-zinc",
      name: "Architectural Standing Seam Zinc",
      price: 6500,
      color: "#27272a",
      description: "Non-corrosive matte black titanium-zinc with hidden fasteners and 80-year lifespan.",
      pattern: "bg-neutral-800 border-neutral-600",
    },
    {
      id: "corten",
      name: "Weathering Corten Steel",
      price: 8800,
      color: "#7c2d12",
      description: "Self-healing oxide patina with raw industrial warmth and zero maintenance required.",
      pattern: "bg-amber-950/70 border-amber-800",
    },
    {
      id: "siberian-larch",
      name: "Natural Siberian Larch",
      price: 4200,
      color: "#78350f",
      description: "Dense, resinous Nordic hardwood aged to an elegant natural silver patina.",
      pattern: "bg-amber-900/40 border-amber-700/60",
    },
  ];

  const GLAZINGS = [
    {
      id: "triple-lowe",
      name: "Triple-Pane Argon Low-E (U-0.16)",
      price: 0,
      description: "Passive house standard thermal barrier with acoustic laminated outer skin.",
    },
    {
      id: "smart-tint",
      name: "Smart Electrochromic Dynamic Tint",
      price: 12500,
      description: "Electronically adjust glass opacity from clear to 98% privacy tint via app or wall sensor.",
    },
    {
      id: "hurricane-acoustic",
      name: "Extreme Impact Hurricane & Acoustic (STC 44)",
      price: 9800,
      description: "150 MPH windborne debris certified with whisper-quiet sound insulation against rain & highway noise.",
    },
  ];

  const UPGRADES = [
    {
      key: "skydeck",
      name: "Cantilevered 200 sq.ft Rooftop Skydeck",
      price: 18500,
      description: "Structural rooftop terrace with tempered glass balustrades and custom spiral stair.",
    },
    {
      key: "sauna",
      name: "Integrated Finnish Cedar Spa Sauna",
      price: 14000,
      description: "Harvia electric sauna stove, thermowood benches, and floor-to-ceiling glass wall.",
    },
    {
      key: "mieleAppliances",
      name: "Miele & Gaggenau Chef Galley Package",
      price: 16500,
      description: "Flush induction cooktop, combi-steam oven, hidden panel-ready fridge & dishwasher.",
    },
    {
      key: "radiantFloors",
      name: "Hydronic Radiant In-Floor Heating",
      price: 8200,
      description: "Whisper-quiet zoned underfloor heating encased in architectural micro-cement.",
    },
    {
      key: "smartHome",
      name: "Lutron HomeWorks & Integrated Starlink",
      price: 6500,
      description: "Motorized shades, architectural scene lighting, Starlink Flat High Performance dish.",
    },
    {
      key: "offGridSolar",
      name: "12kW Bifacial Solar Canopy + 30kWh Power System",
      price: 24500,
      description: "Dual Victron Quattro inverters, 30kWh server-rack LiFePO4 bank with smart generator auto-start.",
    },
  ];

  // Calculate live total price
  const totalPrice =
    config.editionPrice +
    config.claddingPrice +
    config.glazingPrice +
    (config.skydeck ? 18500 : 0) +
    (config.sauna ? 14000 : 0) +
    (config.mieleAppliances ? 16500 : 0) +
    (config.radiantFloors ? 8200 : 0) +
    (config.smartHome ? 6500 : 0) +
    (config.offGridSolar ? 24500 : 0);

  const estimatedMonthly = Math.round((totalPrice * 0.8) / 180 + 350);

  return (
    <section id="customizer" className="py-16 lg:py-24 border-t border-neutral-800 bg-[#0c0e13]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-400 border border-amber-500/20 mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Real-Time Studio Configurator</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Customize Your AURA 60
            </h2>
            <p className="mt-3 text-neutral-400 max-w-2xl text-base">
              Precision engineered down to the millimeter. Toggle exterior finishes, structural additions, and off-grid packages with instant architectural pricing.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-neutral-900/90 border border-neutral-800 rounded-xl p-3.5">
            <div>
              <div className="text-xs uppercase tracking-wider text-neutral-400">Total Configured Price</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">
                ${totalPrice.toLocaleString()}
              </div>
            </div>
            <button
              onClick={onReserve}
              className="rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-2.5 text-xs font-bold text-neutral-950 hover:from-amber-400 hover:to-amber-500 transition-all shadow-md active:scale-95"
            >
              Reserve Build Slot
            </button>
          </div>
        </div>

        {/* 2-Column Customizer Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Visual 3D Architectural Elevation Renderer */}
          <div className="lg:col-span-7 rounded-2xl border border-neutral-800 bg-neutral-950/80 p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden min-h-[500px]">
            {/* Elevation Controls */}
            <div className="flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <span className="rounded bg-neutral-800 px-2.5 py-1 text-xs font-mono text-neutral-300 border border-neutral-700">
                  60&apos; ELEVATION [SCALE 1:50]
                </span>
                <span className="text-xs text-neutral-400 font-medium">
                  {config.edition}
                </span>
              </div>

              {/* Day / Night lighting toggle */}
              <button
                onClick={() => setIsNightMode(!isNightMode)}
                className="flex items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-1.5 text-xs text-neutral-300 hover:text-white hover:border-neutral-500 transition-all"
              >
                {isNightMode ? (
                  <>
                    <Moon className="h-3.5 w-3.5 text-blue-400" />
                    <span>Night Lighting</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-3.5 w-3.5 text-amber-400" />
                    <span>Daylight Render</span>
                  </>
                )}
              </button>
            </div>

            {/* Architectural Drawing Graphic representation */}
            <div className={`my-8 relative rounded-xl p-8 transition-colors duration-500 border ${
              isNightMode
                ? "bg-gradient-to-b from-[#06080d] to-[#0d121c] border-neutral-800/80"
                : "bg-gradient-to-b from-[#141824] to-[#1c2233] border-neutral-700/60"
            }`}>
              {/* Sky deck overlay if enabled */}
              {config.skydeck && (
                <div className="w-full flex justify-end mb-2 pr-6">
                  <div className="border border-amber-400/40 bg-neutral-900/90 rounded px-3 py-1 text-[11px] font-mono text-amber-300 flex items-center gap-1.5 shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    <span>+200 SQ FT CANTILEVERED SKYDECK</span>
                  </div>
                </div>
              )}

              {/* The 60-Foot Home Exterior Schematic */}
              <div className="relative w-full h-44 rounded-lg border-2 border-neutral-700/80 overflow-hidden flex flex-col justify-between shadow-2xl transition-all"
                style={{
                  backgroundColor:
                    config.cladding.includes("Zinc") ? "#1e222b" :
                    config.cladding.includes("Corten") ? "#3b1e15" :
                    config.cladding.includes("Larch") ? "#332214" :
                    "#121418",
                }}
              >
                {/* Roofline / Solar Canopy */}
                <div className="h-3 w-full bg-neutral-900 border-b border-neutral-700 flex items-center justify-between px-4">
                  {config.offGridSolar && (
                    <span className="text-[9px] font-mono text-amber-400 tracking-wider">
                      [12KW BIFACIAL MONOCRYSTALLINE CANOPY ACTIVE]
                    </span>
                  )}
                  {config.skydeck && (
                    <span className="text-[9px] font-mono text-amber-300 tracking-wider">
                      [CEDAR WALKWAY WITH TEMPERED GLASS GUARD]
                    </span>
                  )}
                </div>

                {/* Glazing & Room Bays */}
                <div className="flex-1 flex gap-2 p-3 items-stretch">
                  {/* Master Suite Bay (Floor to ceiling glass) */}
                  <div className={`w-1/4 rounded border relative overflow-hidden transition-all flex flex-col justify-between p-2 ${
                    isNightMode
                      ? "bg-amber-400/20 border-amber-400/50 shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                      : "bg-cyan-500/10 border-cyan-400/40"
                  }`}>
                    <span className="text-[9px] font-mono text-neutral-300 uppercase">Master Bay</span>
                    <div className="text-[8px] text-neutral-400">Panoramic Pivot Glass</div>
                  </div>

                  {/* Central Galley & Spa Bath Bay */}
                  <div className={`w-1/2 rounded border relative overflow-hidden transition-all flex flex-col justify-between p-2 ${
                    isNightMode
                      ? "bg-amber-300/15 border-amber-300/40"
                      : "bg-neutral-800/60 border-neutral-700"
                  }`}>
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-mono text-neutral-300 uppercase">Central Living & Galley</span>
                      {config.sauna && (
                        <span className="rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1 py-0.2 text-[8px] font-mono">
                          SAUNA SPA
                        </span>
                      )}
                    </div>
                    <div className="text-[8px] text-neutral-400 flex items-center justify-between">
                      <span>14ft Island • Induction Core</span>
                      <span>R-42 Envelope</span>
                    </div>
                  </div>

                  {/* Lounge & Terrace Bay */}
                  <div className={`w-1/4 rounded border relative overflow-hidden transition-all flex flex-col justify-between p-2 ${
                    isNightMode
                      ? "bg-amber-400/20 border-amber-400/50"
                      : "bg-cyan-500/10 border-cyan-400/40"
                  }`}>
                    <span className="text-[9px] font-mono text-neutral-300 uppercase">Sunken Lounge</span>
                    <div className="text-[8px] text-neutral-400">Sliding Pocket Glazing</div>
                  </div>
                </div>

                {/* Monolithic Chassis Base */}
                <div className="h-4 w-full bg-neutral-950 border-t border-neutral-800 flex items-center justify-between px-3 text-[8px] font-mono text-neutral-400">
                  <span>STRUCTURAL CHASSIS: 60FT HEAVY GUAGE COR-TEN</span>
                  <span>WEIGHT: 29,400 LBS</span>
                </div>
              </div>

              {/* Dimension scale marker */}
              <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-neutral-400 border-t border-neutral-700/60 pt-2">
                <span>0&apos; (0m)</span>
                <span className="text-amber-400 font-semibold tracking-wider">◄ 60 FEET (18.28 METERS) TOTAL LENGTH ►</span>
                <span>60&apos; (18.3m)</span>
              </div>
            </div>

            {/* Spec Footprint Pill Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs z-10 pt-4 border-t border-neutral-800">
              <div className="bg-neutral-900/80 p-2.5 rounded-lg border border-neutral-800">
                <span className="text-neutral-500 block text-[10px] uppercase">Financing Est.</span>
                <span className="font-semibold text-neutral-200">${estimatedMonthly.toLocaleString()}/mo</span>
              </div>
              <div className="bg-neutral-900/80 p-2.5 rounded-lg border border-neutral-800">
                <span className="text-neutral-500 block text-[10px] uppercase">Cladding Selected</span>
                <span className="font-semibold text-neutral-200 truncate block">{config.cladding.split(" ")[0]}</span>
              </div>
              <div className="bg-neutral-900/80 p-2.5 rounded-lg border border-neutral-800">
                <span className="text-neutral-500 block text-[10px] uppercase">Glazing Package</span>
                <span className="font-semibold text-neutral-200 truncate block">{config.glazing.split(" ")[0]}</span>
              </div>
              <div className="bg-neutral-900/80 p-2.5 rounded-lg border border-neutral-800">
                <span className="text-neutral-500 block text-[10px] uppercase">Production Lead</span>
                <span className="font-semibold text-amber-400">12–16 Weeks</span>
              </div>
            </div>
          </div>

          {/* Right Column: Customization Controls & Tabs */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Navigation Tabs */}
            <div className="flex rounded-xl bg-neutral-900 border border-neutral-800 p-1">
              {(["edition", "cladding", "glazing", "upgrades"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 rounded-lg py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                    activeTab === tab
                      ? "bg-amber-500 text-neutral-950 shadow-md"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab 1: Model Editions */}
            {activeTab === "edition" && (
              <div className="flex flex-col gap-3">
                <div className="text-xs font-medium text-neutral-400">
                  Select your primary 60ft architectural chassis edition:
                </div>
                {EDITIONS.map((item) => {
                  const isSelected = config.edition === item.name;
                  return (
                    <div
                      key={item.id}
                      onClick={() =>
                        onChangeConfig({
                          ...config,
                          edition: item.name,
                          editionPrice: item.price,
                          offGridSolar: item.id === "autonomous" ? true : config.offGridSolar,
                          sauna: item.id === "alpine" ? true : config.sauna,
                        })
                      }
                      className={`cursor-pointer rounded-xl border p-4 transition-all ${
                        isSelected
                          ? "border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/5 ring-1 ring-amber-500/50"
                          : "border-neutral-800 bg-neutral-900/60 hover:border-neutral-700 hover:bg-neutral-900"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-white text-base">{item.name}</span>
                            <span className="rounded bg-neutral-800 px-2 py-0.5 text-[10px] text-amber-300 font-medium border border-neutral-700">
                              {item.badge}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-neutral-400">{item.description}</p>
                          <div className="mt-2 flex items-center gap-3 text-[11px] text-neutral-500 font-mono">
                            <span>{item.sqft}</span>
                            <span>•</span>
                            <span>{item.beds}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-base font-bold text-amber-400">${item.price.toLocaleString()}</span>
                          {isSelected && (
                            <div className="mt-1 flex items-center justify-end text-amber-400">
                              <Check className="h-4 w-4" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Tab 2: Exterior Cladding */}
            {activeTab === "cladding" && (
              <div className="flex flex-col gap-3">
                <div className="text-xs font-medium text-neutral-400">
                  Architectural envelope material & exterior skin:
                </div>
                {CLADDINGS.map((item) => {
                  const isSelected = config.cladding === item.name;
                  return (
                    <div
                      key={item.id}
                      onClick={() =>
                        onChangeConfig({
                          ...config,
                          cladding: item.name,
                          claddingPrice: item.price,
                        })
                      }
                      className={`cursor-pointer rounded-xl border p-4 transition-all ${
                        isSelected
                          ? "border-amber-500 bg-amber-500/10 ring-1 ring-amber-500/50"
                          : "border-neutral-800 bg-neutral-900/60 hover:border-neutral-700"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex gap-3">
                          <div
                            className="w-7 h-7 rounded-lg border border-neutral-600 mt-0.5 shrink-0"
                            style={{ backgroundColor: item.color }}
                          />
                          <div>
                            <span className="font-semibold text-white text-sm">{item.name}</span>
                            <p className="mt-1 text-xs text-neutral-400">{item.description}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-semibold text-amber-400">
                            {item.price === 0 ? "Included" : `+$${item.price.toLocaleString()}`}
                          </span>
                          {isSelected && (
                            <div className="mt-1 flex items-center justify-end text-amber-400">
                              <Check className="h-4 w-4" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Tab 3: Glazing Packages */}
            {activeTab === "glazing" && (
              <div className="flex flex-col gap-3">
                <div className="text-xs font-medium text-neutral-400">
                  Floor-to-ceiling thermal glazing & acoustic barrier:
                </div>
                {GLAZINGS.map((item) => {
                  const isSelected = config.glazing === item.name;
                  return (
                    <div
                      key={item.id}
                      onClick={() =>
                        onChangeConfig({
                          ...config,
                          glazing: item.name,
                          glazingPrice: item.price,
                        })
                      }
                      className={`cursor-pointer rounded-xl border p-4 transition-all ${
                        isSelected
                          ? "border-amber-500 bg-amber-500/10 ring-1 ring-amber-500/50"
                          : "border-neutral-800 bg-neutral-900/60 hover:border-neutral-700"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="font-semibold text-white text-sm">{item.name}</span>
                          <p className="mt-1 text-xs text-neutral-400">{item.description}</p>
                        </div>
                        <div className="text-right shrink-0 ml-4">
                          <span className="text-xs font-semibold text-amber-400">
                            {item.price === 0 ? "Included" : `+$${item.price.toLocaleString()}`}
                          </span>
                          {isSelected && (
                            <div className="mt-1 flex items-center justify-end text-amber-400">
                              <Check className="h-4 w-4" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Tab 4: Architectural Upgrades */}
            {activeTab === "upgrades" && (
              <div className="flex flex-col gap-3">
                <div className="text-xs font-medium text-neutral-400">
                  Optional luxury amenities & off-grid packages:
                </div>
                {UPGRADES.map((item) => {
                  const key = item.key as keyof ModelConfiguration;
                  const isEnabled = Boolean(config[key]);

                  return (
                    <div
                      key={item.key}
                      onClick={() =>
                        onChangeConfig({
                          ...config,
                          [key]: !isEnabled,
                        })
                      }
                      className={`cursor-pointer rounded-xl border p-4 transition-all ${
                        isEnabled
                          ? "border-amber-500 bg-amber-500/10 ring-1 ring-amber-500/50"
                          : "border-neutral-800 bg-neutral-900/60 hover:border-neutral-700"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-white text-sm">{item.name}</span>
                          </div>
                          <p className="mt-1 text-xs text-neutral-400">{item.description}</p>
                        </div>
                        <div className="text-right shrink-0 ml-4">
                          <span className="text-xs font-semibold text-amber-400">
                            +${item.price.toLocaleString()}
                          </span>
                          <div className={`mt-1.5 h-4 w-8 rounded-full transition-colors relative ${
                            isEnabled ? "bg-amber-500" : "bg-neutral-700"
                          }`}>
                            <div className={`h-3 w-3 rounded-full bg-neutral-950 transition-all absolute top-0.5 ${
                              isEnabled ? "right-0.5" : "left-0.5"
                            }`} />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Summary Action */}
            <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-4 flex items-center justify-between">
              <div>
                <span className="text-xs text-neutral-400">Configured Total:</span>
                <div className="text-xl font-bold text-white">${totalPrice.toLocaleString()}</div>
              </div>
              <button
                onClick={onReserve}
                className="rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-2.5 text-xs font-bold text-neutral-950 hover:from-amber-400 hover:to-amber-500 transition-all shadow-md active:scale-95"
              >
                Proceed to Reservation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
