'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { FloorPlanExplorer } from '@/components/FloorPlanExplorer';
import { ModelConfiguratorModal } from '@/components/ModelConfiguratorModal';
import { BookTourModal } from '@/components/BookTourModal';
import { FLOOR_PLAN_HOTSPOTS } from '@/lib/tiny-homes-data';
import { Maximize2, Bed, Bath, Utensils, Tv, Check, Sliders, ArrowRight } from 'lucide-react';

export default function FloorPlanPage() {
  const [configuratorOpen, setConfiguratorOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-100 flex flex-col">
      <Navbar
        onOpenConfigurator={() => setConfiguratorOpen(true)}
        onOpenTour={() => setTourOpen(true)}
      />

      <main className="flex-1 pt-20 pb-12">
        {/* Page Hero Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 border-b border-white/[0.06]">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-amber-400 font-medium">Floor Plan</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                60-Foot Single-Level Living. <br />
                <span className="text-zinc-400 font-light">Zero Wasted Hallways.</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed mb-3.5">
                540 square feet arranged on a continuous single-floor axis. Acoustic separation buffers the master bedroom suite from the grand living pavilion.
              </p>
              <div className="flex items-center gap-2.5">
                <Link
                  href="/configurator"
                  className="px-4 py-2 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors shadow-md flex items-center gap-1.5"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Customize This Plan</span>
                </Link>
                <button
                  onClick={() => setTourOpen(true)}
                  className="px-3.5 py-2 text-xs font-medium text-white border border-white/15 hover:border-white/30 rounded-md transition-colors"
                >
                  Virtual 3D Walkthrough
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Blueprint Canvas Component */}
        <FloorPlanExplorer />

        {/* Room by Room Dimension Specs Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 border-b border-white/[0.06]">
          <div className="max-w-3xl mb-6">
            <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-medium mb-1.5">
              Spatial Breakdown
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              Room-by-Room Proportions & Furnishing Clearances
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FLOOR_PLAN_HOTSPOTS.map((hotspot) => (
              <div
                key={hotspot.id}
                className="rounded-2xl border border-white/10 bg-zinc-950 p-4 sm:p-5 space-y-3 hover:border-white/20 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-amber-400 uppercase tracking-wider">
                    {hotspot.subtitle}
                  </span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-zinc-900 border border-white/10 text-zinc-300">
                    {hotspot.dimensions}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white">{hotspot.title}</h3>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  {hotspot.description}
                </p>

                <div className="pt-2.5 border-t border-white/[0.06] space-y-1.5">
                  <div className="text-[11px] font-mono uppercase text-zinc-500">Key Features:</div>
                  {hotspot.features.map((f, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Custom Layout Modifications Callout */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="rounded-2xl border border-white/10 bg-zinc-950 p-5 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-5">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold mb-1">
                Floor Plan Modifications
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white">
                Need a Dual-Bedroom or Dedicated Executive Studio Layout?
              </h3>
              <p className="text-xs text-zinc-400 mt-1 font-light max-w-xl">
                The 60ft envelope can be customized with a two-bedroom partition or configured with an executive home office suite while retaining high cathedral ceilings.
              </p>
            </div>
            <Link
              href="/configurator"
              className="px-5 py-2.5 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors shrink-0 shadow-md flex items-center gap-1.5"
            >
              <span>Build Custom Layout</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </main>

      <Footer
        onOpenConfigurator={() => setConfiguratorOpen(true)}
        onOpenTour={() => setTourOpen(true)}
      />

      <ModelConfiguratorModal
        isOpen={configuratorOpen}
        onClose={() => setConfiguratorOpen(false)}
      />

      <BookTourModal
        isOpen={tourOpen}
        onClose={() => setTourOpen(false)}
      />
    </div>
  );
}
