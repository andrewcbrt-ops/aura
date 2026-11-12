'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { TECHNICAL_STRATEGY_DATA } from '@/lib/tiny-homes-data';
import {
  Compass,
  Cpu,
  Layers,
  CheckCircle2,
  Calendar,
  Copy,
  Check,
  Server,
  CreditCard,
  Box,
  Users,
  Truck,
  ExternalLink,
  Code2,
  Sliders,
} from 'lucide-react';

export default function BlueprintPage() {
  const [activeTab, setActiveTab] = useState<'stack' | 'arch' | 'features' | 'roadmap'>('stack');
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopySummary = () => {
    const text = `
=== AURA 60: TECHNICAL STRATEGY & HIGH-TICKET E-COMMERCE BLUEPRINT ===

1. RECOMMENDED TECH STACK:
- Frontend: Next.js 15+ App Router, Tailwind CSS, Motion/React
- Headless Commerce: Medusa.js (or Shopify Plus Headless via Storefront API)
- 3D Visualization: Three.js / React Three Fiber + WebGL, USDZ QuickLook for iOS AR
- Payments & Escrow: Stripe Elements for $1,500 deposit + Milestone Invoicing / Escrow.com
- CRM Pipeline: HubSpot Enterprise / Salesforce Sales Cloud with bi-directional webhooks
- Logistics: Freightview API + Google Maps Distance Matrix for oversized load hauling

2. SITE ARCHITECTURE & HIGH-TICKET FUNNEL:
- / : Flagship Landing & Proof (540 sq ft 60ft narrative)
- /models : Deep technical spec sheets & structural engineering blueprints
- /features : Detailed 5-pillar architectural and material standards
- /floorplan : Interactive 60ft spatial floorplan walkthrough with dimension hotspots
- /financing : RV/ADU chattel loan calculator and short-term rental ROI estimator
- /delivery : Oversized freight estimator with DOT permit & crane calculation
- /configurator : Real-time Bill-of-Materials (BOM) customizer with dynamic pricing & slot reservation

3. DEVELOPMENT ROADMAP (12 WEEKS):
- Phase 1 (Weeks 1-3): Architecture, 3D CAD assets, Headless Commerce schema
- Phase 2 (Weeks 4-7): Interactive configurator, real-time pricing engine, Stripe gateway
- Phase 3 (Weeks 8-10): HubSpot CRM bi-directional automation, proposal PDF generator
- Phase 4 (Weeks 11-12): WCAG AA accessibility, SEO/Schema.org, VIP reservation launch
    `;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-100 flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20 pb-12">
        {/* Page Hero Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 border-b border-white/[0.06]">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-500 mb-3">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-amber-400 font-medium">Technical Blueprint</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                High-Ticket Architecture & <br />
                <span className="text-zinc-400 font-light">E-Commerce Technical Strategy.</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed mb-3.5">
                Complete engineering plan for selling custom $170k–$280k+ 60ft tiny homes. Covers headless architecture, multi-stage deposit escrow, CRM automation, and logistics APIs.
              </p>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleCopySummary}
                  className="px-4 py-2 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors shadow-md flex items-center gap-1.5"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-zinc-950 stroke-[3]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Dossier Copied!' : 'Copy Full Blueprint'}</span>
                </button>
                <Link
                  href="/configurator"
                  className="px-3.5 py-2 text-xs font-medium text-white border border-white/15 hover:border-white/30 rounded-md transition-colors"
                >
                  Test Configurator
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Blueprint Interactive Tabs Navigation */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex items-center gap-1.5 p-1 bg-zinc-950 border border-white/10 rounded-xl mb-5 w-fit overflow-x-auto max-w-full">
            {[
              { id: 'stack', label: '1. Recommended Tech Stack' },
              { id: 'arch', label: '2. Site Architecture & Funnel' },
              { id: 'features', label: '3. Core Features Spec' },
              { id: 'roadmap', label: '4. 12-Week Roadmap' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-amber-400 text-zinc-950 font-bold shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab 1: Tech Stack */}
          {activeTab === 'stack' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-zinc-950">
                <div className="text-xs font-mono uppercase text-amber-400 font-semibold mb-1.5">
                  High-Ticket Architecture Strategy ($170,000 – $280,000+ AOV)
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed max-w-3xl">
                  Standard e-commerce engines (like vanilla Shopify or WooCommerce) are engineered for off-the-shelf SKUs with binary add-to-cart flows. For custom 60-foot tiny homes, the platform must orchestrate a consultative, multi-touch sales cycle combining client-side 3D visualization, dynamic Bill-of-Materials calculation, two-tier deposit escrow, and automated CRM pipeline routing.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {TECHNICAL_STRATEGY_DATA.techStack.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-xl border border-white/10 bg-zinc-950 flex flex-col justify-between hover:border-white/20 transition-all space-y-3"
                  >
                    <div>
                      <div className="text-[11px] font-mono uppercase text-amber-400 font-semibold">
                        {item.category}
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-white mt-1">{item.primary}</h3>
                      <div className="text-[11px] text-zinc-500 mt-0.5">
                        <span className="text-zinc-400">Alternative:</span> {item.alternatives}
                      </div>
                      <p className="text-xs text-zinc-300 font-light leading-relaxed mt-3 pt-2.5 border-t border-white/[0.06]">
                        {item.rationale}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: Site Architecture & Navigation */}
          {activeTab === 'arch' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-zinc-950">
                <div className="text-xs font-mono uppercase text-amber-400 font-semibold mb-1.5">
                  Independent Page Navigation Hierarchy
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed max-w-3xl">
                  Every section of the store exists as an independent, crawlable URL route in Next.js 15 App Router. This allows direct search engine ranking for long-tail queries (e.g. &ldquo;60ft tiny home floor plan&rdquo;, &ldquo;off grid tiny home financing&rdquo;, &ldquo;oversized tiny home crane placement&rdquo;).
                </p>
              </div>

              <div className="space-y-2.5">
                {TECHNICAL_STRATEGY_DATA.siteArchitecture.map((page, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 sm:p-4 rounded-xl border border-white/10 bg-zinc-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <code className="text-[11px] font-mono text-amber-300 bg-white/[0.05] px-2 py-0.5 rounded border border-white/10">
                          {page.route}
                        </code>
                        <span className="text-sm font-semibold text-white">{page.name}</span>
                      </div>
                      <p className="text-xs text-zinc-400 font-light max-w-2xl">{page.purpose}</p>
                    </div>

                    <Link
                      href={page.route === '/' ? '/' : page.route.replace('/[slug]', '')}
                      className="px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white border border-white/15 rounded-md transition-colors whitespace-nowrap self-start sm:self-center"
                    >
                      Visit Route
                    </Link>
                  </div>
                ))}
              </div>

              {/* High-Ticket Conversion Funnel */}
              <div className="p-5 sm:p-6 rounded-xl border border-white/10 bg-zinc-950">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Three-Tier High-Ticket Conversion Mechanics
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  <div className="p-4 rounded-lg border border-white/10 bg-zinc-900/60">
                    <div className="text-[11px] font-mono text-amber-400 font-bold mb-0.5">STAGE 1: SELF-SERVICE</div>
                    <div className="text-xs sm:text-sm font-semibold text-white">Visual Customizer & BOM</div>
                    <p className="text-xs text-zinc-400 font-light mt-1.5 leading-relaxed">
                      Buyers self-qualify by selecting finishes, solar packages, and examining 1:50 scale floor plans with dynamic price calculation.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg border border-white/10 bg-zinc-900/60">
                    <div className="text-[11px] font-mono text-amber-400 font-bold mb-0.5">STAGE 2: MICRO-COMMITMENT</div>
                    <div className="text-xs sm:text-sm font-semibold text-white">$1,500 Refundable Hold</div>
                    <p className="text-xs text-zinc-400 font-light mt-1.5 leading-relaxed">
                      Captures low-friction credit card hold via Stripe Elements, locking current timber pricing and holding the manufacturing queue position.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg border border-white/10 bg-zinc-900/60">
                    <div className="text-[11px] font-mono text-amber-400 font-bold mb-0.5">STAGE 3: ARCHITECT CONCIERGE</div>
                    <div className="text-xs sm:text-sm font-semibold text-white">Satellite Land Survey</div>
                    <p className="text-xs text-zinc-400 font-light mt-1.5 leading-relaxed">
                      HubSpot automation alerts the regional architect to review parcel topography, coordinate crane ingress, and execute formal milestone contracts.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Core Features Spec */}
          {activeTab === 'features' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-400/10 text-amber-400 flex items-center justify-center">
                    <Box className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    1. Real-Time 3D / Canvas Configurator
                  </h3>
                  <ul className="text-xs text-zinc-300 space-y-1.5 list-disc pl-4 font-light leading-relaxed">
                    <li>Dynamic Bill-of-Materials (BOM) engine calculating structural weights & price deltas.</li>
                    <li>Instant photo & material texture swaps (Charred Yakisugi vs Siberian Larch vs Corten).</li>
                    <li>Automatic option dependency constraints (e.g., Extreme Off-Grid package enforces R-50 alpine insulation).</li>
                    <li>One-click PDF Build Spec export with branded proposal for bank loan underwriting.</li>
                  </ul>
                </div>

                <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-400/10 text-emerald-400 flex items-center justify-center">
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    2. Two-Tier Deposit & Milestone Escrow
                  </h3>
                  <ul className="text-xs text-zinc-300 space-y-1.5 list-disc pl-4 font-light leading-relaxed">
                    <li>$1,500 instant refundable credit card reservation via Stripe Elements.</li>
                    <li>Automated electronic signature (DocuSign / HelloSign API) for 90-day price freeze terms.</li>
                    <li>Escrow-integrated milestone invoicing: 10% contract freeze, 40% steel framing, 30% interior fitout, 20% final delivery.</li>
                    <li>PMRV / ANSI A119.5 loan qualification pre-flight integration.</li>
                  </ul>
                </div>

                <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-400/10 text-cyan-400 flex items-center justify-center">
                    <Users className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    3. CRM Lead Routing & Automation
                  </h3>
                  <ul className="text-xs text-zinc-300 space-y-1.5 list-disc pl-4 font-light leading-relaxed">
                    <li>Bi-directional webhook sync on every configurator state save into HubSpot CRM.</li>
                    <li>Instant automated SMS confirmation & calendar link for satellite site survey appointment.</li>
                    <li>High-intent tracking: lead score boosted when buyer tests $200k+ models or downloads spec PDFs.</li>
                    <li>Automated sales round-robin routing to regional tiny home architects.</li>
                  </ul>
                </div>

                <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-400/10 text-amber-400 flex items-center justify-center">
                    <Truck className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    4. Oversized Freight & Crane Calculator
                  </h3>
                  <ul className="text-xs text-zinc-300 space-y-1.5 list-disc pl-4 font-light leading-relaxed">
                    <li>Google Maps Distance Matrix calculating transit mileage from Pacific Northwest factory.</li>
                    <li>Automated state-by-state DOT oversized load escort & pilot vehicle permit matrix.</li>
                    <li>Site ingress questionnaire (incline, road turning radius, tree canopy clearance).</li>
                    <li>50-ton hydraulic all-terrain crane placement mobilization quote.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Development Roadmap */}
          {activeTab === 'roadmap' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="space-y-3.5">
                {TECHNICAL_STRATEGY_DATA.roadmap.map((phase, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-white/[0.08]">
                      <div>
                        <div className="text-[11px] font-mono uppercase text-amber-400 font-semibold">
                          Milestone 0{idx + 1}
                        </div>
                        <h3 className="text-base font-semibold text-white">{phase.phase}</h3>
                      </div>
                      <span className="text-[11px] font-mono text-zinc-300 bg-white/[0.05] px-2.5 py-1 rounded-md border border-white/10 w-fit">
                        {phase.duration}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {phase.deliverables.map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-zinc-300 font-light">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
