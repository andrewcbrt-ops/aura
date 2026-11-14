import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#070708] border-t border-white/[0.08] text-zinc-400">
      {/* Final CTA Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-white/[0.06]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-1">
              Start Your Build
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-semibold text-white tracking-tight">
              Commission a custom 60ft residence.
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xl">
              Direct architectural guidance from initial parcel review through final crane placement.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/products"
              className="px-4 py-2 text-xs font-medium text-white border border-white/15 hover:border-white/30 rounded-md transition-colors whitespace-nowrap"
            >
              Explore Models
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors whitespace-nowrap"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Streamlined 4-Page Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-3">
            <Link
              href="/"
              className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-white inline-block"
            >
              POCKET PROPERTIES
            </Link>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              Prefabricated sixty-foot architectural homes crafted in central Oregon for year-round residential living.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-3">
              Navigation
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About &amp; Process
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  60ft Models &amp; Builder
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Reserve
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-3">
              Bend Fabrication Studio
            </div>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Timberline Way, Bend, Oregon</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>pocketproperties00@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>+1 (541) 840-2872</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <div>© {new Date().getFullYear()} Pocket Properties. All rights reserved.</div>
          <div className="flex items-center gap-3">
            <span>Precision 60ft Prefab Architecture</span>
            <span aria-hidden="true">·</span>
            <span>Timberline Way, Bend, Oregon</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
