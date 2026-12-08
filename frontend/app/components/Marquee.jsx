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
  { text: "Strategic Property Management", italic: false },
  { text: "Dubai Market Expertise", italic: true },
  { text: "Dedicated Owner Support", italic: false },
  { text: "Exceptional Property Care", italic: true },
];

const ROW_TWO = [
  { text: "Dedicated Property Experts", badge: "DPM" },
  { text: "Strategic Tenant Placement", badge: "01" },
  { text: "24/7 Maintenance Support", badge: "UAE" },
  { text: "Transparent Owner Reporting", badge: "100%" },
];



export default function MarqueeSection() {
  return (
    <section
      aria-label="Dubai Property Management Highlights"
      className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} relative w-full bg-[#F7F5F0] text-[#111111] py-6 md:py-8 border-y border-[#D4AF37]/30 overflow-hidden select-none`}
    >
      {/* Champagne Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[220px] bg-[#D4AF37]/[0.08] blur-[110px] rounded-full"
      />

      {/* Subtle Architectural Micro-Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Edge-Faded Kinetic Track Wrapper */}
      <div
        className="relative z-10 space-y-2 md:space-y-3"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        {/* ================= ROW 1: Editorial Serif Ribbon (Moves Left) ================= */}
        <div className="group flex whitespace-nowrap overflow-hidden pb-3 md:pb-4">
          <div className="flex w-max animate-marquee-left group-hover:[animation-play-state:paused] items-center">
            {[...ROW_ONE, ...ROW_ONE, ...ROW_ONE, ...ROW_ONE].map(
              (item, index) => (
                <div
                  key={`r1-${index}`}
                  className="inline-flex items-center transition-transform duration-300 hover:scale-[1.03]"
                >
                  <span
                    className={`font-[family-name:var(--font-playfair)] text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight leading-snug transition-colors duration-300 cursor-default ${
                      item.italic
                        ? "italic text-[#C59B27]"
                        : "text-[#111111] hover:text-[#C59B27]"
                    }`}
                  >
                    {item.text}
                  </span>

                  {/* Architectural Gold Diamond Separator */}
                  <span className="mx-5 sm:mx-8 inline-flex items-center justify-center w-2 h-2 rotate-45 border border-[#D4AF37] bg-[#D4AF37]/15" />
                </div>
              )
            )}
          </div>
        </div>

        {/* ================= ROW 2: Outlined Architectural Ribbon + Gold Tags (Moves Right) ================= */}
        <div className="group flex whitespace-nowrap overflow-hidden">
          <div className="flex w-max animate-marquee-right group-hover:[animation-play-state:paused] items-center">
            {[...ROW_TWO, ...ROW_TWO, ...ROW_TWO, ...ROW_TWO].map(
              (item, index) => (
                <div
                  key={`r2-${index}`}
                  className="inline-flex items-center group/item"
                >
                  <span
                    className="font-[family-name:var(--font-plus-jakarta)] text-xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.12em] leading-none transition-all duration-300 cursor-default text-transparent group-hover/item:text-[#111111]"
                    style={{
                      WebkitTextStroke: "1.2px rgba(212, 175, 55, 0.65)",
                    }}
                  >
                    {item.text}
                  </span>

                  {/* Micro Gold Pill Tag Separator */}
                  <span className="mx-4 sm:mx-7 inline-flex items-center px-2.5 py-0.5 border border-[#D4AF37]/45 bg-[#D4AF37]/[0.1] font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold tracking-[0.2em] text-[#C59B27]">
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