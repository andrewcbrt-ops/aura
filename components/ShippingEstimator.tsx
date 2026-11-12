'use client';

import React, { useState } from 'react';
import { Truck, MapPin, Compass, AlertCircle, CheckCircle, Shield } from 'lucide-react';

export function ShippingEstimator() {
  const [zipCode, setZipCode] = useState<string>('97701'); // Default Bend, Oregon
  const [selectedRegion, setSelectedRegion] = useState<string>('pacific');
  const [terrainType, setTerrainType] = useState<'paved' | 'rural' | 'mountain'>('rural');
  const [needsCrane, setNeedsCrane] = useState<boolean>(true);
  const [calculated, setCalculated] = useState<boolean>(true);

  // Region distances from factory (Portland OR facility)
  const regionData: Record<string, { name: string; miles: number; states: string }> = {
    pacific: { name: 'Pacific Northwest (OR, WA, ID)', miles: 280, states: 'OR, WA, ID, Northern CA' },
    southwest: { name: 'Southwest & California (CA, NV, AZ, UT)', miles: 850, states: 'CA, NV, AZ, UT, NM' },
    mountain: { name: 'Mountain West (MT, WY, CO)', miles: 720, states: 'CO, MT, WY' },
    midwest: { name: 'Midwest Corridor (IL, MI, WI, MN, TX)', miles: 1850, states: 'TX, IL, MN, WI, OH' },
    northeast: { name: 'East Coast & New England (NY, MA, NC, FL)', miles: 2650, states: 'NY, VT, NC, FL, GA' },
  };

  const currentRegion = regionData[selectedRegion] || regionData.pacific;

  // Logistics math
  const baseMileageRate = 4.25; // per mile for 60ft oversized load
  const distance = currentRegion.miles;
  const transitCost = Math.round(distance * baseMileageRate);
  const permitAndEscortFee = distance > 500 ? 2400 : 1200; // Pilot chase car + multi-state DOT permits
  const terrainSurcharge = terrainType === 'mountain' ? 1500 : terrainType === 'rural' ? 600 : 0;
  const cranePlacementCost = needsCrane ? 3200 : 800; // 50-ton hydraulic crane mobilization

  const totalEstimatedFreight = transitCost + permitAndEscortFee + terrainSurcharge + cranePlacementCost;

  return (
    <section id="delivery" className="py-12 md:py-16 border-b border-white/[0.06] bg-[#0E0E10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-8">
          <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-medium mb-1.5">
            Oversized Transport & Site Engineering
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight leading-tight">
            Seamless Nationwide Delivery & Crane Placement.
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
            A 60ft tiny home is an extraordinary architectural achievement classified as an oversized load. Our white-glove logistics team manages all DOT permits, pilot vehicles, and certified crane placement directly onto your site.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Controls Form (7-col) */}
          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-zinc-950 p-5 sm:p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Truck className="w-5 h-5 text-amber-400" />
              <span>Estimate Delivery to Your Property</span>
            </h3>

            {/* Region Selector */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                Destination Region (Factory origin: Pacific NW)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {Object.entries(regionData).map(([key, reg]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setSelectedRegion(key);
                      setCalculated(true);
                    }}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      selectedRegion === key
                        ? 'border-amber-400 bg-amber-400/10 text-white'
                        : 'border-white/10 bg-zinc-900/60 text-zinc-400 hover:border-white/20'
                    }`}
                  >
                    <div className="text-xs font-semibold text-white">{reg.name}</div>
                    <div className="text-[11px] font-mono text-zinc-500 mt-0.5">Approx. {reg.miles} miles</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Optional ZIP Code */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                Property ZIP Code (Optional for route precision)
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  maxLength={5}
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 97701"
                  className="w-full bg-zinc-900 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-amber-400 transition-colors font-mono"
                />
              </div>
            </div>

            {/* Terrain Access Assessment */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                Site Ingress & Road Condition
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'paved', label: 'Paved Highway', note: 'Standard wide turning radius' },
                  { id: 'rural', label: 'Rural / Gravel', note: 'Graded dirt or packed gravel' },
                  { id: 'mountain', label: 'Mountain Grade', note: 'Steep incline or switchbacks' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTerrainType(item.id as any)}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      terrainType === item.id
                        ? 'border-amber-400 bg-amber-400/10 text-white'
                        : 'border-white/10 bg-zinc-900/60 text-zinc-400 hover:border-white/20'
                    }`}
                  >
                    <div className="text-xs font-semibold text-white">{item.label}</div>
                    <div className="text-[10px] text-zinc-500 mt-0.5">{item.note}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Crane Placement Toggle */}
            <div className="pt-2">
              <label className="flex items-center gap-3 p-3.5 rounded-lg border border-white/10 bg-zinc-900/40 cursor-pointer hover:border-white/20 transition-colors">
                <input
                  type="checkbox"
                  checked={needsCrane}
                  onChange={(e) => setNeedsCrane(e.target.checked)}
                  className="w-4 h-4 rounded accent-amber-400 bg-zinc-800"
                />
                <div className="text-xs">
                  <div className="font-semibold text-white">Include Certified 50-Ton Crane Offloading</div>
                  <div className="text-zinc-400 text-[11px] mt-0.5">
                    Recommended for precision placement onto helical piers, ground screws, or bedrock foundations.
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* Delivery Quote Card (5-col) */}
          <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-zinc-950 p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-amber-400 mb-0.5">
                Estimated Freight & Placement
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold font-mono tabular-nums text-white">
                ${totalEstimatedFreight.toLocaleString()}
              </div>
              <p className="text-[11px] text-zinc-400 mt-1">
                Covers route planning, escorts, and physical foundation touchdown.
              </p>

              {/* Itemized Line Items */}
              <div className="mt-4 pt-3 border-t border-white/[0.08] space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Oversized Hauling ({distance} miles)</span>
                  <span className="font-mono tabular-nums text-white">${transitCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">DOT Highway Permits & Pilot Escort</span>
                  <span className="font-mono tabular-nums text-white">${permitAndEscortFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Terrain Ingress Logistics</span>
                  <span className="font-mono tabular-nums text-white">
                    {terrainSurcharge > 0 ? `$${terrainSurcharge.toLocaleString()}` : 'Included'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Crane Lift & Foundation Securing</span>
                  <span className="font-mono tabular-nums text-white">${cranePlacementCost.toLocaleString()}</span>
                </div>
              </div>

              {/* Site Readiness Guarantee */}
              <div className="mt-4 p-3 rounded-xl border border-white/10 bg-zinc-900/50 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Complimentary Satellite Site Survey</span>
                </div>
                <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
                  Before build commencement, our logistics engineers analyze high-resolution satellite topography of your parcel to ensure trees, bridge clearances, and slope grades are 100% verified.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/[0.08]">
              <div className="text-[11px] text-zinc-500 font-mono text-center">
                Final freight locked into purchase contract at fixed price.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
