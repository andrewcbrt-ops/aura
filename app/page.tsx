'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import {
  TINY_HOME_MODELS,
  HOME_PILLARS,
  ESSENTIAL_TESTIMONIALS,
} from '@/lib/tiny-homes-data';
import { ArrowRight, Star } from 'lucide-react';

export default function HomePage() {
  const [heroView, setHeroView] = useState<'exterior' | 'interior'>('exterior');

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-100 flex flex-col">
      <Navbar />

      <main className="flex-1 pt-16">
        {/* 1. Hero Section */}
        <section className="py-10 md:py-14 border-b border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
              <span className="text-amber-400 font-semibold">Pocket Properties</span>
              <span aria-hidden="true">·</span>
              <span>60 ft Steel Chassis</span>
              <span aria-hidden="true">·</span>
              <span>540 sq ft Single-Level</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-6">
              <div className="lg:col-span-7">
                <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-[1.05] [text-wrap:balance]">
                  Live Light. <span className="text-zinc-400 font-normal">Live Free.</span>
                </h1>
              </div>

              <div className="lg:col-span-5">
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-4">
                  Full-scale architectural living engineered into a sixty-foot single-level footprint. Built with triple-pane glass, sustainable timber joinery, and solar autonomy.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>Explore Models</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium text-white border border-white/15 hover:border-white/30 rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>Book Consultation</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Hero Showcase Viewport */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-zinc-950">
              <div className="relative aspect-[16/9] w-full min-h-[280px] max-h-[480px]">
                <Image
                  src={
                    heroView === 'exterior'
                      ? '/images/hero_exterior.jpg'
                      : '/images/interior_living.jpg'
                  }
                  alt={
                    heroView === 'exterior'
                      ? 'Pocket Properties Obsidian Monolith 60 charred cedar exterior at dusk'
                      : 'Pocket Properties sunlit living interior with panoramic glass'
                  }
                  fill
                  priority
                  className="object-cover transition-opacity duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                {/* Interactive Segmented View Switcher */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-1 p-1 bg-black/65 backdrop-blur-md rounded-lg border border-white/15">
                  <button
                    onClick={() => setHeroView('exterior')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      heroView === 'exterior'
                        ? 'bg-amber-400 text-zinc-950 font-semibold'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    Exterior
                  </button>
                  <button
                    onClick={() => setHeroView('interior')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      heroView === 'interior'
                        ? 'bg-amber-400 text-zinc-950 font-semibold'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    Interior
                  </button>
                </div>

                {/* Bottom Overlay Price Anchor */}
                <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <div className="text-xs font-mono text-amber-300 uppercase tracking-wider">
                      {heroView === 'exterior'
                        ? 'Charred Cypress & Cantilevered Deck'
                        : 'White Oak Millwork & Panoramic Glass'}
                    </div>
                    <h2 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-semibold text-white">
                      {heroView === 'exterior'
                        ? 'The Obsidian Monolith 60'
                        : '10.5 ft Ceiling Great Room'}
                    </h2>
                  </div>
                  <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10 text-xs font-mono tabular-nums self-start sm:self-auto">
                    <span className="text-zinc-400">Starting at </span>
                    <span className="text-white font-semibold text-sm">$178,000</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
              <div className="p-3.5 rounded-xl border border-white/[0.08] bg-zinc-900/40">
                <div className="text-xs text-zinc-400">Length</div>
                <div className="text-xl font-semibold font-mono tabular-nums text-white mt-0.5">
                  60 ft
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-white/[0.08] bg-zinc-900/40">
                <div className="text-xs text-zinc-400">Living Area</div>
                <div className="text-xl font-semibold font-mono tabular-nums text-white mt-0.5">
                  540 sq ft
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-white/[0.08] bg-zinc-900/40">
                <div className="text-xs text-zinc-400">Insulation</div>
                <div className="text-xl font-semibold font-mono tabular-nums text-white mt-0.5">
                  R-38 to R-50
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-white/[0.08] bg-zinc-900/40">
                <div className="text-xs text-zinc-400">Build Time</div>
                <div className="text-xl font-semibold font-mono tabular-nums text-white mt-0.5">
                  12–16 wks
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Primary Offerings Preview (Distinct from Products spec sheet) */}
        <section className="py-12 md:py-16 border-b border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-1.5">
                  60ft Collection
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                  Three Signature Models
                </h2>
              </div>
              <Link
                href="/products"
                className="text-xs font-medium text-amber-400 hover:text-amber-300 inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>Compare specs &amp; floor plan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TINY_HOME_MODELS.map((model) => (
                <div
                  key={model.id}
                  className="rounded-xl border border-white/10 bg-zinc-950 overflow-hidden flex flex-col justify-between hover:border-white/20 transition-colors"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full bg-zinc-900">
                      <Image
                        src={model.image}
                        alt={model.name}
                        fill
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                          {model.name}
                        </h3>
                        <span className="font-mono tabular-nums text-sm font-semibold text-amber-400">
                          ${model.basePrice.toLocaleString()}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                        {model.homePitch}
                      </p>
                      <div className="mt-4 pt-3 border-t border-white/[0.06] space-y-1.5 text-xs text-zinc-400">
                        <div className="flex justify-between">
                          <span>Cladding</span>
                          <span className="text-zinc-200">{model.homeMaterial}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Ceiling Height</span>
                          <span className="text-zinc-200 font-mono tabular-nums">
                            {model.dimensions.ceilingHeight}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Lead Time</span>
                          <span className="text-zinc-200 font-mono tabular-nums">
                            {model.leadTimeWeeks} weeks
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2">
                    <Link
                      href={`/products?model=${model.id}#customizer`}
                      className="block w-full py-2 text-xs font-semibold text-center text-white border border-white/15 hover:border-amber-400 hover:text-amber-300 rounded-md transition-colors"
                    >
                      Configure Model
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Core Value Proposition */}
        <section className="py-12 md:py-16 border-b border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <div className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-1.5">
                Why Pocket Properties
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Residential Scale, Ready for Remote Land
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HOME_PILLARS.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl border border-white/10 bg-zinc-950"
                >
                  <div className="text-xs font-mono text-amber-400 mb-2">0{idx + 1}.</div>
                  <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Key Trust Signals & Testimonials */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Certification Bar */}
            <div className="pb-8 mb-8 border-b border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-400">
              <span>SINGLE-LEVEL 60FT ARCHITECTURE</span>
              <span>TRIPLE-GLAZED LOW-E SHELL</span>
              <span>10-YEAR STRUCTURAL WARRANTY</span>
              <span>TURNKEY CRANE DELIVERY</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ESSENTIAL_TESTIMONIALS.map((t, idx) => (
                <div
                  key={idx}
                  className="p-5 sm:p-6 rounded-xl border border-white/10 bg-zinc-950 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-1 text-amber-400 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm text-zinc-200 leading-relaxed mb-4">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/[0.06] text-xs">
                    <div className="font-semibold text-white">{t.author}</div>
                    <div className="text-zinc-400 mt-0.5">{t.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
