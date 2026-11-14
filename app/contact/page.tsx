'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { TINY_HOME_MODELS } from '@/lib/tiny-homes-data';
import { Check, MapPin, Mail, Phone, Clock, Truck } from 'lucide-react';

function ContactContent() {
  const searchParams = useSearchParams();
  const modelParam = searchParams.get('model');
  const totalParam = searchParams.get('total');

  const [inquiryType, setInquiryType] = useState<'consultation' | 'tour' | 'reserve'>(
    modelParam ? 'reserve' : 'consultation'
  );
  const [selectedModel, setSelectedModel] = useState<string>(
    modelParam || TINY_HOME_MODELS[1].name
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [zipCode, setZipCode] = useState('97209');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Quick Freight Estimate from Bend, Oregon
  const cleanZip = parseInt(zipCode.replace(/\D/g, ''), 10) || 97209;
  const estMiles = Math.min(2600, Math.max(85, Math.abs(cleanZip - 97701) % 2400 + 120));
  const estFreight = Math.round(3200 + estMiles * 6.5 + 3800);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="flex-1 pt-20 pb-12">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-white/[0.06]">
        <div className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-2">
          Contact &amp; Reservations
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white [text-wrap:balance]">
            Start Your 60ft Build
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md leading-relaxed">
            Schedule a shop tour on Timberline Way, request a site feasibility brief, or reserve your build allocation.
          </p>
        </div>
      </section>

      {/* Main 2-Column Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Streamlined Form */}
          <div className="lg:col-span-7 rounded-xl border border-white/10 bg-zinc-950 p-5 sm:p-7">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                  Request Confirmed
                </h2>
                <p className="text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                  Thank you, {fullName}. A Pocket Properties lead architect will contact you at{' '}
                  <span className="text-amber-300">{email}</span> within one business day with parcel feasibility details for ZIP{' '}
                  <span className="font-mono">{zipCode}</span>.
                </p>
                <div className="pt-2 flex justify-center gap-3">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 text-xs font-medium text-zinc-300 border border-white/15 rounded-md hover:text-white transition-colors"
                  >
                    Submit Another Request
                  </button>
                  <Link
                    href="/products"
                    className="px-4 py-2 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors"
                  >
                    Back to Models
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {totalParam && (
                  <div className="p-3.5 rounded-lg border border-amber-400/30 bg-amber-400/10 flex items-center justify-between text-xs">
                    <span className="text-amber-200 font-medium">
                      Configured Build: {selectedModel}
                    </span>
                    <span className="font-mono tabular-nums font-bold text-amber-300">
                      ${Number(totalParam).toLocaleString()}
                    </span>
                  </div>
                )}

                {/* Inquiry Type Tabs */}
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-2">
                    How can we help?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'consultation', label: 'Land & Zoning Check' },
                      { id: 'tour', label: 'Factory / Virtual Tour' },
                      { id: 'reserve', label: 'Request Build Allocation' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setInquiryType(opt.id as 'consultation' | 'tour' | 'reserve')}
                        className={`py-2 px-3 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${
                          inquiryType === opt.id
                            ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                            : 'border-white/10 bg-zinc-900/60 text-zinc-400 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Julian Vance"
                      className="w-full rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="julian@domain.com"
                      className="w-full rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (541) 555-0199"
                      className="w-full rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Delivery ZIP Code</label>
                    <input
                      type="text"
                      required
                      maxLength={10}
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      placeholder="97209"
                      className="w-full rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-xs text-white font-mono focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Model of Interest</label>
                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                  >
                    {TINY_HOME_MODELS.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name} (${m.basePrice.toLocaleString()})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-zinc-400 mb-1">
                    Project Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your target timeline, land status, or off-grid questions."
                    className="w-full rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors"
                >
                  {inquiryType === 'reserve'
                    ? 'Request Build Allocation & Terms'
                    : inquiryType === 'tour'
                    ? 'Request Private Walkthrough'
                    : 'Request Free Site Consultation'}
                </button>
              </form>
            )}
          </div>

          {/* Right: Direct Studio Info, Quick Freight Estimator & Site Packet */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-amber-400">
                Pocket Properties Studio
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                Direct Concierge
              </h2>
              <ul className="space-y-2.5 text-xs text-zinc-300">
                <li className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Timberline Way, Bend, Oregon</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>+1 (541) 840-2872</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>pocketproperties00@gmail.com</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Mon–Sat · 9:00 AM – 5:00 PM PST</span>
                </li>
              </ul>
            </div>

            {/* Quick Delivery Estimator */}
            <div className="p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
                <Truck className="w-3.5 h-3.5" />
                <span>Quick Delivery &amp; Crane Estimate</span>
              </div>
              <p className="text-xs text-zinc-400">
                Estimated heavy-haul transport, DOT permits, and 50-ton crane placement to ZIP{' '}
                <span className="font-mono text-white">{zipCode || '97209'}</span>:
              </p>
              <div className="flex items-baseline justify-between pt-2 border-t border-white/[0.06]">
                <span className="text-xs text-zinc-400 font-mono tabular-nums">
                  ~{estMiles.toLocaleString()} miles from Bend, OR
                </span>
                <span className="text-lg font-bold font-mono tabular-nums text-amber-400">
                  ~${estFreight.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Pre-Build Deliverables */}
            <div className="p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                Every Site Review Delivers
              </div>
              <ul className="space-y-2 text-xs text-zinc-300">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Satellite parcel slope, setback, and crane access audit</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Preliminary oversize transport route and highway permit brief</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>County-ready pier and utility connection load specifications</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-100 flex flex-col">
      <Navbar />
      <Suspense fallback={<div className="flex-1 pt-24 max-w-7xl mx-auto px-4 text-xs text-zinc-400">Loading contact form...</div>}>
        <ContactContent />
      </Suspense>
      <Footer />
    </div>
  );
}
