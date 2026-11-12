'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { BentoFeatures } from '@/components/BentoFeatures';
import { ModelGallery } from '@/components/ModelGallery';
import { FloorPlanExplorer } from '@/components/FloorPlanExplorer';
import { PricingFinancing } from '@/components/PricingFinancing';
import { ShippingEstimator } from '@/components/ShippingEstimator';
import { TestimonialsFAQ } from '@/components/TestimonialsFAQ';
import { Footer } from '@/components/Footer';
import { ModelConfiguratorModal } from '@/components/ModelConfiguratorModal';
import { TechnicalStrategyModal } from '@/components/TechnicalStrategyModal';
import { BookTourModal } from '@/components/BookTourModal';
import { Compass, Sparkles, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const [configuratorOpen, setConfiguratorOpen] = useState(false);
  const [strategyOpen, setStrategyOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [activeModelForConfig, setActiveModelForConfig] = useState<string | undefined>(undefined);

  const handleOpenConfiguratorWithModel = (modelId: string) => {
    setActiveModelForConfig(modelId);
    setConfiguratorOpen(true);
  };

  const handleOpenDefaultConfigurator = () => {
    setActiveModelForConfig(undefined);
    setConfiguratorOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-zinc-100 flex flex-col selection:bg-amber-400/20 selection:text-amber-200">
      {/* Sticky Top Bar Contract */}
      <Navbar
        onOpenConfigurator={handleOpenDefaultConfigurator}
        onOpenStrategy={() => setStrategyOpen(true)}
        onOpenTour={() => setTourOpen(true)}
      />

      {/* Hero Section */}
      <Hero
        onOpenConfigurator={handleOpenDefaultConfigurator}
        onOpenTour={() => setTourOpen(true)}
      />

      {/* Strategic Callout Banner: For buyers and developers exploring the high-ticket architecture */}
      <div className="bg-gradient-to-r from-amber-500/10 via-zinc-900/40 to-cyan-500/10 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <Compass className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="text-zinc-300">
              <strong className="text-white font-medium">Technical Strategist Dossier:</strong> Complete architecture, headless e-commerce stack, and 12-week launch roadmap included.
            </span>
          </div>
          <Link
            href="/blueprint"
            className="inline-flex items-center gap-1.5 font-semibold text-amber-400 hover:text-amber-300 transition-colors shrink-0"
          >
            <span>View Architecture Blueprint Page</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Bento Box Features Grid */}
      <BentoFeatures />

      {/* 60ft Model Gallery with Dynamic Specs */}
      <ModelGallery
        onSelectModelForConfig={handleOpenConfiguratorWithModel}
        onOpenTour={() => setTourOpen(true)}
      />

      {/* Interactive 60ft Floor Plan Blueprint */}
      <FloorPlanExplorer />

      {/* Pricing Packages, Milestones & Live Financing Calculator */}
      <PricingFinancing
        onOpenConfigurator={handleOpenDefaultConfigurator}
        onOpenTour={() => setTourOpen(true)}
      />

      {/* Oversized Transport Logistics & Crane Placement Estimator */}
      <ShippingEstimator />

      {/* Press, Verified Owner Experiences & FAQ */}
      <TestimonialsFAQ />

      {/* Minimalist Footer */}
      <Footer
        onOpenConfigurator={handleOpenDefaultConfigurator}
        onOpenStrategy={() => setStrategyOpen(true)}
        onOpenTour={() => setTourOpen(true)}
      />

      {/* Modals */}
      <ModelConfiguratorModal
        isOpen={configuratorOpen}
        onClose={() => setConfiguratorOpen(false)}
        initialModelId={activeModelForConfig}
      />

      <TechnicalStrategyModal
        isOpen={strategyOpen}
        onClose={() => setStrategyOpen(false)}
      />

      <BookTourModal
        isOpen={tourOpen}
        onClose={() => setTourOpen(false)}
      />
    </main>
  );
}
