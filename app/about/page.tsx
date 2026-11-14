'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BUILD_STEPS, ESSENTIAL_FAQS } from '@/lib/tiny-homes-data';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-100 flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20 pb-12">
        {/* 1. Hero Story */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 border-b border-white/[0.06]">
          <div className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-2">
            About Pocket Properties
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight [text-wrap:balance]">
                Engineered in Oregon. <span className="text-zinc-400 font-normal">Built for Permanence.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                Every Pocket Properties residence is assembled indoors at our Timberline Way workshop using structural steel, kiln-dried hardwoods, and zero-VOC finishes. Capped annual production ensures exacting millwork and weather-tight joints on every unit.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors"
              >
                <span>View 60ft Models</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* 2. 4-Step Build & Delivery Protocol */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 border-b border-white/[0.06]">
          <div className="max-w-2xl mb-6">
            <div className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-1.5">
              From Factory to Land
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Four-Step Delivery Workflow
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {BUILD_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-2"
              >
                <div className="text-xs font-mono font-semibold text-amber-400">
                  {item.step}.
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Engineering Standards & Approved Foundations */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 border-b border-white/[0.06]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 sm:p-6 rounded-xl border border-white/10 bg-zinc-950">
              <div className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-1.5">
                Core Standards
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white mb-4">
                Built Beyond Residential Code
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Steel Chassis:</strong> 30,000 lb triple-axle frame certified to ANSI A119.5 &amp; NFPA 1192.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Moisture Shield:</strong> Marine-grade aluminum flashing and standing-seam metal roofing.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Healthy Interior:</strong> Zero-VOC finishes, ERV fresh-air exchange, and FSC-certified millwork.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Envelope Coverage:</strong> 5-year weatherproof shell coverage paired with heavy seismic bracing.</span>
                </li>
              </ul>
            </div>

            <div className="p-5 sm:p-6 rounded-xl border border-white/10 bg-zinc-950">
              <div className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-1.5">
                Site Readiness
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white mb-4">
                Three Approved Foundation Options
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-zinc-300">
                <li>
                  <div className="font-semibold text-white">1. Compacted Gravel Pad &amp; Timber Skids</div>
                  <p className="text-xs text-zinc-400 mt-0.5">Fastest, lowest-cost setup for level rural parcels with natural drainage.</p>
                </li>
                <li>
                  <div className="font-semibold text-white">2. Concrete Helical Piers</div>
                  <p className="text-xs text-zinc-400 mt-0.5">Ideal for sloped lots or rocky soil—installs in one day with minimal ground disruption.</p>
                </li>
                <li>
                  <div className="font-semibold text-white">3. Poured Concrete Slab / Stem Wall</div>
                  <p className="text-xs text-zinc-400 mt-0.5">Used when deeding your unit as a permanent real-estate ADU.</p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Essential FAQs */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
          <div className="mb-6">
            <div className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-1.5">
              Common Questions
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
              Planning, Zoning &amp; Site Readiness
            </h2>
          </div>

          <div className="space-y-2.5">
            {ESSENTIAL_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-white/10 bg-zinc-950 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-amber-400' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-2 border-t border-white/[0.06] text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
