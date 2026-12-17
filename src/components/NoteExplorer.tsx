"use client";

import React, { useState } from "react";
import { Sparkles, Heart, Trees } from "lucide-react";

interface NoteExplorerProps {
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
}

export const NoteExplorer: React.FC<NoteExplorerProps> = ({ topNotes, heartNotes, baseNotes }) => {
  const [activeSection, setActiveSection] = useState<"top" | "heart" | "base">("top");

  const sections = [
    {
      id: "top" as const,
      title: "Top Notes (Opening Scent)",
      phase: "First 30 Minutes",
      description: "The initial scent you smell right after applying. Fresh, light, and uplifting.",
      notes: topNotes && topNotes.length > 0 ? topNotes : ["Bergamot", "Saffron", "Pink Pepper"],
      icon: Sparkles,
      timeframe: "First 30 Mins",
    },
    {
      id: "heart" as const,
      title: "Heart Notes (Main Character)",
      phase: "1 - 5 Hours",
      description: "The main body of the perfume that blooms as the fragrance warms to your skin.",
      notes: heartNotes && heartNotes.length > 0 ? heartNotes : ["Taif Rose", "Amber", "Nutmeg"],
      icon: Heart,
      timeframe: "Next 1-5 Hours",
    },
    {
      id: "base" as const,
      title: "Base Notes (Deep Lasting Scent)",
      phase: "6 - 16+ Hours",
      description: "The deep, rich foundation (oud, woods, amber) that stays noticeable on your clothes for hours.",
      notes: baseNotes && baseNotes.length > 0 ? baseNotes : ["Cambodian Oud", "Bourbon Vanilla", "White Musk"],
      icon: Trees,
      timeframe: "Lasts 6-16+ Hours",
    },
  ];

  const current = sections.find((s) => s.id === activeSection) || sections[0];
  const Icon = current.icon;

  return (
    <div className="rounded-3xl bg-white border border-[#b88e38]/20 p-6 sm:p-7 space-y-6 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#b88e38]/15 pb-4">
        <div className="space-y-0.5">
          <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#8c671d] font-royal block">
            Fragrance Structure
          </span>
          <h3 className="font-royal font-bold text-base text-[#1c1917] tracking-wide">
            Fragrance Notes Breakdown
          </h3>
        </div>
        <span className="font-serif italic text-xs text-[#8c671d]">
          "Naeemi Naam Hai Mohabbat Ka"
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* Layer Selectors (Left 6 cols) */}
        <div className="md:col-span-6 flex flex-col justify-center space-y-3">
          {sections.map((section, idx) => {
            const SectionIcon = section.icon;
            const isSelected = activeSection === section.id;

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => setActiveSection(section.id)}
                className={`w-full p-4 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? "bg-[#faf8f5] border-[#b88e38] shadow-[0_4px_20px_rgba(184,142,56,0.12)] ring-1 ring-[#b88e38]/40"
                    : "bg-white border-[#b88e38]/15 hover:border-[#b88e38]/40 hover:bg-[#faf8f5]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      isSelected
                        ? "bg-[#b88e38] text-white"
                        : "bg-[#f5efe6] text-[#78716c]"
                    }`}
                  >
                    <SectionIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#1c1917]">
                      {idx === 0 ? "Top Notes" : idx === 1 ? "Heart Notes" : "Base Notes"}
                    </h4>
                    <span className="text-[10px] text-[#78716c] block">
                      {section.timeframe}
                    </span>
                  </div>
                </div>

                <span className="text-[9px] uppercase tracking-wider text-[#8c671d] font-medium border border-[#b88e38]/30 px-2 py-0.5 rounded-full bg-white shadow-xs">
                  {section.phase}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Layer Note Showcase (Right 6 cols) */}
        <div className="md:col-span-6 flex flex-col justify-between p-6 rounded-2xl bg-[#faf8f5] border border-[#b88e38]/20 space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#8c671d]">
              <Icon className="w-4 h-4 text-[#b88e38]" />
              <h4 className="font-royal font-bold text-xs uppercase tracking-widest text-[#1c1917]">
                {current.title}
              </h4>
            </div>

            <p className="text-xs text-[#57534e] font-light leading-relaxed">
              {current.description}
            </p>
          </div>

          <div className="space-y-2 pt-3 border-t border-[#b88e38]/15">
            <span className="text-[9px] font-bold text-[#8c671d] uppercase tracking-[0.2em] block font-royal">
              Key Notes
            </span>
            <div className="flex flex-wrap gap-2">
              {current.notes.map((note, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-xl bg-white border border-[#b88e38]/30 text-xs font-serif text-[#1c1917] tracking-wide shadow-xs"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
