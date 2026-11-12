'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight, Compass, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onOpenConfigurator?: () => void;
  onOpenStrategy?: () => void;
  onOpenTour?: () => void;
}

export function Navbar({ onOpenConfigurator, onOpenStrategy, onOpenTour }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { label: 'Models', href: '/models' },
    { label: 'Features', href: '/features' },
    { label: 'Floor Plan', href: '/floorplan' },
    { label: 'Financing', href: '/financing' },
    { label: 'Delivery', href: '/delivery' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single text wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-zinc-100 hover:text-white transition-colors shrink-0"
        >
          <div className="w-8 h-8 rounded border border-white/20 bg-zinc-900 flex items-center justify-center font-mono text-xs font-semibold text-amber-300">
            60′
          </div>
          <span className="text-xl font-bold tracking-tight text-white whitespace-nowrap">
            AURA <span className="font-light text-zinc-400">HOMES</span>
          </span>
        </Link>

        {/* Zone 2: Clean single-line text links to independent pages */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`transition-colors whitespace-nowrap shrink-0 relative py-1 ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-400 rounded-full" />
                )}
              </Link>
            );
          })}
          <Link
            href="/blueprint"
            className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
              pathname === '/blueprint'
                ? 'text-amber-300 font-semibold'
                : 'text-amber-400/90 hover:text-amber-300'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Tech Blueprint</span>
          </Link>
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          {onOpenTour ? (
            <button
              onClick={onOpenTour}
              className="hidden sm:inline-flex items-center gap-1 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:text-white border border-white/10 hover:border-white/20 rounded-md transition-colors whitespace-nowrap"
            >
              Book Tour
            </button>
          ) : (
            <Link
              href="/#tour"
              className="hidden sm:inline-flex items-center gap-1 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:text-white border border-white/10 hover:border-white/20 rounded-md transition-colors whitespace-nowrap"
            >
              Book Tour
            </Link>
          )}

          {onOpenConfigurator ? (
            <button
              onClick={onOpenConfigurator}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-zinc-950 bg-amber-400 hover:bg-amber-300 active:scale-[0.98] rounded-md transition-all font-semibold shadow-[0_0_20px_rgba(251,191,36,0.25)] whitespace-nowrap"
            >
              <span>Customize Now</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <Link
              href="/configurator"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-zinc-950 bg-amber-400 hover:bg-amber-300 active:scale-[0.98] rounded-md transition-all font-semibold shadow-[0_0_20px_rgba(251,191,36,0.25)] whitespace-nowrap"
            >
              <span>Customize Now</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          )}

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-zinc-400 hover:text-white focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0F0F11] border-b border-white/10 px-6 py-6 space-y-4 animate-in fade-in duration-200">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base py-1 transition-colors ${
                  pathname === link.href ? 'text-amber-300 font-semibold' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/blueprint"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 text-base text-amber-400 hover:text-amber-300 py-1 text-left"
            >
              <Compass className="w-4 h-4" />
              <span>Tech Blueprint & Architecture</span>
            </Link>
          </nav>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
            {onOpenTour ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTour();
                }}
                className="w-full py-2.5 text-sm font-medium text-zinc-200 border border-white/15 rounded-md hover:bg-white/5 transition-colors"
              >
                Book Private Tour
              </button>
            ) : null}
            <Link
              href="/configurator"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 text-sm font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors text-center"
            >
              Customize & Reserve Slot
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
