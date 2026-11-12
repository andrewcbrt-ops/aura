'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { FLOOR_PLAN_HOTSPOTS, Hotspot } from '@/lib/tiny-homes-data';
import { Bed, Bath, Utensils, Tv, Check, Compass, Maximize } from 'lucide-react';

export function FloorPlanExplorer() {
  const [activeZoneId, setActiveZoneId] = useState<string>(FLOOR_PLAN_HOTSPOTS[3].id); // Default to Great Room

  const activeZone: Hotspot =
    FLOOR_PLAN_HOTSPOTS.find((h) => h.id === activeZoneId) || FLOOR_PLAN_HOTSPOTS[0];

  const getZoneIcon = (id: string) => {
    switch (id) {
      case 'bedroom':
        return <Bed className="w-4 h-4" />;
      case 'bathroom':
        return <Bath className="w-4 h-4" />;
      case 'kitchen':
        return <Utensils className="w-4 h-4" />;
      default:
        return <Tv className="w-4 h-4" />;
    }
  };

  return (
    <section id="floorplan" className="py-12 md:py-16 border-b border-white/[0.06] bg-[#0E0E10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-6">
          <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-medium mb-1.5">
            Spatial Architecture
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight leading-tight">
            60-Foot Single-Level Floor Plan.
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
            Every inch of the 60′ × 10′ footprint has been intentionally optimized. Zero wasted hallways. Natural acoustic zoning separates the master suite from the grand living pavilion.
          </p>
        </div>

        {/* Blueprint Overview Canvas */}
        <div className="rounded-2xl border border-white/10 bg-zinc-950 p-4 sm:p-5 mb-5 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 pb-3 border-b border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs uppercase px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 text-amber-300">
                Scale 1:50 Blueprint
              </span>
              <span className="text-xs text-zinc-400">Total: 60′-0″ × 10′-0″ (540 Sq Ft)</span>
            </div>
            <div className="text-[11px] font-mono text-zinc-500">
              Click any zone to inspect room specifications
            </div>
          </div>

          {/* Interactive 60ft Floor Plan Representation */}
          <div className="relative w-full overflow-x-auto pb-2">
            <div className="min-w-[760px] h-[145px] bg-zinc-900/60 rounded-xl border-2 border-white/15 p-2.5 flex gap-2 relative select-none">
              {/* Outer Dimension lines */}
              <div className="absolute -top-5 left-0 right-0 flex justify-between text-[10px] font-mono text-zinc-500 px-2">
                <span>0 FT (North Wall)</span>
                <span>15 FT</span>
                <span>30 FT (Center Axis)</span>
                <span>45 FT</span>
                <span>60 FT (Deck Wall)</span>
              </div>

              {/* Zone 1: Master Bedroom */}
              <button
                onClick={() => setActiveZoneId('bedroom')}
                className={`relative flex-1 rounded-lg border p-3 flex flex-col justify-between transition-all text-left ${
                  activeZoneId === 'bedroom'
                    ? 'border-amber-400 bg-amber-400/10 text-white shadow-[0_0_20px_rgba(251,191,36,0.15)]'
                    : 'border-white/10 bg-zinc-900/40 text-zinc-400 hover:border-white/30 hover:bg-zinc-800/40'
                }`}
                style={{ flexBasis: '23%' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-medium">01. Bedroom</span>
                  <Bed className="w-3.5 h-3.5 text-amber-400" />
                </div>
                {/* Visual miniature furniture indication */}
                <div className="h-10 border border-dashed border-white/20 rounded flex items-center justify-center text-[10px] font-mono text-zinc-400">
                  King Bed (76″×80″)
                </div>
                <div className="text-[10px] font-mono text-zinc-500">14′ × 10′ (140 sq ft)</div>
              </button>

              {/* Zone 2: Bathroom */}
              <button
                onClick={() => setActiveZoneId('bathroom')}
                className={`relative flex-1 rounded-lg border p-3 flex flex-col justify-between transition-all text-left ${
                  activeZoneId === 'bathroom'
                    ? 'border-amber-400 bg-amber-400/10 text-white shadow-[0_0_20px_rgba(251,191,36,0.15)]'
                    : 'border-white/10 bg-zinc-900/40 text-zinc-400 hover:border-white/30 hover:bg-zinc-800/40'
                }`}
                style={{ flexBasis: '15%' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-medium">02. Spa Bath</span>
                  <Bath className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <div className="h-10 border border-dashed border-white/20 rounded flex items-center justify-center text-[10px] font-mono text-zinc-400">
                  Rain Shower
                </div>
                <div className="text-[10px] font-mono text-zinc-500">8′ × 10′ (80 sq ft)</div>
              </button>

              {/* Zone 3: Galley Kitchen */}
              <button
                onClick={() => setActiveZoneId('kitchen')}
                className={`relative flex-1 rounded-lg border p-3 flex flex-col justify-between transition-all text-left ${
                  activeZoneId === 'kitchen'
                    ? 'border-amber-400 bg-amber-400/10 text-white shadow-[0_0_20px_rgba(251,191,36,0.15)]'
                    : 'border-white/10 bg-zinc-900/40 text-zinc-400 hover:border-white/30 hover:bg-zinc-800/40'
                }`}
                style={{ flexBasis: '27%' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-medium">03. Galley Kitchen</span>
                  <Utensils className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <div className="h-10 border border-dashed border-white/20 rounded flex items-center justify-center text-[10px] font-mono text-zinc-400">
                  15ft Waterfall Quartz
                </div>
                <div className="text-[10px] font-mono text-zinc-500">15′ × 10′ (150 sq ft)</div>
              </button>

              {/* Zone 4: Great Room Pavilion */}
              <button
                onClick={() => setActiveZoneId('living')}
                className={`relative flex-1 rounded-lg border p-3 flex flex-col justify-between transition-all text-left ${
                  activeZoneId === 'living'
                    ? 'border-amber-400 bg-amber-400/10 text-white shadow-[0_0_20px_rgba(251,191,36,0.15)]'
                    : 'border-white/10 bg-zinc-900/40 text-zinc-400 hover:border-white/30 hover:bg-zinc-800/40'
                }`}
                style={{ flexBasis: '35%' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-medium">04. Great Room</span>
                  <Tv className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <div className="h-10 border border-dashed border-white/20 rounded flex items-center justify-center text-[10px] font-mono text-zinc-400">
                  Lounge & Bifold Wall
                </div>
                <div className="text-[10px] font-mono text-zinc-500">21′ × 10′ (210 sq ft)</div>
              </button>
            </div>
          </div>
        </div>

        {/* Selected Zone Deep Dive Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center rounded-2xl border border-white/10 bg-zinc-950 p-4 sm:p-6">
          <div className="lg:col-span-6 relative aspect-[16/10] rounded-xl overflow-hidden border border-white/10">
            <Image
              src={activeZone.imageUrl}
              alt={activeZone.title}
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase bg-black/60 backdrop-blur-md px-2.5 py-1 rounded text-white border border-white/15">
                {activeZone.dimensions}
              </span>
              <span className="text-[11px] font-mono text-amber-300">{activeZone.subtitle}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 mb-1.5">
              {getZoneIcon(activeZone.id)}
              <span>Zone Specifications</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2">
              {activeZone.title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed mb-3.5">
              {activeZone.description}
            </p>

            <div className="space-y-1.5">
              {activeZone.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                  <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
