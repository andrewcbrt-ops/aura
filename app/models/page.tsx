'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ModelGallery } from '@/components/ModelGallery';
import { ModelConfiguratorModal } from '@/components/ModelConfiguratorModal';
import { BookTourModal } from '@/components/BookTourModal';
import { TINY_HOME_MODELS } from '@/lib/tiny-homes-data';
import { Check, ArrowRight, Sliders, ShieldCheck, Download, Sparkles } from 'lucide-react';

export default function ModelsPage() {
  const [configuratorOpen, setConfiguratorOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [selectedModelForConfig, setSelectedModelForConfig] = useState<string | undefined>(undefined);

  const handleSelectModel = (modelId: string) => {
    setSelectedModelForConfig(modelId);
    setConfiguratorOpen(true);
  };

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
            <span className="text-amber-400 font-medium">Models</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                The 60ft Collection. <br />
                <span className="text-zinc-400 font-light">Three Architectural Visions.</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed mb-3.5">
                Engineered for rapid 12–16 week manufacturing with zero compromises in ceiling volume, thermal isolation, or material authenticity.
              </p>
              <div className="flex items-center gap-2.5">
                <Link
                  href="/configurator"
                  className="px-4 py-2 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors shadow-md flex items-center gap-1.5"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Launch 3D Configurator</span>
                </Link>
                <button
                  onClick={() => setTourOpen(true)}
                  className="px-3.5 py-2 text-xs font-medium text-white border border-white/15 hover:border-white/30 rounded-md transition-colors"
                >
                  Book Private Tour
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Model Showcase */}
        <ModelGallery
          onSelectModelForConfig={handleSelectModel}
          onOpenTour={() => setTourOpen(true)}
        />

        {/* Side-by-Side Model Comparison Matrix */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 border-b border-white/[0.06]">
          <div className="max-w-3xl mb-6">
            <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-medium mb-1.5">
              Engineering Specs
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              Detailed Architectural Comparison Matrix
            </h2>
            <p className="text-xs text-zinc-400 mt-1 font-light">
              Compare structural envelopes, thermal ratings, off-grid capacities, and turnkey inclusions side-by-side.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-zinc-950">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-zinc-900/50">
                  <th className="p-3 sm:p-3.5 font-mono uppercase text-zinc-400 text-[11px] w-1/4">Specification</th>
                  {TINY_HOME_MODELS.map((m) => (
                    <th key={m.id} className="p-3 sm:p-3.5 font-semibold text-white text-sm w-1/4">
                      {m.name}
                      <div className="font-mono text-amber-300 font-bold text-sm mt-0.5">
                        ${m.basePrice.toLocaleString()}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-zinc-300">
                <tr>
                  <td className="p-4 text-zinc-400 font-medium">Dimensions & Footprint</td>
                  {TINY_HOME_MODELS.map((m) => (
                    <td key={m.id} className="p-4 font-mono">
                      {m.dimensions.length} × {m.dimensions.width} ({m.dimensions.interiorSqFt} sq ft)
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400 font-medium">Interior Cathedral Peak</td>
                  {TINY_HOME_MODELS.map((m) => (
                    <td key={m.id} className="p-4 font-mono">{m.dimensions.ceilingHeight}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400 font-medium">Chassis & Axle Spec</td>
                  {TINY_HOME_MODELS.map((m) => (
                    <td key={m.id} className="p-4 font-mono">{m.specs.chassis}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400 font-medium">Thermal Insulation Shell</td>
                  {TINY_HOME_MODELS.map((m) => (
                    <td key={m.id} className="p-4">{m.specs.insulation}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400 font-medium">Solar & Battery Storage</td>
                  {TINY_HOME_MODELS.map((m) => (
                    <td key={m.id} className="p-4 text-cyan-300 font-mono">{m.specs.solarCapacity}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400 font-medium">Glazing & Openings</td>
                  {TINY_HOME_MODELS.map((m) => (
                    <td key={m.id} className="p-4">{m.specs.glazing}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400 font-medium">Onboard Water Storage</td>
                  {TINY_HOME_MODELS.map((m) => (
                    <td key={m.id} className="p-4 font-mono">{m.specs.waterCapacity}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400 font-medium">Turnkey Manufacturing Time</td>
                  {TINY_HOME_MODELS.map((m) => (
                    <td key={m.id} className="p-4 font-mono text-amber-300">{m.leadTimeWeeks} Weeks</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400 font-medium">Action</td>
                  {TINY_HOME_MODELS.map((m) => (
                    <td key={m.id} className="p-4">
                      <button
                        onClick={() => handleSelectModel(m.id)}
                        className="px-3.5 py-1.5 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded transition-colors whitespace-nowrap"
                      >
                        Customize {m.name.split(' ')[1]}
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Custom Architectural Commissions CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold mb-2">
                Bespoke Architectural Studio
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                Require a Custom 60ft Floor Plan or Layout Modification?
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-light max-w-xl">
                Our in-house architects design customized internal layouts, ADA-compliant accessibility suites, and specialized off-grid utility arrays.
              </p>
            </div>
            <button
              onClick={() => setTourOpen(true)}
              className="px-6 py-3 text-xs font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-md transition-colors shrink-0 whitespace-nowrap shadow-md"
            >
              Consult with Principal Architect
            </button>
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
        initialModelId={selectedModelForConfig}
      />

      <BookTourModal
        isOpen={tourOpen}
        onClose={() => setTourOpen(false)}
      />
    </div>
  );
}
