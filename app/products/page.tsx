'use client';

import React, { useState, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import {
  TINY_HOME_MODELS,
  CONFIGURATOR_OPTIONS,
  FLOOR_PLAN_ZONES,
} from '@/lib/tiny-homes-data';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialModel = searchParams.get('model');
  const validInitialModel =
    initialModel && TINY_HOME_MODELS.some((m) => m.id === initialModel)
      ? initialModel
      : TINY_HOME_MODELS[1].id;

  const [selectedModelId, setSelectedModelId] = useState<string>(validInitialModel);
  const [activeZoneId, setActiveZoneId] = useState<string>(
    FLOOR_PLAN_ZONES[0].id
  );

  const [selectedFinish, setSelectedFinish] = useState<string>('finish-shou-sugi');
  const [selectedGlazing, setSelectedGlazing] = useState<string>('glass-bifold-18ft');
  const [selectedPower, setSelectedPower] = useState<string>('power-solar-mid');
  const [selectedLuxury, setSelectedLuxury] = useState<string[]>(['lux-radiant-floor']);

  const currentModel =
    TINY_HOME_MODELS.find((m) => m.id === selectedModelId) || TINY_HOME_MODELS[1];
  const currentZone =
    FLOOR_PLAN_ZONES.find((z) => z.id === activeZoneId) || FLOOR_PLAN_ZONES[0];

  const finishOpt = CONFIGURATOR_OPTIONS.find((o) => o.id === selectedFinish);
  const glazingOpt = CONFIGURATOR_OPTIONS.find((o) => o.id === selectedGlazing);
  const powerOpt = CONFIGURATOR_OPTIONS.find((o) => o.id === selectedPower);
  const luxuryOpts = CONFIGURATOR_OPTIONS.filter((o) =>
    selectedLuxury.includes(o.id)
  );

  const optionsTotal =
    (finishOpt?.price || 0) +
    (glazingOpt?.price || 0) +
    (powerOpt?.price || 0) +
    luxuryOpts.reduce((sum, item) => sum + item.price, 0);

  const totalPrice = currentModel.basePrice + optionsTotal;

  const toggleLuxury = (id: string) => {
    setSelectedLuxury((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <main className="flex-1 pt-20 pb-12">
      {/* 1. Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-white/[0.06]">
        <div className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-2">
          Pocket Properties Catalog
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white [text-wrap:balance]">
            Models, Floor Plan &amp; Builder
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md leading-relaxed">
            Compare architectural specifications across our three 60-foot residences, inspect the zone-by-zone floor plan, and configure your total build estimate.
          </p>
        </div>
      </section>

      {/* 2. Three Models Lineup */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-white/[0.06]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TINY_HOME_MODELS.map((model) => {
            const isSelected = model.id === selectedModelId;
            return (
              <div
                key={model.id}
                className={`rounded-xl border bg-zinc-950 overflow-hidden flex flex-col justify-between transition-colors ${
                  isSelected ? 'border-amber-400/80' : 'border-white/10'
                }`}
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
                  <div className="p-5 space-y-4">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                          {model.name}
                        </h2>
                        <span className="font-mono tabular-nums text-base font-semibold text-amber-400">
                          ${model.basePrice.toLocaleString()}
                        </span>
                      </div>
                      <div className="text-xs font-mono text-zinc-500 mt-0.5 tabular-nums">
                        {model.dimensions.length} × {model.dimensions.width} · {model.dimensions.interiorSqFt} sq ft
                      </div>
                      <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                        {model.summary}
                      </p>
                    </div>

                    <ul className="space-y-1.5 text-xs text-zinc-300 pt-3 border-t border-white/[0.06]">
                      {model.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 border-t border-white/[0.06] grid grid-cols-2 gap-2 text-[11px]">
                      <div>
                        <span className="text-zinc-500 block">Envelope</span>
                        <span className="text-zinc-200">{model.specs.insulation}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block">Solar</span>
                        <span className="text-zinc-200">{model.specs.solarCapacity}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <a
                    href="#customizer"
                    onClick={() => setSelectedModelId(model.id)}
                    className={`block w-full py-2 text-xs font-semibold rounded-md text-center transition-colors ${
                      isSelected
                        ? 'bg-amber-400 text-zinc-950 hover:bg-amber-300'
                        : 'border border-white/15 text-white hover:border-white/30'
                    }`}
                  >
                    {isSelected ? 'Selected in Builder' : 'Configure This Model'}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Interactive 60ft Floor Plan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-white/[0.06]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-1.5">
              60 ft × 10 ft · Single Level
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
              Interactive Floor Plan
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 bg-zinc-950 border border-white/10 rounded-lg">
            {FLOOR_PLAN_ZONES.map((zone) => (
              <button
                key={zone.id}
                onClick={() => setActiveZoneId(zone.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  activeZoneId === zone.id
                    ? 'bg-amber-400 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {zone.title}
              </button>
            ))}
          </div>
        </div>

        {/* Visual 60ft Track */}
        <div className="rounded-xl border border-white/10 bg-zinc-950 p-4 sm:p-5 mb-4 overflow-x-auto">
          <div className="min-w-[680px] grid grid-cols-12 gap-2 h-32">
            {FLOOR_PLAN_ZONES.map((zone, idx) => {
              const colSpan =
                idx === 0
                  ? 'col-span-3'
                  : idx === 1
                  ? 'col-span-2'
                  : idx === 2
                  ? 'col-span-3'
                  : 'col-span-4';
              const active = zone.id === activeZoneId;
              return (
                <button
                  key={zone.id}
                  onClick={() => setActiveZoneId(zone.id)}
                  className={`${colSpan} rounded-lg border p-3 text-left flex flex-col justify-between transition-colors ${
                    active
                      ? 'border-amber-400 bg-amber-400/10'
                      : 'border-white/10 bg-zinc-900/50 hover:border-white/25'
                  }`}
                >
                  <span className="text-[11px] font-mono text-amber-400">
                    {zone.span}
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-white">{zone.title}</div>
                    <div className="text-[11px] text-zinc-400 font-mono">
                      {zone.dimensions}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Room Summary */}
        <div className="rounded-xl border border-white/10 bg-zinc-950 p-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-6">
            <div className="text-xs font-mono text-amber-400 mb-1">
              {currentZone.dimensions}
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white mb-2">
              {currentZone.title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              {currentZone.summary}
            </p>
          </div>
          <ul className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-zinc-300">
            {currentZone.features.map((feat, i) => (
              <li key={i} className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Customizer & Live Price Estimator */}
      <section id="customizer" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-6">
          <div className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-1.5">
            Live Price Builder
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
            Customize Your Build
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-6">
            {/* Base Model */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2.5">
                1. Base Architecture
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {TINY_HOME_MODELS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedModelId(m.id)}
                    className={`p-3 rounded-lg border text-left transition-colors ${
                      selectedModelId === m.id
                        ? 'border-amber-400 bg-amber-400/10'
                        : 'border-white/10 bg-zinc-950 hover:border-white/25'
                    }`}
                  >
                    <div className="text-xs font-semibold text-white">{m.name}</div>
                    <div className="text-xs font-mono tabular-nums text-amber-400 mt-1">
                      ${m.basePrice.toLocaleString()}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Exterior Cladding */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2.5">
                2. Exterior Cladding
              </h3>
              <div className="space-y-2">
                {CONFIGURATOR_OPTIONS.filter((o) => o.category === 'finish').map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedFinish(opt.id)}
                    className={`w-full p-3 rounded-lg border text-left flex items-center justify-between gap-4 transition-colors ${
                      selectedFinish === opt.id
                        ? 'border-amber-400 bg-amber-400/10'
                        : 'border-white/10 bg-zinc-950 hover:border-white/25'
                    }`}
                  >
                    <div>
                      <div className="text-xs sm:text-sm font-medium text-white">{opt.name}</div>
                      <div className="text-xs text-zinc-400">{opt.summary}</div>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-zinc-200 shrink-0">
                      {opt.price === 0 ? 'Included' : `+$${opt.price.toLocaleString()}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Glazing */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2.5">
                3. Glazing &amp; Openings
              </h3>
              <div className="space-y-2">
                {CONFIGURATOR_OPTIONS.filter((o) => o.category === 'glazing').map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedGlazing(opt.id)}
                    className={`w-full p-3 rounded-lg border text-left flex items-center justify-between gap-4 transition-colors ${
                      selectedGlazing === opt.id
                        ? 'border-amber-400 bg-amber-400/10'
                        : 'border-white/10 bg-zinc-950 hover:border-white/25'
                    }`}
                  >
                    <div>
                      <div className="text-xs sm:text-sm font-medium text-white">{opt.name}</div>
                      <div className="text-xs text-zinc-400">{opt.summary}</div>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-zinc-200 shrink-0">
                      {opt.price === 0 ? 'Included' : `+$${opt.price.toLocaleString()}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Solar */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2.5">
                4. Power &amp; Off-Grid Package
              </h3>
              <div className="space-y-2">
                {CONFIGURATOR_OPTIONS.filter((o) => o.category === 'power').map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedPower(opt.id)}
                    className={`w-full p-3 rounded-lg border text-left flex items-center justify-between gap-4 transition-colors ${
                      selectedPower === opt.id
                        ? 'border-amber-400 bg-amber-400/10'
                        : 'border-white/10 bg-zinc-950 hover:border-white/25'
                    }`}
                  >
                    <div>
                      <div className="text-xs sm:text-sm font-medium text-white">{opt.name}</div>
                      <div className="text-xs text-zinc-400">{opt.summary}</div>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-zinc-200 shrink-0">
                      {opt.price === 0 ? 'Included' : `+$${opt.price.toLocaleString()}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Interior Upgrades */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2.5">
                5. Optional Interior Appointments
              </h3>
              <div className="space-y-2">
                {CONFIGURATOR_OPTIONS.filter((o) => o.category === 'luxury').map((opt) => {
                  const active = selectedLuxury.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      onClick={() => toggleLuxury(opt.id)}
                      className={`w-full p-3 rounded-lg border text-left flex items-center justify-between gap-4 transition-colors ${
                        active
                          ? 'border-amber-400 bg-amber-400/10'
                          : 'border-white/10 bg-zinc-950 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                            active
                              ? 'border-amber-400 bg-amber-400 text-zinc-950'
                              : 'border-white/25'
                          }`}
                        >
                          {active && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                        <div>
                          <div className="text-xs sm:text-sm font-medium text-white">{opt.name}</div>
                          <div className="text-xs text-zinc-400">{opt.summary}</div>
                        </div>
                      </div>
                      <span className="text-xs font-mono tabular-nums text-zinc-200 shrink-0">
                        +${opt.price.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Price Summary */}
          <div className="lg:col-span-5 rounded-xl border border-white/10 bg-zinc-950 p-5 space-y-4 lg:sticky lg:top-20">
            <div className="relative aspect-[16/9] rounded-lg overflow-hidden border border-white/10">
              <Image
                src={currentModel.image}
                alt={currentModel.name}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-white/[0.06]">
                <span className="text-zinc-300 font-medium">{currentModel.name}</span>
                <span className="font-mono tabular-nums text-white">
                  ${currentModel.basePrice.toLocaleString()}
                </span>
              </div>
              {finishOpt && (
                <div className="flex justify-between py-1 border-b border-white/[0.06]">
                  <span className="text-zinc-400">{finishOpt.name}</span>
                  <span className="font-mono tabular-nums text-zinc-200">
                    {finishOpt.price === 0 ? 'Included' : `+$${finishOpt.price.toLocaleString()}`}
                  </span>
                </div>
              )}
              {glazingOpt && (
                <div className="flex justify-between py-1 border-b border-white/[0.06]">
                  <span className="text-zinc-400">{glazingOpt.name}</span>
                  <span className="font-mono tabular-nums text-zinc-200">
                    {glazingOpt.price === 0 ? 'Included' : `+$${glazingOpt.price.toLocaleString()}`}
                  </span>
                </div>
              )}
              {powerOpt && (
                <div className="flex justify-between py-1 border-b border-white/[0.06]">
                  <span className="text-zinc-400">{powerOpt.name}</span>
                  <span className="font-mono tabular-nums text-zinc-200">
                    {powerOpt.price === 0 ? 'Included' : `+$${powerOpt.price.toLocaleString()}`}
                  </span>
                </div>
              )}
              {luxuryOpts.map((opt) => (
                <div key={opt.id} className="flex justify-between py-1 border-b border-white/[0.06]">
                  <span className="text-zinc-400">{opt.name}</span>
                  <span className="font-mono tabular-nums text-amber-300">
                    +${opt.price.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-mono uppercase text-zinc-400">
                  Total Build Estimate
                </span>
                <span className="text-2xl font-bold font-mono tabular-nums text-white">
                  ${totalPrice.toLocaleString()}
                </span>
              </div>
            </div>

            <Link
              href={`/contact?model=${encodeURIComponent(currentModel.name)}&total=${totalPrice}`}
              className="w-full py-2.5 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors flex items-center justify-center gap-2"
            >
              <span>Reserve Build Slot</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="flex items-center gap-2 text-[11px] text-zinc-400 pt-1">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Includes complete architectural drawings and stamped engineering certification.</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-100 flex flex-col">
      <Navbar />
      <Suspense fallback={<div className="flex-1 pt-24 max-w-7xl mx-auto px-4 text-xs text-zinc-400">Loading models...</div>}>
        <ProductsContent />
      </Suspense>
      <Footer />
    </div>
  );
}
