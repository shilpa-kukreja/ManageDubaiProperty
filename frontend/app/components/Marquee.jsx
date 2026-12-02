
"use client";

import { Playfair_Display, Inter } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair"
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter"
});

// Duplicate the arrays to ensure seamless looping
const ROW_ONE = [
  "Expert Management",
  "Dubai Expertise",
  "Complete Property Care",
  "Peace of Mind"
];

const ROW_TWO = [
  "Trusted",
  "Transparent",
  "Reliable",
  "Professional"
];

export default function MarqueeSection() {
  return (
    <section className={`${playfair.variable} ${inter.variable} relative w-full bg-[#fcf9f6] py-8 overflow-hidden`}>

      {/* Ambient Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-[#96683f]/5 blur-[120px] rounded-full pointer-events-none" />

      {/* ================= ROW 1: Solid Text (Moves Left) ================= */}
      <div className="relative flex whitespace-nowrap mb-4 md:mb-8 overflow-hidden">
        <div className="flex animate-marquee-left items-center">
          {[...ROW_ONE, ...ROW_ONE, ...ROW_ONE, ...ROW_ONE].map((item, index) => (
            <div key={index} className="flex items-center">
              <span className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl lg:text-7xl font-medium text-black tracking-tight">
                {item}
              </span>

              {/* Bronze Dot Separator */}
              <span className="mx-6 md:mx-10 w-2 h-2 md:w-3 md:h-3 rounded-full bg-[#96683f]" />
            </div>
          ))}
        </div>
      </div>

      {/* ================= ROW 2: Outlined Text (Moves Right) ================= */}
      <div className="relative flex whitespace-nowrap overflow-hidden">
        <div className="flex animate-marquee-right items-center">
          {[...ROW_TWO, ...ROW_TWO, ...ROW_TWO, ...ROW_TWO].map((item, index) => (
            <div key={index} className="flex items-center">

              {/* Outlined Text Style */}
              <span
                className={`${inter.className} text-4xl md:text-6xl lg:text-7xl text-black font-bold uppercase tracking-wider text-transparent`}
                style={{ WebkitTextStroke: "1px rgba(107, 114, 128, 0.5)" }}
              >
                {item}
              </span>

              {/* Bronze Slash Separator */}
              <span className="mx-6 md:mx-10 font-[family-name:var(--font-playfair)] text-2xl md:text-4xl text-[#96683f] italic">
                /
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ================= INLINE STYLES FOR MARQUEE ANIMATION ================= */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-left {
          animation: marquee-left 50s linear infinite;
        }
        .animate-marquee-right {
          animation: marquee-right 50s linear infinite;
        }
      `}} />
    </section>
  );
}
