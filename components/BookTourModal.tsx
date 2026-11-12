'use client';

import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, Check, Video, Building2 } from 'lucide-react';

interface BookTourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookTourModal({ isOpen, onClose }: BookTourModalProps) {
  const [tourType, setTourType] = useState<'virtual' | 'inperson'>('virtual');
  const [selectedDate, setSelectedDate] = useState('2027-04-15');
  const [selectedTime, setSelectedTime] = useState('11:00 AM PST');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [landStatus, setLandStatus] = useState('own');
  const [isBooked, setIsBooked] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooked(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#0F0F12] border border-white/15 rounded-2xl shadow-2xl overflow-hidden my-auto flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-zinc-950/80">
          <div>
            <h2 className="text-sm font-semibold text-white">Schedule Private Walkthrough</h2>
            <p className="text-[11px] text-zinc-400">Experience the 60ft craftsmanship firsthand</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5">
          {isBooked ? (
            <div className="py-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Private Tour Confirmed</h3>
              <p className="text-xs text-zinc-300 max-w-md mx-auto leading-relaxed">
                We have reserved your {tourType === 'virtual' ? 'Virtual 1-on-1 Walkthrough' : 'Factory Showcase Tour'} for <strong className="text-white">{selectedDate} at {selectedTime}</strong>. A calendar invite and prep materials have been sent to <strong className="text-amber-300">{email || 'your email'}</strong>.
              </p>
              <button
                onClick={onClose}
                className="mt-3 px-5 py-2 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Tour Type Selector */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setTourType('virtual')}
                  className={`p-2.5 rounded-lg border text-left transition-all ${
                    tourType === 'virtual'
                      ? 'border-amber-400 bg-amber-400/10 text-white'
                      : 'border-white/10 bg-zinc-900/60 text-zinc-400 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Video className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-xs font-semibold text-white">Virtual 1-on-1</span>
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">Live 4K spatial tour via video call</div>
                </button>

                <button
                  type="button"
                  onClick={() => setTourType('inperson')}
                  className={`p-2.5 rounded-lg border text-left transition-all ${
                    tourType === 'inperson'
                      ? 'border-amber-400 bg-amber-400/10 text-white'
                      : 'border-white/10 bg-zinc-900/60 text-zinc-400 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-xs font-semibold text-white">Factory Showcase</span>
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">Pacific NW Facility (Bend, OR)</div>
                </button>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Preferred Date</label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Time Slot</label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="10:00 AM PST">10:00 AM PST</option>
                    <option value="11:30 AM PST">11:30 AM PST</option>
                    <option value="2:00 PM PST">2:00 PM PST</option>
                    <option value="4:00 PM PST">4:00 PM PST</option>
                  </select>
                </div>
              </div>

              {/* Contact info */}
              <div className="space-y-2 pt-0.5">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Elena Rostova"
                    className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="elena@domain.com"
                      className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Phone</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (541) ..."
                      className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Property / Land Status</label>
                  <select
                    value={landStatus}
                    onChange={(e) => setLandStatus(e.target.value)}
                    className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="own">I own the parcel / land already</option>
                    <option value="escrow">In contract / escrow on land</option>
                    <option value="looking">Currently evaluating land parcels</option>
                    <option value="commercial">Commercial hospitality / resort developer</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-3 py-2 text-xs font-semibold text-zinc-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors"
              >
                Confirm Private Appointment
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
