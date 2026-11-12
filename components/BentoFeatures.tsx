'use client';

import React from 'react';
import { Home, Leaf, Zap, Sparkles, Shield, Compass, Droplet, Flame } from 'lucide-react';

export function BentoFeatures() {
  return (
    <section id="features" className="py-12 md:py-16 border-b border-white/[0.06] bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-8">
          <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-medium mb-2">
            Engineering & Craftsmanship
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight leading-tight [text-wrap:balance]">
            Architectural purity without the compromises of small spaces.
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
            Standard tiny homes compromise on headspace, storage, and thermal performance. The 60-foot chassis provides genuine residential scale with luxury single-level living.
          </p>
        </div>

        {/* Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-4">
          {/* Card 1: 60ft Monolithic Footprint (Large 7-col) */}
          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-zinc-950 p-5 sm:p-6 flex flex-col justify-between hover:border-white/20 transition-all group relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -right-20 -bottom-20 w-80 h-80 bg-amber-500/[0.04] rounded-full blur-3xl pointer-events-none group-hover:bg-amber-500/[0.08] transition-colors"
            />
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-amber-400 mb-3.5">
                <Home className="w-5 h-5" />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                01. Structural Chassis
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2 tracking-tight">
                60ft Monolithic Architectural Footprint
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed max-w-xl">
                Built on an electro-coated triple-axle heavy steel chassis engineered for 30,000 lbs. An unbroken 60-foot horizontal envelope delivers 540 sq ft of contiguous, zero-threshold single-floor living without cramped lofts or steep ladders.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.08] grid grid-cols-3 gap-3">
              <div>
                <div className="text-[11px] text-zinc-500">Living Length</div>
                <div className="text-base sm:text-lg font-semibold font-mono text-white">60 Feet</div>
              </div>
              <div>
                <div className="text-[11px] text-zinc-500">Ceiling Peak</div>
                <div className="text-base sm:text-lg font-semibold font-mono text-white">10.5 Feet</div>
              </div>
              <div>
                <div className="text-[11px] text-zinc-500">Chassis Rating</div>
                <div className="text-base sm:text-lg font-semibold font-mono text-white">DOT 30k</div>
              </div>
            </div>
          </div>

          {/* Card 2: Biophilic Materials (5-col) */}
          <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-zinc-950 p-5 sm:p-6 flex flex-col justify-between hover:border-white/20 transition-all group">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-emerald-400 mb-3.5">
                <Leaf className="w-5 h-5" />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                02. Material Integrity
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2 tracking-tight">
                Sustainably Harvested & Fire-Treated
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                Clad in authentic Japanese Yakisugi (charred timber) and FSC-certified Siberian larch. Insulated with pure natural sheep wool and continuous vacuum panels that yield an airtight R-38 thermal shell.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-zinc-400">
              <span>Zero VOC Internal Finishes</span>
              <span aria-hidden="true">·</span>
              <span>Class-A Fire Treated</span>
              <span aria-hidden="true">·</span>
              <span>Biodegradable Wool</span>
            </div>
          </div>

          {/* Card 3: 100% Off-Grid Autonomy (5-col) */}
          <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-zinc-950 p-5 sm:p-6 flex flex-col justify-between hover:border-white/20 transition-all group">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-cyan-400 mb-3.5">
                <Zap className="w-5 h-5" />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                03. Energy Independence
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2 tracking-tight">
                True Off-Grid Solar & Water Storage
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                Available with up to 12 kW bifacial roof solar and a 30 kWh lithium iron phosphate (LFP) energy storage system. Paired with 250-gallon heated potable water storage and multi-stage 0.1-micron UV sterilization.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center gap-5">
              <div>
                <div className="text-[11px] text-zinc-500">Solar Output</div>
                <div className="text-sm sm:text-base font-semibold font-mono text-cyan-300">Up to 12 kW</div>
              </div>
              <div>
                <div className="text-[11px] text-zinc-500">Battery Bank</div>
                <div className="text-sm sm:text-base font-semibold font-mono text-white">30 kWh LFP</div>
              </div>
              <div>
                <div className="text-[11px] text-zinc-500">Water Tank</div>
                <div className="text-sm sm:text-base font-semibold font-mono text-white">250 Gal</div>
              </div>
            </div>
          </div>

          {/* Card 4: Luxury Spa & Chef Finishes (7-col) */}
          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-zinc-950 p-5 sm:p-6 flex flex-col justify-between hover:border-white/20 transition-all group relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -left-20 -top-20 w-80 h-80 bg-cyan-500/[0.03] rounded-full blur-3xl pointer-events-none"
            />
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-amber-300 mb-3.5">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                04. Interior Craftsmanship
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2 tracking-tight">
                Bespoke Japanese Spa & Chef’s Galley
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed max-w-xl">
                Every detail echoes high-end residential design. Includes a curbless microcement rainfall shower, aromatic cedar soaking tub, radiant underfloor heating, and Fisher & Paykel integrated panel-ready induction appliances.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="text-zinc-300">Radiant Floors</div>
              <div className="text-zinc-300">Cedar Soaking Tub</div>
              <div className="text-zinc-300">Fisher & Paykel Suite</div>
              <div className="text-zinc-300">Lutron Smart Lighting</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
