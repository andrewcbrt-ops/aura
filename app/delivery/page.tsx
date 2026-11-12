'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ShippingEstimator } from '@/components/ShippingEstimator';
import { ModelConfiguratorModal } from '@/components/ModelConfiguratorModal';
import { BookTourModal } from '@/components/BookTourModal';
import { Truck, MapPin, Compass, Shield, CheckCircle, Sliders, ArrowRight } from 'lucide-react';

export default function DeliveryPage() {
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
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-500 mb-3">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-amber-400 font-medium">Delivery & Logistics</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                White-Glove Transport. <br />
                <span className="text-zinc-400 font-light">Direct to Your Land.</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed mb-3.5">
                From route permits and pilot escort vehicles to 50-ton crane touchdown, our specialized heavy-haul logistics division manages every mile.
              </p>
              <div className="flex items-center gap-3">
                <Link
                  href="/configurator"
                  className="px-5 py-2 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors shadow-md flex items-center gap-1.5"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Configure Delivery</span>
                </Link>
                <button
                  onClick={() => setTourOpen(true)}
                  className="px-4 py-2 text-xs font-medium text-white border border-white/15 hover:border-white/30 rounded-md transition-colors"
                >
                  Request Site Survey
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Estimator Component */}
        <ShippingEstimator />

        {/* 4-Step Logistics Process */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 border-b border-white/[0.06]">
          <div className="max-w-3xl mb-6">
            <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-medium mb-1.5">
              Logistics Workflow
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              The 4-Step White-Glove Touchdown Protocol
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-2">
              <div className="w-7 h-7 rounded bg-amber-400/10 text-amber-400 flex items-center justify-center font-mono text-xs font-bold">
                01
              </div>
              <h3 className="text-sm font-semibold text-white">Satellite Topography Survey</h3>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Our logistics engineers analyze satellite 3D scans of your parcel to verify road turning radiuses, powerline heights, tree clearances, and soil compaction.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-2">
              <div className="w-7 h-7 rounded bg-amber-400/10 text-amber-400 flex items-center justify-center font-mono text-xs font-bold">
                02
              </div>
              <h3 className="text-sm font-semibold text-white">State DOT Permits & Escort</h3>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Because 60 feet is an oversized commercial load, we obtain state highway permits across all transit states and schedule licensed front and chase pilot vehicles.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-2">
              <div className="w-7 h-7 rounded bg-amber-400/10 text-amber-400 flex items-center justify-center font-mono text-xs font-bold">
                03
              </div>
              <h3 className="text-sm font-semibold text-white">Crane Placement</h3>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                A certified 50-ton hydraulic all-terrain crane coordinates with the heavy transport driver to hoist the 60ft chassis over obstacles and onto your foundation.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-2">
              <div className="w-7 h-7 rounded bg-amber-400/10 text-amber-400 flex items-center justify-center font-mono text-xs font-bold">
                04
              </div>
              <h3 className="text-sm font-semibold text-white">Turnkey Commissioning</h3>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Our commissioning technician connects your 50A power or solar banks, tests water filtration lines, verifies climate HVAC mini-split, and hands over keys.
              </p>
            </div>
          </div>
        </section>

        {/* Foundation Systems Guide */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="max-w-3xl mb-5">
            <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-medium mb-1.5">
              Site Readiness
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              Three Approved Foundation Systems
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-zinc-950">
              <h3 className="text-sm font-semibold text-white">Gravel Pad & Timber Skids</h3>
              <div className="text-[11px] font-mono text-amber-400 mt-0.5">Easiest & Most Cost-Effective</div>
              <p className="text-xs text-zinc-400 mt-2 font-light leading-relaxed">
                6 to 8 inches of compacted 3/4-minus crushed rock framed by pressure-treated timber skids. Provides natural drainage and zero concrete curing downtime.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-zinc-950">
              <h3 className="text-sm font-semibold text-white">Concrete Helical Piers</h3>
              <div className="text-[11px] font-mono text-amber-400 mt-0.5">Ideal for Slopes & Rocky Soil</div>
              <p className="text-xs text-zinc-400 mt-2 font-light leading-relaxed">
                Engineered steel ground screws or concrete piers bored below frost depth. Elevates the 60ft home off the grade to capture panoramic views and protect native vegetation.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-zinc-950">
              <h3 className="text-sm font-semibold text-white">Permanent Concrete Slab / Stem Wall</h3>
              <div className="text-[11px] font-mono text-amber-400 mt-0.5">Permanent Real-Estate ADU Deeding</div>
              <p className="text-xs text-zinc-400 mt-2 font-light leading-relaxed">
                Poured reinforced concrete foundation with seismic tie-downs. Used when classifying the unit as a permanent real-estate-taxed accessory dwelling unit.
              </p>
            </div>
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
