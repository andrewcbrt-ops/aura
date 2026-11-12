'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import {
  TINY_HOME_MODELS,
  CONFIGURATOR_OPTIONS,
  TinyHomeModel,
  ConfiguratorOption,
} from '@/lib/tiny-homes-data';
import {
  Check,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  ShieldCheck,
  CreditCard,
  Layers,
  ArrowRight,
  Download,
} from 'lucide-react';

export default function ConfiguratorPage() {
  const [selectedModelId, setSelectedModelId] = useState<string>(TINY_HOME_MODELS[1].id);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({
    finish: 'finish-shou-sugi',
    glazing: 'glass-bifold-18ft',
    power: 'power-solar-mid',
  });
  const [selectedLuxuryAddons, setSelectedLuxuryAddons] = useState<string[]>([
    'lux-radiant-floor',
    'lux-spa-tub',
  ]);

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [orderNumber, setOrderNumber] = useState<number>(5892);

  // Form Fields
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerZip, setCustomerZip] = useState('97701');
  const [targetQuarter, setTargetQuarter] = useState('Q3 2027');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'wire' | 'ach'>('card');

  const currentModel =
    TINY_HOME_MODELS.find((m) => m.id === selectedModelId) || TINY_HOME_MODELS[1];

  // Price calculations
  let optionsTotal = 0;
  Object.values(selectedOptions).forEach((optId) => {
    const opt = CONFIGURATOR_OPTIONS.find((o) => o.id === optId);
    if (opt) optionsTotal += opt.price;
  });

  selectedLuxuryAddons.forEach((optId) => {
    const opt = CONFIGURATOR_OPTIONS.find((o) => o.id === optId);
    if (opt) optionsTotal += opt.price;
  });

  const totalBuildPrice = currentModel.basePrice + optionsTotal;
  const depositAmount = 1500;
  const estimatedMonthly = Math.round((totalBuildPrice * 0.8 * 0.068) / 12);

  const toggleLuxuryAddon = (id: string) => {
    setSelectedLuxuryAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setOrderNumber(Math.floor(1000 + Math.random() * 9000));
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-100 flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20 pb-12">
        {/* Page Hero Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 border-b border-white/[0.06]">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2.5">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-amber-400 font-medium">3D Configurator</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white">
                Interactive Model Customizer.
              </h1>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1 font-light">
                Configure materials, off-grid systems, and reserve your 2027 production slot.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-zinc-900 border border-white/10 text-amber-300">
                Live Pricing Engine Active
              </span>
            </div>
          </div>
        </section>

        {/* Configurator Container */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {isSuccess ? (
            /* Success State */
            <div className="py-16 text-center max-w-xl mx-auto space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <Check className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold">
                  Production Slot Reserved
                </span>
                <h2 className="text-3xl font-bold text-white mt-1">
                  Build Order #AURA-60-{orderNumber}
                </h2>
                <p className="text-sm text-zinc-300 mt-2">
                  Thank you, {customerName || 'Valued Client'}. Your $1,500 refundable deposit has been confirmed. A dedicated AURA Principal Architect will reach out within 24 hours to schedule your parcel topography review and contract finalization.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-zinc-950 p-6 text-left space-y-3 text-xs">
                <div className="flex justify-between py-1 border-b border-white/[0.06]">
                  <span className="text-zinc-400">Selected Model</span>
                  <span className="font-semibold text-white">{currentModel.name}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/[0.06]">
                  <span className="text-zinc-400">Delivery ZIP & Target Window</span>
                  <span className="font-semibold text-white">{customerZip} · {targetQuarter}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/[0.06]">
                  <span className="text-zinc-400">Total Configured Price</span>
                  <span className="font-mono font-bold text-amber-300 text-sm">
                    ${totalBuildPrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-zinc-400">Refundable Deposit Received</span>
                  <span className="font-mono font-bold text-emerald-400">${depositAmount.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 pt-4">
                <Link
                  href="/"
                  className="px-6 py-2.5 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors shadow-md"
                >
                  Return to Home
                </Link>
                <Link
                  href="/blueprint"
                  className="px-6 py-2.5 text-xs font-medium text-white border border-white/15 rounded-md hover:border-white/30 transition-colors"
                >
                  View Tech Blueprint
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
              {/* Left Column: Multi-Step Customizer (7-col) */}
              <div className="lg:col-span-7 space-y-4">
                {/* Step Navigation Tabs */}
                <div className="flex items-center gap-1.5 p-1 bg-zinc-950 rounded-lg border border-white/10 overflow-x-auto">
                  {[
                    { step: 1, label: '1. Model Selection' },
                    { step: 2, label: '2. Cladding & Glass' },
                    { step: 3, label: '3. Off-Grid & Spa' },
                    { step: 4, label: '4. Reserve Slot' },
                  ].map((s) => (
                    <button
                      key={s.step}
                      onClick={() => setCurrentStep(s.step)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                        currentStep === s.step
                          ? 'bg-amber-400 text-zinc-950 font-bold shadow-sm'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                {/* Step 1: Base Model */}
                {currentStep === 1 && (
                  <div className="space-y-3">
                    <h3 className="text-base font-semibold text-white">Select Your 60ft Base Model</h3>
                    <div className="space-y-2.5">
                      {TINY_HOME_MODELS.map((model) => (
                        <div
                          key={model.id}
                          onClick={() => setSelectedModelId(model.id)}
                          className={`p-3 sm:p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                            selectedModelId === model.id
                              ? 'border-amber-400 bg-amber-400/10'
                              : 'border-white/10 bg-zinc-950/60 hover:border-white/20'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-16 h-12 rounded-lg overflow-hidden relative shrink-0">
                              <Image
                                src={model.image}
                                alt={model.name}
                                fill
                                className="object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-white">{model.name}</div>
                              <div className="text-xs text-zinc-400 line-clamp-1">{model.tagline}</div>
                              <div className="text-[11px] font-mono text-zinc-500 mt-0.5">
                                {model.dimensions.length} · {model.dimensions.interiorSqFt} SQ FT
                              </div>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="text-sm font-mono font-bold text-white">
                              ${model.basePrice.toLocaleString()}
                            </div>
                            <div className="text-[11px] text-amber-400 font-mono">${model.monthlyEstimate}/mo</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 2: Exterior Siding & Openings */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
                        Exterior Cladding & Facade Siding
                      </h4>
                      <div className="space-y-2">
                        {CONFIGURATOR_OPTIONS.filter((o) => o.category === 'finish').map((opt) => (
                          <div
                            key={opt.id}
                            onClick={() =>
                              setSelectedOptions((prev) => ({ ...prev, finish: opt.id }))
                            }
                            className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                              selectedOptions.finish === opt.id
                                ? 'border-amber-400 bg-amber-400/10'
                                : 'border-white/10 bg-zinc-950/60 hover:border-white/20'
                            }`}
                          >
                            <div>
                              <div className="text-sm font-semibold text-white">{opt.name}</div>
                              <div className="text-xs text-zinc-400">{opt.description}</div>
                            </div>
                            <div className="text-xs font-mono font-semibold text-white shrink-0 ml-4">
                              {opt.price === 0 ? 'Standard' : `+$${opt.price.toLocaleString()}`}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
                        Architectural Glazing & Doors
                      </h4>
                      <div className="space-y-2">
                        {CONFIGURATOR_OPTIONS.filter((o) => o.category === 'glazing').map((opt) => (
                          <div
                            key={opt.id}
                            onClick={() =>
                              setSelectedOptions((prev) => ({ ...prev, glazing: opt.id }))
                            }
                            className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                              selectedOptions.glazing === opt.id
                                ? 'border-amber-400 bg-amber-400/10'
                                : 'border-white/10 bg-zinc-950/60 hover:border-white/20'
                            }`}
                          >
                            <div>
                              <div className="text-sm font-semibold text-white">{opt.name}</div>
                              <div className="text-xs text-zinc-400">{opt.description}</div>
                            </div>
                            <div className="text-xs font-mono font-semibold text-white shrink-0 ml-4">
                              {opt.price === 0 ? 'Included' : `+$${opt.price.toLocaleString()}`}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Off-Grid & Spa Add-ons */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
                        Solar Generation & Off-Grid Battery System
                      </h4>
                      <div className="space-y-2">
                        {CONFIGURATOR_OPTIONS.filter((o) => o.category === 'power').map((opt) => (
                          <div
                            key={opt.id}
                            onClick={() =>
                              setSelectedOptions((prev) => ({ ...prev, power: opt.id }))
                            }
                            className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                              selectedOptions.power === opt.id
                                ? 'border-amber-400 bg-amber-400/10'
                                : 'border-white/10 bg-zinc-950/60 hover:border-white/20'
                            }`}
                          >
                            <div>
                              <div className="text-sm font-semibold text-white">{opt.name}</div>
                              <div className="text-xs text-zinc-400">{opt.description}</div>
                            </div>
                            <div className="text-xs font-mono font-semibold text-white shrink-0 ml-4">
                              {opt.price === 0 ? 'Standard 50A' : `+$${opt.price.toLocaleString()}`}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
                        Interior Spa & Luxury Appointments (Select all that apply)
                      </h4>
                      <div className="space-y-2">
                        {CONFIGURATOR_OPTIONS.filter((o) => o.category === 'luxury').map((opt) => {
                          const isSelected = selectedLuxuryAddons.includes(opt.id);
                          return (
                            <div
                              key={opt.id}
                              onClick={() => toggleLuxuryAddon(opt.id)}
                              className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                                isSelected
                                  ? 'border-amber-400 bg-amber-400/10'
                                  : 'border-white/10 bg-zinc-950/60 hover:border-white/20'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div
                                  className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                                    isSelected
                                      ? 'border-amber-400 bg-amber-400 text-zinc-950'
                                      : 'border-white/20'
                                  }`}
                                >
                                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-white">{opt.name}</div>
                                  <div className="text-xs text-zinc-400">{opt.description}</div>
                                </div>
                              </div>
                              <div className="text-xs font-mono font-semibold text-white shrink-0 ml-4">
                                +${opt.price.toLocaleString()}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Checkout & Slot Reservation */}
                {currentStep === 4 && (
                  <form onSubmit={handleCompleteOrder} className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Reserve Your Production Slot</h3>
                    <p className="text-xs text-zinc-400 font-light">
                      Lock in guaranteed manufacturing slot and price freeze with a fully refundable $1,500 deposit.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Julian Vance"
                          className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Email Address</label>
                        <input
                          type="email"
                          required
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="julian@residence.com"
                          className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+1 (541) 555-0199"
                          className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Delivery Destination ZIP</label>
                        <input
                          type="text"
                          required
                          value={customerZip}
                          onChange={(e) => setCustomerZip(e.target.value)}
                          placeholder="97701"
                          className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Target Delivery Window</label>
                      <select
                        value={targetQuarter}
                        onChange={(e) => setTargetQuarter(e.target.value)}
                        className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                      >
                        <option value="Q2 2027">Q2 2027 (April – June)</option>
                        <option value="Q3 2027">Q3 2027 (July – September)</option>
                        <option value="Q4 2027">Q4 2027 (October – December)</option>
                        <option value="Q1 2028">Q1 2028 (Custom Architectural Commission)</option>
                      </select>
                    </div>

                    {/* Deposit Payment Option */}
                    <div className="pt-2">
                      <label className="block text-xs text-zinc-400 mb-2">Deposit Payment Method</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'card', label: 'Credit Card', note: 'Visa / MC / Amex' },
                          { id: 'ach', label: 'Bank ACH', note: 'Direct Debit' },
                          { id: 'wire', label: 'Wire Transfer', note: 'Escrow Instructions' },
                        ].map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setPaymentMethod(m.id as any)}
                            className={`p-2.5 rounded-lg border text-left transition-all ${
                              paymentMethod === m.id
                                ? 'border-amber-400 bg-amber-400/10 text-white'
                                : 'border-white/10 bg-zinc-900 text-zinc-400 hover:border-white/20'
                            }`}
                          >
                            <div className="text-xs font-semibold text-white">{m.label}</div>
                            <div className="text-[10px] text-zinc-500">{m.note}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-4 py-3 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>Processing Deposit Escrow...</span>
                      ) : (
                        <>
                          <span>Pay $1,500 Refundable Deposit & Secure Slot</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-zinc-500 text-center font-mono">
                      100% refundable within 30 days. No penalty cancellation policy.
                    </p>
                  </form>
                )}

                {/* Step Navigation Buttons */}
                {currentStep < 4 && (
                  <div className="flex justify-between pt-4 border-t border-white/10">
                    <button
                      disabled={currentStep === 1}
                      onClick={() => setCurrentStep((prev) => prev - 1)}
                      className="px-4 py-2 text-xs font-medium text-zinc-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      onClick={() => setCurrentStep((prev) => prev + 1)}
                      className="px-5 py-2 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors flex items-center gap-1 shadow-md"
                    >
                      <span>Continue</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Right Column: Live Itemized Price Sheet (5-col) */}
              <div className="lg:col-span-5 rounded-xl border border-white/10 bg-zinc-950 p-4 sm:p-5 space-y-3.5 sticky top-20">
                <div className="relative aspect-[16/9] rounded-lg overflow-hidden border border-white/10">
                  <Image
                    src={currentModel.image}
                    alt={currentModel.name}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex justify-between items-end">
                    <div>
                      <div className="text-[11px] font-mono text-amber-300">60FT CHASSIS</div>
                      <div className="text-xs sm:text-sm font-semibold text-white">{currentModel.name}</div>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400">540 SQ FT</span>
                  </div>
                </div>

                {/* Itemized Price Breakdown */}
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-white/[0.06]">
                    <span className="text-zinc-400">Base Model ({currentModel.name})</span>
                    <span className="font-mono tabular-nums text-white">
                      ${currentModel.basePrice.toLocaleString()}
                    </span>
                  </div>

                  {Object.entries(selectedOptions).map(([cat, optId]) => {
                    const opt = CONFIGURATOR_OPTIONS.find((o) => o.id === optId);
                    if (!opt) return null;
                    return (
                      <div key={opt.id} className="flex justify-between py-1 border-b border-white/[0.06]">
                        <span className="text-zinc-400 truncate max-w-[200px]">{opt.name}</span>
                        <span className="font-mono tabular-nums text-white">
                          {opt.price === 0 ? 'Included' : `+$${opt.price.toLocaleString()}`}
                        </span>
                      </div>
                    );
                  })}

                  {selectedLuxuryAddons.map((optId) => {
                    const opt = CONFIGURATOR_OPTIONS.find((o) => o.id === optId);
                    if (!opt) return null;
                    return (
                      <div key={opt.id} className="flex justify-between py-1 border-b border-white/[0.06]">
                        <span className="text-zinc-400 truncate max-w-[200px]">{opt.name}</span>
                        <span className="font-mono tabular-nums text-amber-300">
                          +${opt.price.toLocaleString()}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Total Tally */}
                <div className="pt-3 border-t border-white/10 space-y-1">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs text-zinc-400 font-mono uppercase">Total Build Price</span>
                    <span className="text-2xl font-bold font-mono tabular-nums text-white">
                      ${totalBuildPrice.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline text-xs">
                    <span className="text-zinc-500">Est. 15-Yr Financing</span>
                    <span className="font-mono text-amber-400 font-semibold">
                      ~${estimatedMonthly.toLocaleString()}/mo
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline text-xs pt-1">
                    <span className="text-zinc-500">Deposit Due Today</span>
                    <span className="font-mono text-emerald-400 font-bold">${depositAmount.toLocaleString()}</span>
                  </div>
                </div>

                {/* Trust Seal */}
                <div className="p-3 rounded-lg bg-zinc-900/50 border border-white/10 flex items-center gap-2.5 text-xs text-zinc-400">
                  <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Price freeze guaranteed for 90 days after deposit confirmation.</span>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
