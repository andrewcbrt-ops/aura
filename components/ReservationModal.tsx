"use client";

import React, { useState } from "react";
import { X, Check, ShieldCheck, Calendar, Lock, CreditCard, Sparkles } from "lucide-react";
import { ModelConfiguration } from "./ModelCustomizer";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: ModelConfiguration;
}

export function ReservationModal({ isOpen, onClose, config }: ReservationModalProps) {
  const [step, setStep] = useState<"details" | "confirmed">("details");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("Q3 2026");

  if (!isOpen) return null;

  const totalPrice =
    config.editionPrice +
    config.claddingPrice +
    config.glazingPrice +
    (config.skydeck ? 18500 : 0) +
    (config.sauna ? 14000 : 0) +
    (config.mieleAppliances ? 16500 : 0) +
    (config.radiantFloors ? 8200 : 0) +
    (config.smartHome ? 6500 : 0) +
    (config.offGridSolar ? 24500 : 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("confirmed");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl rounded-2xl border border-neutral-700 bg-[#0e1117] p-4 sm:p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {step === "details" ? (
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Production Reservation</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Reserve Your 60ft AURA Build Slot
            </h3>

            <p className="mt-1.5 text-xs text-neutral-400">
              Lock in your production queue position. A refundable $1,000 deposit initiates site engineering review and factory material allocation.
            </p>

            {/* Config Summary Card */}
            <div className="mt-3.5 rounded-xl border border-neutral-800 bg-neutral-950 p-3.5 space-y-1.5 text-xs">
              <div className="flex justify-between font-semibold text-white">
                <span>{config.edition}</span>
                <span className="font-mono text-amber-400">${totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Exterior: {config.cladding}</span>
                <span>Glazing: {config.glazing.split(" ")[0]}</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {config.skydeck && <span className="bg-neutral-800 text-[10px] px-2 py-0.5 rounded text-neutral-300">Skydeck</span>}
                {config.sauna && <span className="bg-neutral-800 text-[10px] px-2 py-0.5 rounded text-neutral-300">Finnish Sauna</span>}
                {config.offGridSolar && <span className="bg-neutral-800 text-[10px] px-2 py-0.5 rounded text-neutral-300">12kW Solar</span>}
                {config.mieleAppliances && <span className="bg-neutral-800 text-[10px] px-2 py-0.5 rounded text-neutral-300">Miele Suite</span>}
              </div>
            </div>

            {/* Reservation Form */}
            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Full Legal Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Eleanor Vance"
                    className="w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. eleanor@residence.com"
                    className="w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Target Delivery Window
                  </label>
                  <select
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white focus:border-amber-500 focus:outline-none"
                  >
                    <option value="Q3 2026">Q3 2026 (July – Sept) - 4 Slots Open</option>
                    <option value="Q4 2026">Q4 2026 (Oct – Dec) - 8 Slots Open</option>
                    <option value="Q1 2027">Q1 2027 (Jan – Mar) - Priority Open</option>
                  </select>
                </div>
              </div>

              {/* Deposit notice */}
              <div className="rounded-xl border border-neutral-800 bg-neutral-950/60 p-3.5 flex items-start gap-3 text-xs text-neutral-400">
                <ShieldCheck className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-neutral-200 block">
                    100% Fully Refundable Deposit ($1,000)
                  </span>
                  Your deposit secures pricing and locks in production timing. Refundable for 30 days while our site engineering team conducts zoning and transport feasibility.
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 py-3 text-xs font-bold text-neutral-950 shadow-lg shadow-amber-500/20 hover:from-amber-400 hover:to-amber-500 transition-all"
              >
                Submit Reservation & Request Engineering Review
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 mb-4 border border-emerald-500/30">
              <Check className="h-7 w-7" />
            </div>

            <h3 className="text-2xl font-bold text-white">Production Slot Reserved</h3>
            <p className="mt-2 text-sm text-neutral-300 max-w-md mx-auto">
              Thank you, {fullName || "Architectural Client"}. Your reservation for the {config.edition} has been recorded for {deliveryDate}.
            </p>

            <div className="mt-6 rounded-xl border border-neutral-800 bg-neutral-900/60 p-4 text-xs text-neutral-400 max-w-md mx-auto space-y-1">
              <div className="flex justify-between">
                <span>Reservation Reference:</span>
                <span className="font-mono text-amber-400 font-bold">AURA-60-RES-8821</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Build Total:</span>
                <span className="font-mono text-white font-semibold">${totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <p className="mt-4 text-xs text-neutral-500">
              Our lead architectural engineer will email your formal CAD pack and site assessment questionnaire to {email}.
            </p>

            <button
              onClick={onClose}
              className="mt-6 rounded-xl bg-neutral-800 px-6 py-2.5 text-xs font-semibold text-white hover:bg-neutral-700 transition-colors"
            >
              Return to Studio
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
