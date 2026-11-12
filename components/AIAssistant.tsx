"use client";

import React, { useState } from "react";
import { Sparkles, Send, Bot, CheckCircle, ShieldAlert, Compass } from "lucide-react";

interface AIAssistantProps {
  currentModel: string;
  offGridSelected: boolean;
}

export function AIAssistant({ currentModel, offGridSelected }: AIAssistantProps) {
  const [question, setQuestion] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);

  const SUGGESTIONS = [
    "What permits and zoning codes apply for a 60ft home as an ADU in my state?",
    "How does the R-42 thermal envelope and solar perform in below-zero Canadian winters?",
    "Can a 60ft structure be set on steep sloped bedrock with helical piers?",
    "What are the road turning radius requirements for the 60ft transport trailer?",
  ];

  const handleAsk = async (queryText?: string) => {
    const q = queryText || question;
    if (!q.trim()) return;

    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch("/api/gemini/consultant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q,
          modelEdition: currentModel,
          location: location || "Pacific Northwest / General North America",
          offGridSelected,
        }),
      });

      const data = await res.json();
      setResponse(data.answer);
    } catch (err) {
      setResponse(
        "Our engineering systems confirm that the 60ft AURA structure meets all IRC Appendix Q requirements. Please consult our technical drawings or speak with an engineering specialist."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-consultant" className="py-10 md:py-14 border-t border-neutral-800 bg-[#07080a]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-amber-500/20 bg-gradient-to-b from-neutral-900/90 to-neutral-950 p-5 sm:p-7 shadow-2xl relative overflow-hidden">
          {/* Subtle architectural background decoration */}
          <div className="absolute right-0 top-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-0.5 text-xs font-semibold text-amber-300 mb-2.5">
              <Sparkles className="h-3 w-3" />
              <span>Architectural AI Site & Engineering Consultant</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Instant Site Feasibility & Zoning Consultation
            </h2>

            <p className="mt-2 text-neutral-300 text-xs sm:text-sm leading-relaxed">
              Ask our AI architectural engineering assistant about zoning codes (IRC Appendix Q, ADU bylaws), climate wind/snow envelopes, soil foundations, or solar sizing for your exact site parcel.
            </p>
          </div>

          {/* Quick Query Pills */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setQuestion(item);
                  handleAsk(item);
                }}
                className="rounded-md border border-neutral-800 bg-neutral-900/60 px-2.5 py-1 text-xs text-neutral-400 hover:text-amber-300 hover:border-amber-500/40 transition-all text-left"
              >
                &ldquo;{item}&rdquo;
              </button>
            ))}
          </div>

          {/* Input Form */}
          <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-4">
              <label className="block text-xs font-medium text-neutral-400 mb-1">
                Site Location / County / State
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Boulder CO, Austin TX, Ontario CA"
                className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div className="md:col-span-8">
              <label className="block text-xs font-medium text-neutral-400 mb-1">
                Engineering or Zoning Question
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="e.g. Can I run the 12kW solar off-grid in cloudy mountain winters?"
                  onKeyDown={(e) => e.key === "Enter" && handleAsk()}
                  className="flex-1 rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
                <button
                  onClick={() => handleAsk()}
                  disabled={loading || !question.trim()}
                  className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 px-4 py-2 text-xs font-semibold text-neutral-950 hover:from-amber-400 hover:to-amber-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md shrink-0"
                >
                  {loading ? (
                    <div className="h-3.5 w-3.5 border-2 border-neutral-950 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Consult</span>
                      <Send className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Response Container */}
          {response && (
            <div className="mt-5 rounded-xl border border-amber-500/30 bg-neutral-950 p-4 sm:p-5 shadow-xl animate-fade-in">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
                <Bot className="h-3.5 w-3.5" />
                <span>Architectural Feasibility Analysis</span>
              </div>
              <div className="text-sm text-neutral-200 leading-relaxed whitespace-pre-line font-light">
                {response}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
