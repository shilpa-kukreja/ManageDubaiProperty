"use client";

import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { ShieldCheck, MapPin, Clock, FileCheck2 } from "lucide-react";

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

const VALUES = [
  {
    code: "01",
    title: "Absolute Transparency",
    description:
      "No hidden fees or vague updates. Receive itemized financial statements, clear photo documentation, and direct communication with your account manager.",
    Icon: FileCheck2,
  },
  {
    code: "02",
    title: "Uncompromising Trust",
    description:
      "We steward your property as if it were our own—combining rigorous tenant vetting, Ejari compliance, and disciplined rent collection.",
    Icon: ShieldCheck,
  },
  {
    code: "03",
    title: "Dubai Market Mastery",
    description:
      "Backed by 10+ years of Dubai property market experience, our guidance is shaped by local rental trends, community insights, and a deep understanding of the city's real estate landscape.",
  Icon: MapPin,
  },
  {
    code: "04",
    title: "24/7 Peace of Mind",
    description:
      "From peak-summer AC issues to urgent plumbing repairs, vetted Dubai technicians and rapid response protocols keep your asset protected.",
    Icon: Clock,
  },
];

export default function CoreValues() {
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
      aria-label="Core Values"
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
        {/* Section Header */}
        <div
          className={`flex flex-col items-center text-center max-w-2xl mx-auto mb-12 md:mb-16 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-[#D4AF37]" />
            <span className="font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold uppercase tracking-[0.24em] text-[#C59B27]">
              Our Values
            </span>
            <span className="w-8 h-[1px] bg-[#D4AF37]" />
          </div>

          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-[3.1rem] font-medium text-[#111111] leading-[1.12] tracking-tight">
            The Principles That{" "}
            <span className="italic text-[#C59B27]">Guide Us.</span>
          </h2>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {VALUES.map(({ code, title, description, Icon }, index) => (
            <div
              key={code}
              style={{ transitionDelay: `${index * 90}ms` }}
              className={`group relative bg-white border border-[#111111]/12 hover:border-[#D4AF37] p-7 shadow-[0_18px_45px_-25px_rgba(17,17,18,0.14)] hover:shadow-[0_24px_60px_-20px_rgba(17,17,18,0.2)] transition-all duration-500 flex flex-col ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              {/* Top Champagne Gold Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#D4AF37]/30 via-[#D4AF37] to-[#E6C77A] opacity-60 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Top Row: Icon + Architectural Index */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-11 h-11 bg-[#F7F5F0] border border-[#D4AF37]/40 flex items-center justify-center text-[#C59B27] transition-colors duration-300 group-hover:bg-[#111112] group-hover:text-[#D4AF37] group-hover:border-[#111112]">
                  <Icon className="w-5 h-5" />
                </div>

                <span className="font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold tracking-[0.2em] text-[#9A9A9A] group-hover:text-[#C59B27] transition-colors">
                  {code}
                </span>
              </div>

              {/* Card Title */}
              <h3 className="font-[family-name:var(--font-playfair)] text-xl font-medium text-[#111111] tracking-tight mb-3 transition-colors duration-300 group-hover:text-[#C59B27]">
                {title}
              </h3>

              {/* Description */}
              <p className="font-[family-name:var(--font-inter)] text-[#4A4E54] text-sm leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}