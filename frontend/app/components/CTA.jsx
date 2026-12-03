"use client";

import { useState } from "react";
import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import {
  MessageSquare,
  PhoneCall,
  Mail,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Clock,
} from "lucide-react";
import Popup from "./Popup";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-plus-jakarta",
});

const ASSET_TYPES = [
  "Apartment",
  "Villa / Townhouse",
  "Off-Plan Handover",
  "Commercial",
];

export default function CTASection() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState("Apartment");
  const [glowPos, setGlowPos] = useState({ x: 75, y: 30 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y });
  };

  return (
    <>
      <section
        id="contact"
        className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} py-8 md:py-12 bg-[#F7F5F0] relative overflow-hidden`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Floating Architectural Concierge Panel */}
          <div
            onMouseMove={handleMouseMove}
            className="relative bg-[#0E0E10] text-white overflow-hidden shadow-[0_32px_80px_-24px_rgba(0,0,0,0.55)] border border-[#D4AF37]/25"
          >
            {/* Cursor-Reactive Champagne & Bronze Aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                background: `radial-gradient(520px circle at ${glowPos.x}% ${glowPos.y}%, rgba(212, 175, 55, 0.14), rgba(150, 104, 63, 0.06) 40%, transparent 70%)`,
              }}
            />

            {/* Subtle Architectural Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)",
                backgroundSize: "56px 56px",
              }}
            />

            {/* Corner Gold Brackets */}
            <span className="pointer-events-none absolute top-0 left-0 w-7 h-7 border-t-2 border-l-2 border-[#D4AF37]" />
            <span className="pointer-events-none absolute bottom-0 right-0 w-7 h-7 border-b-2 border-r-2 border-[#D4AF37]" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-7 sm:p-10 md:p-12">
              {/* ---------- LEFT (7 COLS): EDITORIAL STATEMENT + ASSET SELECTOR ---------- */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="w-8 h-[1px] bg-[#D4AF37]" />
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-[#D4AF37] text-[11px] font-bold uppercase tracking-[0.24em]">
                    Private Owner Concierge • Dubai
                  </span>
                </div>

                <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-white leading-[1.1] tracking-tight mb-4">
                  Leave the Heavy{" "}
                  <span className="italic text-[#D4AF37]">Lifting to Us.</span>
                </h2>


                <p className="font-[family-name:var(--font-inter)] text-white/65 text-sm sm:text-[15px] leading-relaxed max-w-xl mb-6">
                  Book a complimentary property consultation and receive tailored
                  management solutions from an experienced Dubai property management
                  team that treats your real estate investment with the utmost care.
                </p>


                {/* Quick Property Type Tag Selector */}
                <div className="mb-6">
                  <span className="block font-[family-name:var(--font-plus-jakarta)] text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45 mb-2.5">
                    What Type of Dubai Property Do You Own?
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {ASSET_TYPES.map((type) => {
                      const active = selectedAsset === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedAsset(type)}
                          className={`px-3.5 py-1.5 text-xs font-[family-name:var(--font-plus-jakarta)] font-semibold tracking-wide border transition-all cursor-pointer ${active
                              ? "bg-[#D4AF37] text-black border-[#D4AF37]"
                              : "bg-white/[0.03] text-white/70 border-white/12 hover:border-white/30 hover:text-white"
                            }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Trust & Response Strip */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 border-t border-white/10 text-xs text-white/60 font-[family-name:var(--font-inter)]">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                   <span>Trusted Property Management Experts</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#D4AF37]" />
                    <span>Avg. Response Under 15 Mins</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#E6C77A]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Selected: {selectedAsset}</span>
                  </span>
                </div>
              </div>

              {/* ---------- RIGHT (5 COLS): CONCIERGE ACTION CARD ---------- */}
              <div className="lg:col-span-5 bg-[#151519]/95 backdrop-blur-xl border border-white/10 p-5 sm:p-6 flex flex-col gap-3.5">
                <div className="flex items-center justify-between pb-3 mb-1 border-b border-white/10">
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
                    Speak With Our Dubai Desk
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 font-[family-name:var(--font-plus-jakarta)]">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    Online Now
                  </span>
                </div>

                {/* Primary: WhatsApp Concierge */}
                <a
                  href={`https://wa.me/971555099157?text=${encodeURIComponent(
                    `Hello, I own a ${selectedAsset} in Dubai and would like a property management consultation.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between w-full px-5 py-3.5 bg-[#D4AF37] hover:bg-[#E5C356] text-black transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <div className="text-left">
                      <span className="block font-[family-name:var(--font-plus-jakarta)] text-xs font-bold uppercase tracking-[0.14em]">
                        Chat on WhatsApp
                      </span>
                      <span className="block font-[family-name:var(--font-inter)] text-[11px] text-black/75">
                        Instant reply for {selectedAsset} owners
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                {/* Secondary: Direct Call */}
                <a
                  href="tel:+971555099157"
                  className="group flex items-center justify-between w-full px-5 py-3.5 bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 hover:border-[#D4AF37]/50 text-white transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <PhoneCall className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <div className="text-left">
                      <span className="block font-[family-name:var(--font-plus-jakarta)] text-xs font-semibold uppercase tracking-[0.14em]">
                        Call Dubai Office
                      </span>
                      <span className="block font-[family-name:var(--font-inter)] text-[11px] text-white/55">
                        +971 55 573 4830 • Direct Line
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#D4AF37] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                {/* Tertiary: Send Message / Popup Trigger */}
                <button
                  type="button"
                  onClick={() => setIsPopupOpen(true)}
                  className="group flex items-center justify-between w-full px-5 py-3.5 bg-white text-[#111111] hover:bg-[#F3EFE6] transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#96683f] shrink-0" />
                    <div className="text-left">
                      <span className="block font-[family-name:var(--font-plus-jakarta)] text-xs font-bold uppercase tracking-[0.14em]">
                        Request Custom Proposal
                      </span>
                      <span className="block font-[family-name:var(--font-inter)] text-[11px] text-[#555555]">
                        Share property details via inquiry form
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#111111] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Popup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        defaultPropertyType={selectedAsset}
      />
    </>
  );
}