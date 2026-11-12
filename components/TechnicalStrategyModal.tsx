'use client';

import React, { useState } from 'react';
import { TECHNICAL_STRATEGY_DATA } from '@/lib/tiny-homes-data';
import {
  X,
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
} from 'lucide-react';

interface TechnicalStrategyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TechnicalStrategyModal({ isOpen, onClose }: TechnicalStrategyModalProps) {
  const [activeTab, setActiveTab] = useState<'stack' | 'arch' | 'features' | 'roadmap'>('stack');
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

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
- /models/[slug] : Deep technical spec sheets & structural engineering blueprints
- /configurator : Real-time Bill-of-Materials (BOM) customizer with dynamic pricing
- /virtual-tour : Interactive 60ft spatial floorplan walkthrough with dimension hotspots
- /financing : RV/ADU chattel loan calculator and short-term rental ROI estimator
- /delivery : Oversized freight estimator with DOT permit & crane calculation
- /checkout : Frictionless refundable deposit slot reservation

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-[#0F0F12] border border-white/15 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-zinc-950/80">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-amber-400/10 border border-amber-400/20 text-amber-400 flex items-center justify-center">
              <Compass className="w-3.5 h-3.5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">
                Technical Strategy & Architecture Blueprint
              </h2>
              <p className="text-[11px] text-zinc-400">High-Ticket E-Commerce for 60ft Tiny Homes</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-zinc-300 hover:text-white border border-white/10 hover:border-white/20 rounded-md transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Blueprint'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Close strategy modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-4 sm:px-6 pt-2.5 border-b border-white/[0.08] bg-zinc-950/40 flex gap-1.5 overflow-x-auto">
          {[
            { id: 'stack', label: '1. Recommended Tech Stack' },
            { id: 'arch', label: '2. Site Architecture & Funnel' },
            { id: 'features', label: '3. Core Features Spec' },
            { id: 'roadmap', label: '4. Development Roadmap' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-2.5 px-2.5 text-xs font-medium border-b-2 whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'border-amber-400 text-amber-300 font-semibold'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Content */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-5 space-y-4">
          {/* Tab 1: Tech Stack */}
          {activeTab === 'stack' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl border border-white/10 bg-zinc-900/40">
                <div className="text-xs font-mono uppercase text-amber-400 font-semibold mb-1">
                  High-Ticket Architecture Rationale ($170,000 – $280,000+ AOV)
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed font-light">
                  Standard e-commerce platforms (like basic Shopify or WooCommerce) fail for 60ft tiny homes because these products are built-to-order architectural assets. They require configurable Bill-of-Materials (BOM), regional oversized freight calculations, two-tier deposit holds, and CRM consultation workflows.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {TECHNICAL_STRATEGY_DATA.techStack.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-2 hover:border-white/20 transition-all"
                  >
                    <div className="text-xs font-mono uppercase text-zinc-500 font-medium">
                      {item.category}
                    </div>
                    <div className="text-sm font-semibold text-white">{item.primary}</div>
                    <div className="text-[11px] text-zinc-400">
                      <span className="text-zinc-500">Alternatives:</span> {item.alternatives}
                    </div>
                    <p className="text-xs text-zinc-300 font-light leading-relaxed pt-2 border-t border-white/[0.06]">
                      {item.rationale}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: Site Architecture & Navigation */}
          {activeTab === 'arch' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-semibold text-white mb-2">
                  High-Conversion Site Hierarchy & Page Routes
                </h3>
                <p className="text-xs text-zinc-400 font-light leading-relaxed mb-6">
                  Structured to shepherd high-net-worth buyers from emotional aesthetic desire into consultative qualification and deposit commitment.
                </p>

                <div className="space-y-3">
                  {TECHNICAL_STRATEGY_DATA.siteArchitecture.map((page, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl border border-white/10 bg-zinc-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <code className="text-xs font-mono text-amber-300 bg-white/[0.04] px-2 py-0.5 rounded border border-white/10">
                            {page.route}
                          </code>
                          <span className="text-sm font-semibold text-white">{page.name}</span>
                        </div>
                        <p className="text-xs text-zinc-400 font-light">{page.purpose}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Conversion Funnel Breakdown */}
              <div className="p-5 rounded-xl border border-white/10 bg-zinc-900/40 space-y-3">
                <div className="text-xs font-mono uppercase text-amber-400 font-semibold">
                  3-Stage High-Ticket Funnel Architecture
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-zinc-950 border border-white/10">
                    <div className="font-semibold text-white">Stage 1: Self-Service Configurator</div>
                    <div className="text-zinc-400 mt-1">
                      Buyer explores models, customizes finishes, views real-time price & loan estimates.
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-950 border border-white/10">
                    <div className="font-semibold text-white">Stage 2: $1,500 Priority Hold</div>
                    <div className="text-zinc-400 mt-1">
                      Frictionless card capture locks production queue position with zero risk (100% refundable).
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-950 border border-white/10">
                    <div className="font-semibold text-white">Stage 3: Architect Concierge</div>
                    <div className="text-zinc-400 mt-1">
                      Automated HubSpot task triggers satellite site survey & formal milestone contract execution.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Core Features Specification */}
          {activeTab === 'features' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-3">
                  <div className="w-8 h-8 rounded bg-amber-400/10 text-amber-400 flex items-center justify-center">
                    <Box className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-semibold text-white">
                    1. Real-Time 3D / Canvas Configurator
                  </h4>
                  <ul className="text-xs text-zinc-400 space-y-1.5 list-disc pl-4 font-light">
                    <li>Dynamic Bill-of-Materials (BOM) engine calculating options & weights</li>
                    <li>Instant photo / WebGL model material swaps (Shou Sugi Ban vs Cedar)</li>
                    <li>Automatic option dependencies (e.g., Extreme Solar requires R-50 envelope)</li>
                    <li>Instant PDF Spec Sheet export with branded buyer proposal</li>
                  </ul>
                </div>

                <div className="p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-3">
                  <div className="w-8 h-8 rounded bg-emerald-400/10 text-emerald-400 flex items-center justify-center">
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-semibold text-white">
                    2. Two-Tier Deposit & Escrow Engine
                  </h4>
                  <ul className="text-xs text-zinc-400 space-y-1.5 list-disc pl-4 font-light">
                    <li>$1,500 instant refundable credit card reservation via Stripe Elements</li>
                    <li>Automated electronic signature (DocuSign / HelloSign API) for terms</li>
                    <li>Escrow-integrated milestone invoicing (10% deposit / 40% framing / 30% fitout / 20% release)</li>
                    <li>Integrated RVIA financing pre-qualification pre-flight check</li>
                  </ul>
                </div>

                <div className="p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-3">
                  <div className="w-8 h-8 rounded bg-cyan-400/10 text-cyan-400 flex items-center justify-center">
                    <Users className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-semibold text-white">
                    3. CRM Lead Routing & Automation
                  </h4>
                  <ul className="text-xs text-zinc-400 space-y-1.5 list-disc pl-4 font-light">
                    <li>HubSpot bi-directional webhook on every configurator state save</li>
                    <li>Instant automated SMS confirmation & calendar link for site survey</li>
                    <li>High-intent tracking: lead score boosted when buyer tests $200k+ models</li>
                    <li>Automated sales notifications to regional architectural director</li>
                  </ul>
                </div>

                <div className="p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-3">
                  <div className="w-8 h-8 rounded bg-amber-400/10 text-amber-400 flex items-center justify-center">
                    <Truck className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-semibold text-white">
                    4. Oversized Freight & Crane Calculator
                  </h4>
                  <ul className="text-xs text-zinc-400 space-y-1.5 list-disc pl-4 font-light">
                    <li>Google Maps Distance Matrix calculating transit mileage from factory</li>
                    <li>Automated state-by-state DOT oversized escort & permit fee matrix</li>
                    <li>Site ingress questionnaire (incline, road width, tree canopy clearance)</li>
                    <li>Hydraulic crane placement mobilization estimator</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Development Roadmap */}
          {activeTab === 'roadmap' && (
            <div className="space-y-6">
              <div className="space-y-4">
                {TECHNICAL_STRATEGY_DATA.roadmap.map((phase, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl border border-white/10 bg-zinc-950 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                      <div className="text-sm font-semibold text-white">{phase.phase}</div>
                      <span className="text-xs font-mono text-amber-400 bg-white/[0.04] px-2.5 py-1 rounded border border-white/10 w-fit">
                        {phase.duration}
                      </span>
                    </div>

                    <div className="space-y-2 pt-1">
                      {phase.deliverables.map((d, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
