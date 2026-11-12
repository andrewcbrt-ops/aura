'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Compass, Shield, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onOpenConfigurator?: () => void;
  onOpenStrategy?: () => void;
  onOpenTour?: () => void;
}

export function Footer({ onOpenConfigurator, onOpenStrategy, onOpenTour }: FooterProps) {
  return (
    <footer className="bg-[#070708] border-t border-white/[0.08] text-zinc-400">
      {/* Pre-footer Call to Action Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 border-b border-white/[0.06]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center justify-between">
          <div className="lg:col-span-8">
            <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-medium mb-1.5">
              Limited 2027 Production Schedule
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              Only 24 monolithic 60ft build slots commissioned annually.
            </h2>
            <p className="text-xs text-zinc-400 mt-1.5 font-light max-w-xl">
              Due to meticulous timber selection and handcrafted joinery, each home undergoes 12–16 weeks of rigorous manufacturing and RVIA inspection.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap items-center gap-2.5 lg:justify-end">
            <button
              onClick={onOpenTour}
              className="px-3.5 py-2 text-xs font-medium text-white border border-white/15 hover:border-white/30 rounded-md transition-colors"
            >
              Book Private Tour
            </button>
            <button
              onClick={onOpenConfigurator}
              className="px-4 py-2 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors shadow-md flex items-center gap-1.5"
            >
              <span>Reserve Build Slot</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5 text-white">
              <div className="w-7 h-7 rounded border border-white/20 bg-zinc-900 flex items-center justify-center font-mono text-xs font-semibold text-amber-300">
                60′
              </div>
              <span className="text-lg font-bold tracking-tight">
                AURA <span className="font-light text-zinc-400">HOMES</span>
              </span>
            </div>
            <p className="text-xs text-zinc-400 font-light leading-relaxed max-w-sm">
              Architectural prefabricated living engineered for permanence, autonomy, and biophilic harmony. Built in the Pacific Northwest, delivered anywhere in North America.
            </p>
            <div className="pt-2 text-xs space-y-1.5 font-mono text-zinc-500">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>Fabrication Campus: 2480 Timberline Way, Bend, OR 97701</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <span>concierge@auratinyhomes.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>+1 (541) 840-AURA (2872)</span>
              </div>
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-3">
              Models
            </div>
            <ul className="space-y-2 text-xs">
              <li><Link href="/models" className="hover:text-white transition-colors">The Nordic Sanctuary ($178k)</Link></li>
              <li><Link href="/models" className="hover:text-white transition-colors">The Obsidian Monolith ($218k)</Link></li>
              <li><Link href="/models" className="hover:text-white transition-colors">The Alpine Expedition ($245k)</Link></li>
              <li><Link href="/configurator" className="text-amber-400 hover:text-amber-300 transition-colors">3D Model Customizer</Link></li>
            </ul>
          </div>

          {/* Architecture & Engineering */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-3">
              Engineering
            </div>
            <ul className="space-y-2 text-xs">
              <li><Link href="/floorplan" className="hover:text-white transition-colors">60ft Floor Plan Specs</Link></li>
              <li><Link href="/features" className="hover:text-white transition-colors">Biophilic Materials & Chassis</Link></li>
              <li><Link href="/delivery" className="hover:text-white transition-colors">Oversized Transport & Crane</Link></li>
              <li><Link href="/financing" className="hover:text-white transition-colors">15–25 Yr Financing</Link></li>
            </ul>
          </div>

          {/* Technical Strategy & Blueprint */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold mb-3">
              Tech Blueprint
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/blueprint"
                  className="flex items-center gap-1.5 text-amber-300 hover:text-white transition-colors font-medium"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>E-Commerce Strategy</span>
                </Link>
              </li>
              <li><span className="text-zinc-500">Next.js 15 App Router</span></li>
              <li><span className="text-zinc-500">Headless Medusa / Shopify</span></li>
              <li><span className="text-zinc-500">HubSpot CRM Pipeline</span></li>
              <li><span className="text-zinc-500">Stripe Escrow Deposits</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-zinc-600">
          <div>
            © {new Date().getFullYear()} AURA Architectural Tiny Homes Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-zinc-400 cursor-pointer">ANSI A119.5 Certified</span>
            <span>·</span>
            <span className="hover:text-zinc-400 cursor-pointer">Privacy Policy</span>
            <span>·</span>
            <span className="hover:text-zinc-400 cursor-pointer">Terms of Reservation</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
