"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ArrowUpRight, PhoneCall, MessageSquare, ShieldCheck } from "lucide-react";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-plus-jakarta",
});

export default function ProfessionalCTA() {
  const [isVisible, setIsVisible] = useState(false);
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
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Direct Property Management Advisory"
      className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} relative py-16 md:py-24 bg-[#F7F5F0] text-[#111111] overflow-hidden border-b border-[#111111]/10`}
    >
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

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10">
        {/* Architectural Split Container */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#111111]/12 shadow-[0_24px_65px_-22px_rgba(17,17,18,0.14)] overflow-hidden transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
        >
          {/* Left: Editorial Advisory Copy (7 Cols) */}
          <div className="lg:col-span-7 p-8 sm:p-12 border-b lg:border-b-0 lg:border-r border-[#111111]/10 flex flex-col justify-center relative">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#D4AF37]/40 via-[#D4AF37] to-transparent" />

            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-[#D4AF37]" />

              <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.24em] text-[#C59B27]">
                Direct Advisory • Dubai Property Experts
              </span>

            </div>

            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#111111] leading-[1.15] tracking-tight mb-4">
              Acquire with Confidence.
              <br />
              Manage with{" "}
              <span className="italic text-[#C59B27]">Precision.</span>
            </h2>

            <p className="font-[family-name:var(--font-inter)] text-[#4A4E54] text-sm sm:text-[15px] leading-relaxed max-w-lg">
              Connect directly with our Dubai property specialists for a
              tailored rental yield review, Ejari & leasing support, or
              full-portfolio stewardship.
            </p>
          </div>

          {/* Right: Obsidian Action Panel (5 Cols) */}
          <div className="lg:col-span-5 bg-[#111112] text-white p-8 sm:p-10 flex flex-col justify-between gap-5 relative overflow-hidden">
            {/* Subtle Champagne Gold Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 w-[260px] h-[260px] bg-[#D4AF37]/[0.1] blur-[95px] rounded-full translate-x-1/3 -translate-y-1/3"
            />

            <div className="relative z-10 space-y-3">
              {/* Primary Action */}
              <Link
                href="/contact"
                className="group w-full flex items-center justify-between bg-[#D4AF37] hover:bg-[#E5C356] text-black px-5 py-4 transition-all duration-300 font-[family-name:var(--font-plus-jakarta)] text-xs font-bold uppercase tracking-[0.18em]"
              >
                <span>Request Advisory</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              {/* Secondary Actions */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://wa.me/+971555734830?text=Hello%2C%20I%20would%20like%20an%20advisory%20consultation%20for%20my%20Dubai%20property."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-2 border border-white/15 bg-white/[0.03] hover:border-[#D4AF37] hover:text-[#E6C77A] text-white/85 px-4 py-3.5 transition-all duration-300 font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold uppercase tracking-[0.14em]"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href="tel:+971555734830"
                  className="group flex items-center justify-center gap-2 border border-white/15 bg-white/[0.03] hover:border-[#D4AF37] hover:text-[#E6C77A] text-white/85 px-4 py-3.5 transition-all duration-300 font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold uppercase tracking-[0.14em]"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Call Desk</span>
                </a>
              </div>
            </div>

            {/* Status & RERA Line */}
            <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-[10px] font-[family-name:var(--font-plus-jakarta)] uppercase tracking-[0.18em]">
              <span className="inline-flex items-center gap-2 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Dubai Desk Active</span>
              </span>

              <span className="inline-flex items-center gap-1.5 text-[#E6C77A]/80">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>10+ Yrs</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}