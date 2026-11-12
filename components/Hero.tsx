'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles, Layers, ShieldCheck, Sun, Maximize2 } from 'lucide-react';

interface HeroProps {
  onOpenConfigurator: () => void;
  onOpenTour: () => void;
}

export function Hero({ onOpenConfigurator, onOpenTour }: HeroProps) {
  const [activeView, setActiveView] = useState<'exterior' | 'interior'>('exterior');

  return (
    <section className="relative pt-20 pb-10 md:pt-24 md:pb-14 overflow-hidden border-b border-white/[0.06]">
      {/* Subtle ambient lighting glows */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-amber-500/[0.07] rounded-full blur-[140px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-20 right-10 w-[400px] h-[300px] bg-cyan-500/[0.04] rounded-full blur-[120px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Kicker - clean unboxed typography with separator */}
        <div className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-zinc-400 mb-3">
          <span className="text-amber-400 font-semibold">Architectural Series</span>
          <span aria-hidden="true" className="text-zinc-600">·</span>
          <span>60ft Monolithic Footprint</span>
          <span aria-hidden="true" className="text-zinc-600">·</span>
          <span>540 Sq Ft Living Area</span>
        </div>

        {/* Headline & Description Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-6">
          <div className="lg:col-span-8">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-[1.05] [text-wrap:balance]">
              Live Light. <br />
              <span className="bg-gradient-to-r from-zinc-100 via-zinc-200 to-amber-200/90 bg-clip-text text-transparent">
                Live Free.
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-end">
            <p className="text-sm sm:text-base text-zinc-300/90 leading-relaxed mb-4 font-light">
              540 square feet of uninterrupted architectural sanctuary. Engineered on a 60-foot chassis with panoramic triple-glazed glass, off-grid autonomy, and bespoke Scandinavian interior craftsmanship.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/models"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-all shadow-[0_0_25px_rgba(251,191,36,0.25)] active:scale-[0.98]"
              >
                <span>Explore Models</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={onOpenTour}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-zinc-200 hover:text-white border border-white/15 hover:border-white/30 rounded-md transition-all bg-white/[0.03] hover:bg-white/[0.06]"
              >
                <span>Book Private Tour</span>
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Hero Showcase Viewport */}
        <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-zinc-950 shadow-2xl group">
          {/* Main Visual Container */}
          <div className="relative aspect-[16/9] w-full min-h-[280px] sm:min-h-[380px] max-h-[500px] transition-all duration-700">
            <Image
              src={
                activeView === 'exterior'
                  ? '/images/hero_exterior.jpg'
                  : '/images/interior_living.jpg'
              }
              alt={
                activeView === 'exterior'
                  ? 'AURA 60 modern charred cedar tiny home exterior at dusk'
                  : 'AURA 60 luxury interior living room with panoramic glass'
              }
              fill
              priority
              className="object-cover transition-transform duration-1000 group-hover:scale-[1.01]"
              referrerPolicy="no-referrer"
            />

            {/* Gradient Scrim for Contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

            {/* View Switcher Tabs (Functional interactive button segmented control) */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 flex items-center gap-1 p-1 bg-black/60 backdrop-blur-md rounded-lg border border-white/15">
              <button
                onClick={() => setActiveView('exterior')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-all ${
                  activeView === 'exterior'
                    ? 'bg-amber-400 text-zinc-950 font-semibold shadow-sm'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                Exterior Architecture
              </button>
              <button
                onClick={() => setActiveView('interior')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-all ${
                  activeView === 'interior'
                    ? 'bg-amber-400 text-zinc-950 font-semibold shadow-sm'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                Interior Living Suite
              </button>
            </div>

            {/* Top Right Quick Action */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
              <button
                onClick={onOpenConfigurator}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-md transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Launch 3D Configurator</span>
                <span className="sm:hidden">Configure</span>
              </button>
            </div>

            {/* Bottom Overlay Info Strip */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-mono uppercase tracking-widest text-amber-300/90 font-medium">
                  {activeView === 'exterior'
                    ? 'Yakisugi Charred Timber & Cantilevered Deck'
                    : 'Microcement Hearth, White Oak & Bouclé Lounge'}
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold text-white">
                  {activeView === 'exterior'
                    ? 'The Obsidian Monolith 60 Edition'
                    : 'Grand Open-Concept Spatial Pavilion'}
                </h3>
              </div>

              <div className="flex items-center gap-4 bg-black/50 backdrop-blur-md px-4 py-2.5 rounded-lg border border-white/10 shrink-0">
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">Starting at</div>
                  <div className="text-lg font-bold font-mono tabular-nums text-white">$178,000</div>
                </div>
                <div className="h-7 w-[1px] bg-white/15" />
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">Financing</div>
                  <div className="text-sm font-semibold font-mono tabular-nums text-amber-300">$1,140/mo</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Proof & Metric Strip below Hero */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          <div className="p-3 sm:p-3.5 rounded-xl border border-white/[0.08] bg-zinc-900/40">
            <div className="text-[11px] text-zinc-400 mb-0.5">Total Continuous Length</div>
            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-white">60′ 0″</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Triple-axle steel chassis</div>
          </div>

          <div className="p-3 sm:p-3.5 rounded-xl border border-white/[0.08] bg-zinc-900/40">
            <div className="text-[11px] text-zinc-400 mb-0.5">Interior Footprint</div>
            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-white">540 sq ft</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">10.5 ft cathedral ceilings</div>
          </div>

          <div className="p-3 sm:p-3.5 rounded-xl border border-white/[0.08] bg-zinc-900/40">
            <div className="text-[11px] text-zinc-400 mb-0.5">Thermal Performance</div>
            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-white">R-38 / R-24</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Triple-pane Low-E argon</div>
          </div>

          <div className="p-3 sm:p-3.5 rounded-xl border border-white/[0.08] bg-zinc-900/40">
            <div className="text-[11px] text-zinc-400 mb-0.5">Production Lead Time</div>
            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-white">12–14 wks</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Nationwide delivery</div>
          </div>
        </div>
      </div>
    </section>
  );
}
