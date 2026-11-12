'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Calculator, ArrowRight, DollarSign, Calendar, ShieldCheck, Check } from 'lucide-react';

interface PricingFinancingProps {
  onOpenConfigurator?: () => void;
  onOpenTour?: () => void;
}

export function PricingFinancing({ onOpenConfigurator, onOpenTour }: PricingFinancingProps) {
  // Financing Calculator State
  const [purchasePrice, setPurchasePrice] = useState<number>(218000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [loanTermYears, setLoanTermYears] = useState<number>(15);
  const [interestRate, setInterestRate] = useState<number>(6.8);

  // Calculations
  const downPaymentAmount = (purchasePrice * downPaymentPercent) / 100;
  const loanPrincipal = purchasePrice - downPaymentAmount;
  const monthlyInterestRate = interestRate / 100 / 12;
  const numberOfMonths = loanTermYears * 12;

  const monthlyPayment =
    loanPrincipal > 0 && monthlyInterestRate > 0
      ? (loanPrincipal *
          (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfMonths))) /
        (Math.pow(1 + monthlyInterestRate, numberOfMonths) - 1)
      : 0;

  const totalRepayment = monthlyPayment * numberOfMonths;
  const totalInterest = totalRepayment - loanPrincipal;

  // Investment / Rental estimate
  const estimatedNightlyRate = 295;
  const estimatedOccupancy = 0.68;
  const annualGrossRental = estimatedNightlyRate * 365 * estimatedOccupancy;
  const annualFinancingCost = monthlyPayment * 12;
  const netEstimatedCashflow = annualGrossRental - annualFinancingCost - 12000; // estimated ops

  return (
    <section id="financing" className="py-12 md:py-16 border-b border-white/[0.06] bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-8">
          <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-medium mb-1.5">
            Investment & Financing
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight leading-tight">
            Transparent Pricing. Predictable Milestones.
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
            Every AURA 60 home qualifies for national RVIA / ANSI certified financing or chattel loans, allowing competitive 15-to-25-year mortgage-style amortization.
          </p>
        </div>

        {/* Pricing Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {/* Package 1 */}
          <div className="rounded-2xl border border-white/10 bg-zinc-950 p-6 flex flex-col justify-between hover:border-white/20 transition-all">
            <div>
              <div className="text-xs font-mono text-zinc-500 uppercase">Pre-Engineered 60</div>
              <h3 className="text-xl font-semibold text-white mt-1">The Nordic Sanctuary</h3>
              <div className="mt-4 pb-4 border-b border-white/[0.08]">
                <div className="text-3xl font-bold font-mono tabular-nums text-white">$178,000</div>
                <div className="text-xs text-amber-400 mt-1">Starting at $1,140/mo financing</div>
              </div>
              <ul className="mt-6 space-y-2.5 text-xs text-zinc-300">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Blonde Siberian Larch cladding</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Triple-pane fixed glass walls</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Single-level 540 sq ft layout</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Standard 50A grid tie-in</li>
              </ul>
            </div>
            {onOpenConfigurator ? (
              <button
                onClick={onOpenConfigurator}
                className="mt-8 w-full py-2.5 text-xs font-medium text-white border border-white/15 hover:border-white/30 rounded-md transition-colors"
              >
                Select Model
              </button>
            ) : (
              <Link
                href="/configurator"
                className="mt-8 w-full py-2.5 text-xs font-medium text-white border border-white/15 hover:border-white/30 rounded-md transition-colors block text-center"
              >
                Select Model
              </Link>
            )}
          </div>

          {/* Package 2 (Featured) */}
          <div className="rounded-2xl border-2 border-amber-400/80 bg-zinc-900/60 p-6 flex flex-col justify-between relative shadow-[0_0_30px_rgba(251,191,36,0.1)]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-zinc-950 text-[10px] font-bold font-mono uppercase px-3 py-0.5 rounded-full">
              Most Popular
            </div>
            <div>
              <div className="text-xs font-mono text-amber-400 uppercase">Signature Edition</div>
              <h3 className="text-xl font-semibold text-white mt-1">The Obsidian Monolith</h3>
              <div className="mt-4 pb-4 border-b border-white/[0.08]">
                <div className="text-3xl font-bold font-mono tabular-nums text-white">$218,000</div>
                <div className="text-xs text-amber-400 mt-1">Starting at $1,395/mo financing</div>
              </div>
              <ul className="mt-6 space-y-2.5 text-xs text-zinc-200">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Authentic Shou Sugi Ban charred wood</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> 18ft concertina bifold glass wall</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Microcement Japanese spa soaking tub</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> 8.4kW solar + 20kWh battery storage</li>
              </ul>
            </div>
            {onOpenConfigurator ? (
              <button
                onClick={onOpenConfigurator}
                className="mt-8 w-full py-2.5 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-all shadow-md"
              >
                Customize & Hold Slot
              </button>
            ) : (
              <Link
                href="/configurator"
                className="mt-8 w-full py-2.5 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-all shadow-md block text-center"
              >
                Customize & Hold Slot
              </Link>
            )}
          </div>

          {/* Package 3 */}
          <div className="rounded-2xl border border-white/10 bg-zinc-950 p-6 flex flex-col justify-between hover:border-white/20 transition-all">
            <div>
              <div className="text-xs font-mono text-zinc-500 uppercase">Off-Grid Expedition</div>
              <h3 className="text-xl font-semibold text-white mt-1">The Alpine Extreme</h3>
              <div className="mt-4 pb-4 border-b border-white/[0.08]">
                <div className="text-3xl font-bold font-mono tabular-nums text-white">$245,000</div>
                <div className="text-xs text-amber-400 mt-1">Starting at $1,568/mo financing</div>
              </div>
              <ul className="mt-6 space-y-2.5 text-xs text-zinc-300">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> 12kW bifacial solar + 30kWh LFP bank</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> 250-gal water storage + UV purifier</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> All-season aeroponic glass vestibule</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Dual-zone hydronic floor heat (R-50)</li>
              </ul>
            </div>
            {onOpenConfigurator ? (
              <button
                onClick={onOpenConfigurator}
                className="mt-8 w-full py-2.5 text-xs font-medium text-white border border-white/15 hover:border-white/30 rounded-md transition-colors"
              >
                Select Model
              </button>
            ) : (
              <Link
                href="/configurator"
                className="mt-8 w-full py-2.5 text-xs font-medium text-white border border-white/15 hover:border-white/30 rounded-md transition-colors block text-center"
              >
                Select Model
              </Link>
            )}
          </div>
        </div>

        {/* Milestone Payment Roadmap */}
        <div className="rounded-2xl border border-white/10 bg-zinc-950 p-5 sm:p-6 mb-8">
          <div className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-1.5">
            Production Milestones
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-white mb-4">
            Four-Stage Escrow & Milestone Payment Schedule
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="p-3.5 rounded-xl border border-white/[0.08] bg-zinc-900/40">
              <div className="text-xl sm:text-2xl font-bold font-mono text-amber-400">10%</div>
              <div className="text-xs sm:text-sm font-semibold text-white mt-1">Build Slot Deposit</div>
              <div className="text-[11px] text-zinc-400 mt-1.5 font-light">
                $1,500 priority hold, balance upon engineering freeze and site survey approval.
              </div>
            </div>
            <div className="p-3.5 rounded-xl border border-white/[0.08] bg-zinc-900/40">
              <div className="text-xl sm:text-2xl font-bold font-mono text-white">40%</div>
              <div className="text-xs sm:text-sm font-semibold text-white mt-1">Chassis & Framing</div>
              <div className="text-[11px] text-zinc-400 mt-1.5 font-light">
                Initiates 60ft heavy steel chassis fabrication and structural envelope framing.
              </div>
            </div>
            <div className="p-3.5 rounded-xl border border-white/[0.08] bg-zinc-900/40">
              <div className="text-xl sm:text-2xl font-bold font-mono text-white">30%</div>
              <div className="text-xs sm:text-sm font-semibold text-white mt-1">Interior & Mechanicals</div>
              <div className="text-[11px] text-zinc-400 mt-1.5 font-light">
                Plumbing rough-in, electrical, solar integration, cabinetry, and tilework.
              </div>
            </div>
            <div className="p-3.5 rounded-xl border border-white/[0.08] bg-zinc-900/40">
              <div className="text-xl sm:text-2xl font-bold font-mono text-white">20%</div>
              <div className="text-xs sm:text-sm font-semibold text-white mt-1">Delivery & Commissioning</div>
              <div className="text-[11px] text-zinc-400 mt-1.5 font-light">
                Passed third-party RVIA inspection, transport dispatched, crane placement on site.
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Financing & Investment Calculator */}
        <div className="rounded-2xl border border-white/10 bg-zinc-950 p-4 sm:p-7 shadow-2xl">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 mb-1.5">
            <Calculator className="w-4 h-4" />
            <span>Interactive Estimator</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-semibold text-white mb-1.5">
            Financing & Monthly Payment Calculator
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 font-light mb-5 max-w-2xl">
            Simulate your monthly installment based on current credit tier and loan duration. Tiny home loans amortize over 10 to 25 years with fixed interest rates.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            {/* Left: Interactive Sliders (7-col) */}
            <div className="lg:col-span-7 space-y-4">
              {/* Slider 1: Purchase Price */}
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-zinc-400 font-medium">Model Purchase Price</span>
                  <span className="font-mono tabular-nums text-white font-semibold text-sm">
                    ${purchasePrice.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="160000"
                  max="300000"
                  step="5000"
                  value={purchasePrice}
                  onChange={(e) => setPurchasePrice(Number(e.target.value))}
                  className="w-full accent-amber-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-zinc-600 mt-1">
                  <span>$160k (Nordic)</span>
                  <span>$220k (Obsidian)</span>
                  <span>$300k (Custom)</span>
                </div>
              </div>

              {/* Slider 2: Down Payment */}
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-zinc-400 font-medium">Down Payment ({downPaymentPercent}%)</span>
                  <span className="font-mono tabular-nums text-amber-300 font-semibold text-sm">
                    ${downPaymentAmount.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="50"
                  step="5"
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                  className="w-full accent-amber-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
                />
              </div>

              {/* Slider 3: Loan Term */}
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-zinc-400 font-medium">Loan Term</span>
                  <span className="font-mono text-white font-semibold text-sm">
                    {loanTermYears} Years ({numberOfMonths} months)
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[10, 15, 20, 25].map((yr) => (
                    <button
                      key={yr}
                      onClick={() => setLoanTermYears(yr)}
                      className={`py-2 text-xs font-mono font-medium rounded-lg border transition-all ${
                        loanTermYears === yr
                          ? 'border-amber-400 bg-amber-400 text-zinc-950 font-bold'
                          : 'border-white/10 bg-zinc-900 text-zinc-300 hover:border-white/20'
                      }`}
                    >
                      {yr} Yrs
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider 4: Interest Rate */}
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-zinc-400 font-medium">Estimated APR</span>
                  <span className="font-mono text-white font-semibold text-sm">{interestRate}%</span>
                </div>
                <input
                  type="range"
                  min="5.5"
                  max="8.9"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full accent-amber-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            {/* Right: Calculated Summary & Cashflow Projection (5-col) */}
            <div className="lg:col-span-5 rounded-xl border border-white/10 bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-0.5">
                  Estimated Monthly Payment
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold font-mono tabular-nums text-amber-400">
                  ${Math.round(monthlyPayment).toLocaleString()}
                  <span className="text-xs font-normal text-zinc-400">/mo</span>
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.08] space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Financed Principal</span>
                    <span className="font-mono tabular-nums text-white">
                      ${Math.round(loanPrincipal).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Required Down Payment</span>
                    <span className="font-mono tabular-nums text-white">
                      ${Math.round(downPaymentAmount).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Estimated Total Interest</span>
                    <span className="font-mono tabular-nums text-zinc-400">
                      ${Math.round(totalInterest).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Rental ROI Card */}
                <div className="mt-4 p-3 rounded-lg bg-zinc-950/80 border border-white/10">
                  <div className="text-[10px] font-mono uppercase text-emerald-400 font-semibold mb-0.5">
                    Boutique Rental Revenue Projection
                  </div>
                  <div className="text-[11px] text-zinc-300 leading-relaxed">
                    At 68% occupancy ($295/night), this model generates approx.{' '}
                    <span className="font-mono font-semibold text-white">
                      ${Math.round(annualGrossRental).toLocaleString()}/yr
                    </span>{' '}
                    gross, creating potential positive monthly cashflow after debt service.
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/[0.08]">
                {onOpenConfigurator ? (
                  <button
                    onClick={onOpenConfigurator}
                    className="w-full py-2.5 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-all shadow-md flex items-center justify-center gap-1.5"
                  >
                    <span>Apply Financing to Customizer</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <Link
                    href="/configurator"
                    className="w-full py-2.5 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-all shadow-md flex items-center justify-center gap-1.5"
                  >
                    <span>Apply Financing to Customizer</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
