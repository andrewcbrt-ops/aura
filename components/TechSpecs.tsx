"use client";

import React, { useState } from "react";
import { ShieldCheck, Cpu, Flame, Wind, Droplets, Zap, Download, FileText, CheckCircle2 } from "lucide-react";

export function TechSpecs() {
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const SPEC_CATEGORIES = [
    {
      title: "Structural & Framing Engineering",
      icon: ShieldCheck,
      items: [
        { label: "Chassis & Framing", value: "ASTM A500 Cold-Formed Steel tubular framing & Cor-Ten heavy chassis" },
        { label: "Design Life", value: "100+ Years commercial-grade structural integrity" },
        { label: "Wind & Seismic Rating", value: "150 MPH hurricane resistance (Category 4/5) • Seismic Zone D rating" },
        { label: "Roof Snow Load", value: "85 PSF (Pounds per Square Foot) - Arctic alpine rated" },
      ],
    },
    {
      title: "Building Envelope & Thermal Barrier",
      icon: Wind,
      items: [
        { label: "Roof Insulation", value: "R-52 High-density polyisocyanurate continuous board" },
        { label: "Wall Insulation", value: "R-42 Closed-cell spray foam + Aerogel thermal breaks" },
        { label: "Glazing U-Factor", value: "U-0.16 Triple-glazed argon-filled low-E insulated glass units" },
        { label: "Airtightness (ACH50)", value: "< 0.6 ACH50 (Meets rigorous Passivhaus airtightness benchmark)" },
      ],
    },
    {
      title: "Mechanical, Electrical & HVAC (MEP)",
      icon: Zap,
      items: [
        { label: "Primary Climate Control", value: "Mitsubishi Hyper-Heating 24 SEER Variable Refrigerant Mini-Split" },
        { label: "Fresh Air Ventilation", value: "Broan HRV/ERV with MERV 13 continuous filtration & humidity balance" },
        { label: "Main Electrical Service", value: "200A 120/240V split-phase panel with whole-home surge suppression" },
        { label: "Water Filtration", value: "Pentair 3-stage sediment, activated carbon & high-intensity UV sterilization" },
      ],
    },
    {
      title: "Off-Grid & Autonomy Packages",
      icon: Cpu,
      items: [
        { label: "Solar Generation", value: "12.2kW Bifacial Monocrystalline high-efficiency integrated canopy" },
        { label: "Battery Energy Storage", value: "30.7kWh Server-Rack LiFePO4 Lithium Iron Phosphate bank (6,000 cycles)" },
        { label: "Atmospheric Water (AWG)", value: "Extracts up to 12 gallons of pure potable water daily from ambient air" },
        { label: "Sanitation Options", value: "Cinderella incinerating toilet or Separett Villa urine-diverting system" },
      ],
    },
  ];

  const handleDownloadBlueprint = () => {
    // Generate text blueprint spec sheet
    const content = `AURA 60 ARCHITECTURAL RESIDENCE - TECHNICAL SPECIFICATION BLUEPRINT
Document ID: AURA60-SPEC-2026-REV4
Footprint: 60'-0" Length × 10'-0" Width (Ceiling Height 10'-2")
Gross Square Footage: 600 sq.ft Interior + 200 sq.ft Skydeck Option
Dry Shipping Weight: 29,400 lbs (Approx 13,335 kg)

STRUCTURAL:
- ASTM A500 Cold-Formed Steel
- 150 MPH Wind Certification
- 85 PSF Alpine Roof Snow Load
- IRC Appendix Q & Modular Building Code Compliant

THERMAL ENVELOPE:
- Walls: R-42 Continuous insulation
- Roof: R-52 Polyisocyanurate
- Glazing: U-0.16 Triple Low-E Argon-filled

ELECTRICAL & SOLAR:
- 200A Main Service
- 12kW Bifacial Solar Canopy + 30kWh LiFePO4 Storage

For complete architectural CAD files (.dwg / .ifc), contact engineering@aura60.architectural`;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "AURA-60-Architectural-Specs.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 4000);
  };

  return (
    <section id="engineering" className="py-10 md:py-14 border-t border-neutral-800 bg-[#090b0e]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-400 border border-amber-500/20 mb-2">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Commercial-Grade Structural Engineering</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Architectural Technical Blueprint
            </h2>
            <p className="mt-1.5 text-neutral-400 max-w-2xl text-xs sm:text-sm">
              Precision fabricated in our climate-controlled aerospace-grade facility. Every weld, thermal break, and electrical circuit is documented and certified.
            </p>
          </div>

          <button
            onClick={handleDownloadBlueprint}
            className="flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/20 hover:border-amber-500/50 transition-all shadow-md self-start md:self-auto"
          >
            {downloadSuccess ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Downloaded Technical Spec!</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                <span>Download Technical Blueprint (.TXT)</span>
              </>
            )}
          </button>
        </div>

        {/* 4 Category Spec Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SPEC_CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-neutral-800 bg-neutral-950/60 p-4 sm:p-5 shadow-lg"
            >
              <div className="flex items-center gap-2.5 mb-3.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  <cat.icon className="h-4 w-4" />
                </div>
                <h3 className="text-base font-bold text-white">{cat.title}</h3>
              </div>

              <div className="divide-y divide-neutral-800/80">
                {cat.items.map((item, i) => (
                  <div key={i} className="py-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs">
                    <span className="font-medium text-neutral-400 sm:w-1/3">{item.label}</span>
                    <span className="font-mono text-neutral-200 sm:w-2/3 text-left sm:text-right">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
