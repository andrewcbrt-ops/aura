'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PricingFinancing } from '@/components/PricingFinancing';
import { ModelConfiguratorModal } from '@/components/ModelConfiguratorModal';
import { BookTourModal } from '@/components/BookTourModal';
import { ShieldCheck, DollarSign, Calculator, HelpCircle, Check, ArrowRight, Sliders } from 'lucide-react';

export default function FinancingPage() {
  const [configuratorOpen, setConfiguratorOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  // Short term rental simulator state
  const [nightlyRate, setNightlyRate] = useState<number>(310);
  const [occupancyRate, setOccupancyRate] = useState<number>(70);
  const annualGross = Math.round(nightlyRate * 365 * (occupancyRate / 100));
  const estimatedAnnualDebt = 1395 * 12; // Approx for Obsidian Monolith
  const estimatedOperatingExpenses = Math.round(annualGross * 0.22); // Cleaning, platform fees
  const estimatedNetCashflow = annualGross - estimatedAnnualDebt - estimatedOperatingExpenses;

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
            <span className="text-amber-400 font-medium">Financing & Pricing</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                Transparent Financing. <br />
                <span className="text-zinc-400 font-light">Predictable Escrow Milestones.</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed mb-3.5">
                All AURA 60 models qualify for nationwide 15-to-25-year fixed RVIA PMRV financing with payments starting under $1,150/month.
              </p>
              <div className="flex items-center gap-2.5">
                <Link
                  href="/configurator"
                  className="px-4 py-2 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors shadow-md flex items-center gap-1.5"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Configure & Price</span>
                </Link>
                <button
                  onClick={() => setTourOpen(true)}
                  className="px-3.5 py-2 text-xs font-medium text-white border border-white/15 hover:border-white/30 rounded-md transition-colors"
                >
                  Speak with Finance Officer
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Comparison & Real-Time Loan Calculator */}
        <PricingFinancing
          onOpenConfigurator={() => setConfiguratorOpen(true)}
          onOpenTour={() => setTourOpen(true)}
        />

        {/* Short Term Rental & Investment ROI Simulator */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 border-b border-white/[0.06]">
          <div className="max-w-3xl mb-6">
            <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-medium mb-1.5">
              Commercial & Investor Model
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              Boutique Hospitality & Rental ROI Simulator
            </h2>
            <p className="text-xs text-zinc-400 mt-1 font-light">
              See projected annual returns if placing an AURA 60 in wine country, coastal escapes, or national park gateway properties.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-950 p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-zinc-400">Nightly Rental Rate</span>
                  <span className="font-mono text-white font-bold text-sm">${nightlyRate}/night</span>
                </div>
                <input
                  type="range"
                  min="220"
                  max="550"
                  step="10"
                  value={nightlyRate}
                  onChange={(e) => setNightlyRate(Number(e.target.value))}
                  className="w-full accent-amber-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-zinc-400">Annual Occupancy Rate</span>
                  <span className="font-mono text-white font-bold text-sm">{occupancyRate}%</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="90"
                  step="5"
                  value={occupancyRate}
                  onChange={(e) => setOccupancyRate(Number(e.target.value))}
                  className="w-full accent-amber-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
                />
              </div>

              <div className="text-xs text-zinc-400 font-light leading-relaxed">
                Calculations based on 365 calendar days. Standard boutique tiny home hospitality operators report 65%–78% annual occupancy with premium rates for panoramic glass views and private cedar hot tubs.
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-white/10 bg-zinc-900/60 p-6 space-y-4">
              <div>
                <div className="text-xs font-mono text-zinc-400 uppercase">Estimated Annual Gross</div>
                <div className="text-3xl font-extrabold font-mono text-white mt-0.5">
                  ${annualGross.toLocaleString()}
                </div>
              </div>

              <div className="space-y-2 text-xs pt-3 border-t border-white/[0.08]">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Est. Annual Loan Payment</span>
                  <span className="font-mono text-zinc-300">-${estimatedAnnualDebt.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Platform & Ops Fees (22%)</span>
                  <span className="font-mono text-zinc-300">-${estimatedOperatingExpenses.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-white/[0.06] text-sm font-semibold">
                  <span className="text-emerald-400">Net Estimated Pre-Tax Cashflow</span>
                  <span className="font-mono text-emerald-400">+${estimatedNetCashflow.toLocaleString()}/yr</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Preferred Lenders & FAQs */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-white/10 bg-zinc-950">
              <ShieldCheck className="w-6 h-6 text-amber-400 mb-3" />
              <h4 className="text-base font-semibold text-white">Preferred Lending Network</h4>
              <p className="text-xs text-zinc-400 mt-2 font-light leading-relaxed">
                We partner with 21st Mortgage and LightStream. Prequalification takes under 5 minutes with zero hard pull to your credit score.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-white/10 bg-zinc-950">
              <DollarSign className="w-6 h-6 text-amber-400 mb-3" />
              <h4 className="text-base font-semibold text-white">100% Refundable Hold</h4>
              <p className="text-xs text-zinc-400 mt-2 font-light leading-relaxed">
                The $1,500 reservation hold is completely refundable within 30 days while your land site analysis and zoning permit checks are finalized.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-white/10 bg-zinc-950">
              <Calculator className="w-6 h-6 text-amber-400 mb-3" />
              <h4 className="text-base font-semibold text-white">Fixed Material Guarantee</h4>
              <p className="text-xs text-zinc-400 mt-2 font-light leading-relaxed">
                Your total build quote is locked against timber or supply chain inflation for 90 days following deposit confirmation.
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
