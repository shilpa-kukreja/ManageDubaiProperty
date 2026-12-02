"use client";

import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ShieldCheck, Sparkles } from "lucide-react";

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

const ROW_ONE = [
  { text: "Expert Management", italic: false },
  { text: "Dubai Expertise", italic: true },
  { text: "Complete Property Care", italic: false },
  { text: "Total Peace of Mind", italic: true },
];

const ROW_TWO = [
  { text: "RERA Licensed 1162", badge: "DLD" },
  { text: "Zero-Vacancy Leasing", badge: "ROI" },
  { text: "24/7 Concierge Care", badge: "UAE" },
  { text: "Transparent Reporting", badge: "100%" },
];

export default function MarqueeSection() {
  return (
    <section
      aria-label="Dubai Property Management Highlights"
      className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} relative w-full bg-[#FAF8F5] text-[#111111] py-10 md:py-14 border-y border-[#96683f]/20 overflow-hidden select-none`}
    >
      {/* Warm Bronze Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[220px] bg-[#96683f]/[0.07] blur-[110px] rounded-full"
      />

      {/* Subtle Architectural Micro-Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #96683f 1px, transparent 1px), linear-gradient(to bottom, #96683f 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Top Architectural Credential Bar */}
      {/* <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 mb-6 md:mb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#111111]/10">
          <div className="inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#96683f]" />
            <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.26em] text-[#96683f]">
              Dubai Prime Stewardship Standard
            </span>
          </div>

          <div className="inline-flex items-center gap-3.5 text-[10px] sm:text-[11px] font-[family-name:var(--font-plus-jakarta)] font-semibold uppercase tracking-[0.2em] text-[#555555]">
            <span>Downtown</span>
            <span className="text-[#96683f]">•</span>
            <span>Marina</span>
            <span className="text-[#96683f]">•</span>
            <span>Palm Jumeirah</span>
            <span className="hidden sm:inline text-[#96683f]">•</span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[#111111]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#96683f]" />
              RERA 1162
            </span>
          </div>
        </div>
      </div> */}

      {/* Edge-Faded Kinetic Track Wrapper */}
      <div
        className="relative z-10 space-y-4 md:space-y-6"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        {/* ================= ROW 1: Editorial Serif Ribbon (Moves Left) ================= */}
        <div className="group flex whitespace-nowrap overflow-hidden">
          <div className="flex w-max animate-marquee-left group-hover:[animation-play-state:paused] items-center">
            {[...ROW_ONE, ...ROW_ONE, ...ROW_ONE, ...ROW_ONE].map(
              (item, index) => (
                <div
                  key={`r1-${index}`}
                  className="inline-flex items-center transition-transform duration-300 hover:scale-[1.03]"
                >
                  <span
                    className={`font-[family-name:var(--font-playfair)] text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight transition-colors duration-300 cursor-default ${
                      item.italic
                        ? "italic text-[#96683f]"
                        : "text-[#111111] hover:text-[#96683f]"
                    }`}
                  >
                    {item.text}
                  </span>

                  {/* Architectural Bronze Diamond Separator */}
                  <span className="mx-6 sm:mx-10 inline-flex items-center justify-center w-2.5 h-2.5 rotate-45 border border-[#96683f] bg-[#96683f]/15" />
                </div>
              )
            )}
          </div>
        </div>

        {/* ================= ROW 2: Outlined Architectural Ribbon + Bronze Tags (Moves Right) ================= */}
        <div className="group flex whitespace-nowrap overflow-hidden">
          <div className="flex w-max animate-marquee-right group-hover:[animation-play-state:paused] items-center">
            {[...ROW_TWO, ...ROW_TWO, ...ROW_TWO, ...ROW_TWO].map(
              (item, index) => (
                <div
                  key={`r2-${index}`}
                  className="inline-flex items-center group/item"
                >
                  <span
                    className="font-[family-name:var(--font-plus-jakarta)] text-2xl sm:text-4xl md:text-5xl font-bold uppercase tracking-[0.12em] transition-all duration-300 cursor-default text-transparent group-hover/item:text-[#111111]"
                    style={{
                      WebkitTextStroke: "1.2px rgba(150, 104, 63, 0.55)",
                    }}
                  >
                    {item.text}
                  </span>

                  {/* Micro Bronze Pill Tag Separator */}
                  <span className="mx-5 sm:mx-8 inline-flex items-center px-2.5 py-0.5 border border-[#96683f]/35 bg-[#96683f]/[0.08] font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold tracking-[0.2em] text-[#96683f]">
                    {item.badge}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* ================= SEAMLESS LOOP ANIMATION ================= */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes marquee-left {
              0% { transform: translate3d(0, 0, 0); }
              100% { transform: translate3d(-50%, 0, 0); }
            }
            @keyframes marquee-right {
              0% { transform: translate3d(-50%, 0, 0); }
              100% { transform: translate3d(0, 0, 0); }
            }
            .animate-marquee-left {
              animation: marquee-left 42s linear infinite;
            }
            .animate-marquee-right {
              animation: marquee-right 42s linear infinite;
            }
          `,
        }}
      />
    </section>
  );
}