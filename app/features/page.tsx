'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BentoFeatures } from '@/components/BentoFeatures';
import { ModelConfiguratorModal } from '@/components/ModelConfiguratorModal';
import { BookTourModal } from '@/components/BookTourModal';
import {
  ShieldCheck,
  Zap,
  Leaf,
  Home,
  Droplet,
  Sparkles,
  Flame,
  Layers,
  ArrowRight,
  Sliders,
  CheckCircle2,
} from 'lucide-react';

export default function FeaturesPage() {
  const [configuratorOpen, setConfiguratorOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  const pillars = [
    {
      title: 'Monolithic Heavy-Gauge Steel Chassis',
      subtitle: 'Engineered for 30,000 lb GVWR & Seismic Resilience',
      description:
        'Standard tiny homes flex and twist over road transport because they use repurposed utility trailers. Every AURA 60 chassis is custom fabricated from 10-inch structural I-beams with electro-galvanized rustproofing, triple 10,000-lb Dexter torsion axles, and hydraulic leveling outriggers.',
      specs: [
        'Triple-axle Dexter electric-over-hydraulic brakes',
        'Engineered outriggers for level placement on any slope',
        'Continuous 60ft longitudinal steel stringers',
        'DOT compliant commercial transport certified',
      ],
      icon: Home,
    },
    {
      title: 'Airtight R-38 Biophilic Thermal Shell',
      subtitle: 'Havelock Sheep’s Wool & Fire-Charred Shou Sugi Ban',
      description:
        'We reject synthetic fiberglass and toxic off-gassing foams. Our exterior wall cavities are packed with 100% pure New Zealand Havelock sheep wool—naturally flame-resistant, sound-dampening (STC 52), and moisture-regulating. Clad in Yakisugi charred cedar that never requires painting or restaining for 80+ years.',
      specs: [
        'R-38 Continuous ceiling / R-24 exterior wall envelope',
        'Class-A wildfire ember resistant charred facade',
        'Zero-VOC certified interior primers, stains, and oils',
        'Triple-glazed argon filled Low-E architectural glass',
      ],
      icon: Leaf,
    },
    {
      title: 'Complete Autonomous Off-Grid Infrastructure',
      subtitle: 'Up to 12 kW Solar Array + 30 kWh Lithium Energy Bank',
      description:
        'Live untethered on remote mountain ridges or desert acreage. The Alpine Expedition and optional off-grid packages feature an integrated solar canopy, smart micro-inverters, and cold-weather heated lithium iron phosphate (LFP) batteries designed for 6,000+ deep discharge cycles.',
      specs: [
        'Roof canopy bifacial solar panels (up to 12 kW peak)',
        '30 kWh LiFePO4 battery storage with smart thermal management',
        'Whisper-quiet LP propane or bio-fuel backup auto-generator',
        'Victron Energy real-time satellite telemetry & mobile monitoring',
      ],
      icon: Zap,
    },
    {
      title: 'Potable Water Harvesting & Advanced Sanitation',
      subtitle: '250-Gal Heated Storage + 0.1-Micron UV Filtration',
      description:
        'Equipped with continuous architectural rain gutters that route into heated underbelly fresh water holding tanks. Multi-stage filtration removes sediment, bacteria, and microplastics with 0.1-micron ceramic filters and high-intensity ultraviolet sterilization.',
      specs: [
        '250-gallon heated potable freshwater supply tank',
        'Multi-stage filtration with secondary UV sterilizer',
        'Greywater bypass valve for non-potable landscape irrigation',
        'Choice of Separett Villa urine-diverting or Cinderella incinerating commode',
      ],
      icon: Droplet,
    },
    {
      title: 'Residential Master Craftsmanship & Finishes',
      subtitle: 'Fisher & Paykel Suite, Microcement & Hinoki Cedar',
      description:
        'Every touchpoint matches multi-million-dollar custom architecture. Enjoy seamless curbless microcement showers, Japanese Hinoki cedar soaking tubs, custom blonde European oak cabinetry with Blum soft-close hardware, and full-size induction cooking appliances.',
      specs: [
        'Fisher & Paykel integrated panel-ready refrigerator and induction cooktop',
        'Hydronic radiant in-floor heating beneath seamless microcement',
        'Lutron smart architectural lighting scenes and motorized blackout shades',
        'Sonance invisible architectural flush-mount ceiling audio',
      ],
      icon: Sparkles,
    },
  ];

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
            <span className="text-amber-400 font-medium">Features & Engineering</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                Architectural Integrity. <br />
                <span className="text-zinc-400 font-light">Zero Small-Space Compromises.</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed mb-3.5">
                Discover the structural, thermal, and material standards that separate AURA 60 from temporary trailers and RV park replicas.
              </p>
              <div className="flex items-center gap-2.5">
                <Link
                  href="/configurator"
                  className="px-4 py-2 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors shadow-md flex items-center gap-1.5"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Configure Your Build</span>
                </Link>
                <Link
                  href="/floorplan"
                  className="px-3.5 py-2 text-xs font-medium text-white border border-white/15 hover:border-white/30 rounded-md transition-colors"
                >
                  View Floor Plan
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid Component */}
        <BentoFeatures />

        {/* Detailed Feature Pillars */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 border-b border-white/[0.06]">
          <div className="max-w-3xl mb-6">
            <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-medium mb-1.5">
              Deep Engineering Breakdown
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Five Core Architectural Systems
            </h2>
            <p className="text-xs text-zinc-400 mt-1 font-light">
              Every system is manufactured to residential building standards with full third-party engineering inspection.
            </p>
          </div>

          <div className="space-y-5">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-zinc-950 p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start hover:border-white/20 transition-all"
                >
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-amber-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-mono uppercase tracking-wider text-amber-400">
                          System 0{idx + 1}
                        </div>
                        <h3 className="text-xl sm:text-2xl font-semibold text-white">
                          {pillar.title}
                        </h3>
                      </div>
                    </div>
                    <div className="text-xs font-mono text-zinc-400">{pillar.subtitle}</div>
                    <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="lg:col-span-5 rounded-xl border border-white/[0.08] bg-zinc-900/60 p-6 space-y-3">
                    <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                      Engineering Specifications
                    </div>
                    {pillar.specs.map((spec, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quality Certifications Strip */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-white/10 bg-zinc-950">
              <ShieldCheck className="w-6 h-6 text-amber-400 mb-3" />
              <h4 className="text-base font-semibold text-white">ANSI A119.5 & NFPA 1192</h4>
              <p className="text-xs text-zinc-400 mt-2 font-light leading-relaxed">
                Certified Park Model Recreational Vehicle (PMRV) classification allows nationwide placement without complex local standard building department foundation permits.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-white/10 bg-zinc-950">
              <Flame className="w-6 h-6 text-amber-400 mb-3" />
              <h4 className="text-base font-semibold text-white">Class-A Wildfire Resilience</h4>
              <p className="text-xs text-zinc-400 mt-2 font-light leading-relaxed">
                Yakisugi fire-charred cedar timber combined with non-combustible Rockwool perimeter sub-sheathing resists burning ember storms and high radiant heat.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-white/10 bg-zinc-950">
              <Layers className="w-6 h-6 text-amber-400 mb-3" />
              <h4 className="text-base font-semibold text-white">10-Year Structural Guarantee</h4>
              <p className="text-xs text-zinc-400 mt-2 font-light leading-relaxed">
                Every chassis and structural envelope carries a 10-year manufacturer warranty, backed by commercial RVIA certification tags and VIN registration.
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
