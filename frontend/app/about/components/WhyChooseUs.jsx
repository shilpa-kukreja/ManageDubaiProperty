"use client";

import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check, ArrowUpRight, ShieldCheck } from "lucide-react";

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


const CHECKLIST_ITEMS = [
  "10+ years of hands-on Dubai property expertise",
  "Transparent terms and itemized financial reporting",
  "Targeted tenant placement across leading Dubai portals",
  "Proactive vacancy management and long-term landlord relationships",
  "End-to-end support from onboarding to lease renewal",
  "Professional tenancy documentation and Ejari coordination",
];


export default function WhyChooseUsSection() {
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
      aria-label="Why Choose Manage Dubai Property"
      className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} relative py-8 md:py-12 bg-[#F7F5F0] text-[#111111] overflow-hidden border-b border-[#111111]/10`}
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

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT SIDE: Editorial Checklist (7 Cols) */}
          <div
            className={`lg:col-span-7 transition-all duration-700 ease-out ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-[#D4AF37]" />
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold uppercase tracking-[0.24em] text-[#C59B27]">
                Making the Right Choice
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-[3.1rem] font-medium text-[#111111] leading-[1.12] tracking-tight mb-7">
              What to Look For in a{" "}
              <span className="italic text-[#C59B27]">Property Partner.</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CHECKLIST_ITEMS.map((item, index) => (
                <div
                  key={item}
                  style={{ transitionDelay: `${index * 70}ms` }}
                  className={`group flex items-start gap-3.5 bg-white border border-[#111111]/10 hover:border-[#D4AF37] p-4 transition-all duration-300 ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  }`}
                >
                  <div className="w-6 h-6 bg-[#F7F5F0] border border-[#D4AF37]/50 flex items-center justify-center text-[#C59B27] shrink-0 mt-0.5 transition-colors duration-300 group-hover:bg-[#111112] group-hover:text-[#D4AF37] group-hover:border-[#111112]">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span className="font-[family-name:var(--font-inter)] text-[#3E4248] text-sm leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE: Obsidian CTA Card (5 Cols) */}
          <div
            className={`lg:col-span-5 relative transition-all duration-700 delay-150 ease-out ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            {/* Offset Champagne Gold Frame */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-2.5 border border-[#D4AF37]/30 pointer-events-none"
            />

            <div className="relative bg-[#111112] text-white border border-[#D4AF37]/35 p-7 sm:p-10 overflow-hidden shadow-[0_28px_75px_-20px_rgba(0,0,0,0.45)]">
              {/* Top Champagne Gold Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#D4AF37]/40 via-[#D4AF37] to-[#E6C77A]" />

              {/* Champagne Gold Ambient Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 w-[320px] h-[320px] bg-[#D4AF37]/[0.12] blur-[110px] rounded-full translate-x-1/3 -translate-y-1/3"
              />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-6 h-[1px] bg-[#D4AF37]" />
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
                    Why Choose Us
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-medium text-white leading-[1.18] mb-4">
                  A Smooth Solution for{" "}
                  <span className="italic text-[#D4AF37]">
                    Managing Your Property.
                  </span>
                </h3>

                <p className="font-[family-name:var(--font-inter)] text-white/70 text-xs sm:text-sm leading-relaxed mb-7">
                  Every step—from tenant placement to Ejari, rent collection, and
                  24/7 maintenance—is handled seamlessly. Whether you reside in
                  Dubai or overseas, your asset is protected and your returns
                  stay consistent.
                </p>

                <Link
                  href="/contact"
                  className="group w-full flex items-center justify-center gap-2 h-[48px] bg-[#D4AF37] hover:bg-[#E5C356] text-black transition-all duration-300 font-[family-name:var(--font-plus-jakarta)] text-xs font-bold uppercase tracking-[0.18em]"
                >
                  <span>Talk to a Manager</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-[family-name:var(--font-plus-jakarta)] uppercase tracking-[0.16em] text-white/55">
                  <span className="inline-flex items-center gap-1.5 text-[#E6C77A]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                    Dubai Property Experts
                  </span>
                  <span>+971 55 573 4830</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}