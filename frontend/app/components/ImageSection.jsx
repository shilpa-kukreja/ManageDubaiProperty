"use client";

import { useEffect, useRef, useState } from "react";
import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ArrowUpRight, ShieldCheck, MessageSquare } from "lucide-react";
import Popup from "./Popup";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-plus-jakarta",
});

export default function SnaggingParallaxSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} relative w-full overflow-hidden py-12 md:py-16 flex items-center justify-center bg-[#0A0A0C] border-y border-[#D4AF37]/25`}
      >
        {/* ================= PARALLAX BACKGROUND ================= */}
        <div className="absolute inset-0 w-full h-full">
          <div
            className="w-full h-full bg-scroll md:bg-fixed bg-center bg-cover"
            style={{ backgroundImage: "url('/image/image banner.png')" }}
          />
          {/* Deep Obsidian Layered Vignette */}
          <div className="absolute inset-0 bg-[#0A0A0C]/75" />
          {/* <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at center, rgba(212, 175, 55, 0.12) 0%, rgba(10, 10, 12, 0.85) 75%)",
            }}
          /> */}
        </div>

        {/* Subtle Architectural Hairline Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* ================= CENTERED EDITORIAL CONTENT ================= */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 w-full">
          <div className="flex flex-col items-center text-center">
            {/* Eyebrow in Champagne Gold */}
            <div
              className={`inline-flex items-center justify-center gap-3 mb-5 transition-all duration-700 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <span className="w-8 h-[1px] bg-[#D4AF37]" />
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[#D4AF37] text-[11px] font-bold uppercase tracking-[0.25em]">
                Professional Property Management
              </span>
              <span className="w-8 h-[1px] bg-[#D4AF37]" />
            </div>

            {/* Heading with Gold Italic Emphasis */}
            <h2
              className={`font-[family-name:var(--font-playfair)] text-3xl sm:text-5xl lg:text-[3.5rem] font-medium text-white leading-[1.12] tracking-tight mb-5 transition-all duration-700 delay-100 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              Your Dubai Property, <br className="hidden sm:block" />
              <span className="italic text-[#D4AF37]">
                In Trusted Local Hands.
              </span>
            </h2>

            {/* Concise Subcopy */}
            <p
              className={`font-[family-name:var(--font-inter)] text-white/75 text-sm sm:text-[16px] leading-relaxed max-w-2xl mx-auto mb-9 transition-all duration-700 delay-200 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              From verified tenant placement and Ejari registration to 24/7
              maintenance and periodic inspections—our RERA-licensed Dubai team
              protects your asset wherever you are in the world.
            </p>

            {/* CTA Buttons Row */}
            <div
              className={`flex flex-wrap items-center justify-center gap-4 transition-all duration-700 delay-300 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <button
                type="button"
                onClick={() => setIsPopupOpen(true)}
                className="group inline-flex items-center justify-center gap-2.5 bg-[#D4AF37] hover:bg-[#E5C356] text-black py-4 px-8 font-[family-name:var(--font-plus-jakarta)] text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 shadow-[0_18px_45px_-12px_rgba(212,175,55,0.45)] cursor-pointer"
              >
                <span>Get a Consultation</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href="https://wa.me/971555099157?text=Hello%2C%20I%20would%20like%20to%20book%20a%20property%20management%20consultation%20in%20Dubai."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-white/[0.06] hover:bg-white/[0.14] border border-white/20 hover:border-[#D4AF37]/60 backdrop-blur-md text-white py-4 px-7 font-[family-name:var(--font-plus-jakarta)] text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300"
              >
                <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
                <span>WhatsApp Desk</span>
              </a>
            </div>

            {/* RERA Credential Pill */}
            {/* <div
              className={`mt-8 inline-flex items-center gap-2 text-[11px] font-[family-name:var(--font-plus-jakarta)] uppercase tracking-[0.18em] text-[#E6C77A]/85 transition-all duration-700 delay-400 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>RERA Registered #1162 • 19+ Years in Dubai</span>
            </div> */}
          </div>
        </div>
      </section>

      {/* Render Popup */}
      <Popup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </>
  );
}