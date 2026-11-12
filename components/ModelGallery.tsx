'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { TINY_HOME_MODELS, TinyHomeModel } from '@/lib/tiny-homes-data';
import { ArrowUpRight, Check, Sliders, Shield, Zap, Sparkles, ChevronRight } from 'lucide-react';

interface ModelGalleryProps {
  onSelectModelForConfig?: (modelId: string) => void;
  onOpenTour?: () => void;
}

export function ModelGallery({ onSelectModelForConfig, onOpenTour }: ModelGalleryProps) {
  const [selectedId, setSelectedId] = useState<string>(TINY_HOME_MODELS[0].id);

  const currentModel =
    TINY_HOME_MODELS.find((m) => m.id === selectedId) || TINY_HOME_MODELS[0];

  return (
    <section id="models" className="py-12 md:py-16 border-b border-white/[0.06] bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-medium mb-1.5">
              The 60ft Collection
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight">
              Three Distinct Architectural Visions.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md font-light">
            Each model is pre-engineered for rapid 12–16 week manufacturing, fully customizable with our bespoke finish and off-grid packages.
          </p>
        </div>

        {/* Model Selector Tabs (Interactive segmented buttons) */}
        <div className="flex flex-wrap items-center gap-2 p-1 bg-zinc-900/80 border border-white/10 rounded-xl mb-5 w-fit">
          {TINY_HOME_MODELS.map((model) => (
            <button
              key={model.id}
              onClick={() => setSelectedId(model.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all ${
                selectedId === model.id
                  ? 'bg-amber-400 text-zinc-950 font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {model.name}
            </button>
          ))}
        </div>

        {/* Active Model Spotlight Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Left Column: Model Image Showcase (7-col) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-white/10 bg-zinc-950 group">
              <Image
                src={currentModel.image}
                alt={currentModel.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

              {/* Badges on image */}
              <div className="absolute top-4 left-4 flex items-center gap-2 text-xs font-mono bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/15 text-zinc-200">
                <span>{currentModel.dimensions.length}</span>
                <span aria-hidden="true" className="text-zinc-500">·</span>
                <span>{currentModel.dimensions.interiorSqFt} SQ FT</span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-amber-300">
                    Lead Time: {currentModel.leadTimeWeeks} Weeks
                  </div>
                  <div className="text-xl sm:text-2xl font-semibold text-white">
                    {currentModel.name}
                  </div>
                </div>

                {onSelectModelForConfig ? (
                  <button
                    onClick={() => onSelectModelForConfig(currentModel.id)}
                    className="px-3.5 py-2 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors flex items-center gap-1.5 shadow-md"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Configure This Model</span>
                  </button>
                ) : (
                  <Link
                    href="/configurator"
                    className="px-3.5 py-2 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors flex items-center gap-1.5 shadow-md"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Configure This Model</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Quick Thumbnail Navigation */}
            <div className="grid grid-cols-3 gap-2 mt-2.5">
              {TINY_HOME_MODELS.map((model) => (
                <button
                  key={model.id}
                  onClick={() => setSelectedId(model.id)}
                  className={`text-left p-2.5 rounded-xl border transition-all ${
                    selectedId === model.id
                      ? 'border-amber-400/80 bg-zinc-900/90 shadow-[0_0_15px_rgba(251,191,36,0.1)]'
                      : 'border-white/10 bg-zinc-950/60 hover:border-white/20'
                  }`}
                >
                  <div className="text-xs font-semibold text-white truncate">{model.name}</div>
                  <div className="text-[11px] font-mono tabular-nums text-zinc-400 mt-0.5">
                    ${model.basePrice.toLocaleString()}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Deep Architectural Specifications (5-col) */}
          <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-zinc-950 p-4 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3 pb-3 border-b border-white/[0.08]">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Base Price</div>
                  <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-white">
                    ${currentModel.basePrice.toLocaleString()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Financing From</div>
                  <div className="text-base sm:text-lg font-semibold font-mono tabular-nums text-amber-400">
                    ${currentModel.monthlyEstimate}/mo
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed mb-3.5">
                {currentModel.description}
              </p>

              {/* Highlights */}
              <div className="space-y-1.5 mb-3.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Standard Inclusions
                </div>
                {currentModel.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                    <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {/* Technical Spec List */}
              <div className="pt-3 border-t border-white/[0.08] space-y-1.5 text-xs">
                <div className="flex justify-between py-0.5 border-b border-white/[0.04]">
                  <span className="text-zinc-500">Thermal Envelope</span>
                  <span className="text-zinc-200 font-medium text-right max-w-[240px] truncate">{currentModel.specs.insulation}</span>
                </div>
                <div className="flex justify-between py-0.5 border-b border-white/[0.04]">
                  <span className="text-zinc-500">Solar & Power</span>
                  <span className="text-zinc-200 font-medium text-right max-w-[240px] truncate">{currentModel.specs.solarCapacity}</span>
                </div>
                <div className="flex justify-between py-0.5 border-b border-white/[0.04]">
                  <span className="text-zinc-500">Glazing Package</span>
                  <span className="text-zinc-200 font-medium text-right max-w-[240px] truncate">{currentModel.specs.glazing}</span>
                </div>
                <div className="flex justify-between py-0.5 border-b border-white/[0.04]">
                  <span className="text-zinc-500">HVAC Climate</span>
                  <span className="text-zinc-200 font-medium text-right max-w-[240px] truncate">{currentModel.specs.hvac}</span>
                </div>
                <div className="flex justify-between py-0.5">
                  <span className="text-zinc-500">Best Suited For</span>
                  <span className="text-amber-300/90 font-medium text-right max-w-[220px] truncate">{currentModel.suitableFor}</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-4 pt-3.5 border-t border-white/[0.08] flex flex-col sm:flex-row gap-2.5">
              {onSelectModelForConfig ? (
                <button
                  onClick={() => onSelectModelForConfig(currentModel.id)}
                  className="flex-1 py-2.5 px-4 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-all flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(251,191,36,0.2)]"
                >
                  <span>Customize & Pricing</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              ) : (
                <Link
                  href="/configurator"
                  className="flex-1 py-2.5 px-4 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-all flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(251,191,36,0.2)]"
                >
                  <span>Customize & Pricing</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              )}

              {onOpenTour ? (
                <button
                  onClick={onOpenTour}
                  className="py-2.5 px-4 text-xs font-medium text-zinc-300 hover:text-white border border-white/15 hover:border-white/25 rounded-md transition-colors text-center"
                >
                  Virtual Walkthrough
                </button>
              ) : (
                <Link
                  href="/floorplan"
                  className="py-2.5 px-4 text-xs font-medium text-zinc-300 hover:text-white border border-white/15 hover:border-white/25 rounded-md transition-colors text-center"
                >
                  Virtual Walkthrough
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
