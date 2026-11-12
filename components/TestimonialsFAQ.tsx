'use client';

import React, { useState } from 'react';
import { Star, ChevronDown, ShieldCheck, Award, CheckCircle } from 'lucide-react';

export function TestimonialsFAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const testimonials = [
    {
      quote:
        'Living in our Obsidian 60 on the Oregon coast has completely shifted how we experience nature. The 18ft bifold glass wall eliminates the boundary between the living room and the Pacific surf. The acoustic insulation is so thick you hear zero highway noise.',
      author: 'Dr. Julian & Clara Vance',
      role: 'Private Owners · Cascade Coast, OR',
      model: 'The Obsidian Monolith 60',
    },
    {
      quote:
        'We operate four AURA 60 units as a boutique alpine retreat in Jackson Hole. At $380/night, we maintain 84% year-round occupancy. The off-grid solar and hydronic floors handle sub-zero blizzards with flawless thermal efficiency.',
      author: 'Soren Lindqvist',
      role: 'Founder, Kōsen Sanctuary · Jackson Hole, WY',
      model: 'The Alpine Expedition 60',
    },
    {
      quote:
        'The delivery and crane placement was remarkably precise. In less than 4 hours, the 60ft chassis was placed onto our helical piers on a 15-degree slope in the High Desert. The white oak cabinetry is custom-home grade.',
      author: 'Mia Chen-Stirling',
      role: 'Architect & Interior Designer · Joshua Tree, CA',
      model: 'The Nordic Sanctuary 60',
    },
  ];

  const faqs = [
    {
      question: 'What zoning and legal classifications apply to a 60-foot tiny home?',
      answer:
        'AURA 60 homes are certified under ANSI A119.5 and NFPA 1192 standards as Park Model Recreational Vehicles (PMRVs) or factory-built accessory dwelling units (ADUs). This allows placement on rural acreage, unzoned parcels, RV/tiny home communities, or residential lots with ADU ordinances without requiring standard building department foundations.',
    },
    {
      question: 'How is a 60-foot home transported and placed onto my property?',
      answer:
        'Because 60 feet exceeds standard hauling thresholds, transport is managed by our dedicated heavy-haul logistics division. We secure all Department of Transportation (DOT) permits, provide licensed pilot escort vehicles, and mobilize a certified 50-ton hydraulic crane to hoist the chassis onto your foundation with millimeter precision.',
    },
    {
      question: 'What type of foundation is required for the 60ft chassis?',
      answer:
        'You have three vetted foundation options: (1) Engineered heavy-duty gravel pad with pressure-treated timber skids, (2) Ground screws or concrete helical piers (ideal for sloped terrain), or (3) Permanent reinforced concrete slab or perimeter stem wall if converting into a permanent real-estate deeded ADU.',
    },
    {
      question: 'Can I finance the purchase with a mortgage or loan?',
      answer:
        'Yes. Through our preferred lending partners (including 21st Mortgage and LightStream), qualified buyers can secure 15-to-25-year fixed loans with down payments as low as 15% to 20%, bringing monthly payments to between $1,140 and $1,580/month.',
    },
    {
      question: 'How does the deposit and build process work?',
      answer:
        'A $1,500 priority deposit locks your manufacturing queue position and locks current material pricing. We then perform a complimentary satellite topography survey of your land. Once you approve the formal engineering blueprint, 10% initiates production, followed by 40% framing, 30% mechanicals/cabinetry, and 20% on delivery.',
    },
    {
      question: 'What warranties and climate ratings are guaranteed?',
      answer:
        'Every AURA home includes a 10-year structural chassis warranty, a 5-year building envelope weatherization warranty, and full manufacturer warranties on all Fisher & Paykel, Mitsubishi, and Enphase solar components. All models are rated for Class-A wildfire resistance and 130 mph wind loads.',
    },
  ];

  return (
    <section className="py-12 md:py-16 border-b border-white/[0.06] bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Press & Trust Strip */}
        <div className="pb-8 mb-10 border-b border-white/[0.08]">
          <div className="text-center text-xs font-mono uppercase tracking-widest text-zinc-500 mb-4">
            Featured In & Certified By Leading Architectural Authorities
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-zinc-400 font-mono text-xs sm:text-sm opacity-80">
            <span className="hover:text-white transition-colors">ARCHITECTURAL DIGEST</span>
            <span className="hover:text-white transition-colors">DWELL PREFAB</span>
            <span className="hover:text-white transition-colors">ANSI A119.5 CERTIFIED</span>
            <span className="hover:text-white transition-colors">LEED PLATINUM READY</span>
            <span className="hover:text-white transition-colors">NFPA 1192 COMPLIANT</span>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-12">
          <div className="max-w-2xl mb-6">
            <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-medium mb-1.5">
              Verified Owner Experiences
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight">
              Crafted for Those Who Value Permanence & Freedom.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-zinc-950 p-4 sm:p-5 flex flex-col justify-between hover:border-white/20 transition-all"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed mb-4">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.08]">
                  <div className="text-xs font-semibold text-white">{t.author}</div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">{t.role}</div>
                  <div className="text-[11px] font-mono text-amber-300/80 mt-1">{t.model}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-6">
            <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-medium mb-1.5">
              Frequently Asked Questions
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-white">
              Everything You Need to Know Before Building
            </h3>
          </div>

          <div className="space-y-2">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-white/10 bg-zinc-950/80 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-3.5 sm:p-4 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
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
                    <div className="px-3.5 sm:px-4 pb-4 text-xs text-zinc-300 font-light leading-relaxed border-t border-white/[0.06] pt-2.5 animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
