"use client";

import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ShieldCheck } from "lucide-react";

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

export default function OurStory() {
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

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT SIDE: Architectural Image Frame (6 Cols) */}
          <div
            className={`lg:col-span-6 relative transition-all duration-700 ease-out ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="relative bg-[#111112] p-2.5 sm:p-3 border border-[#D4AF37]/35 shadow-[0_28px_75px_-22px_rgba(17,17,18,0.28)]">
              <div className="relative aspect-[4/4] sm:aspect-[5/4] overflow-hidden bg-[#1B1B1D] group">
                <Image
                  src="/about/banner.jpg"
                  alt="Manage Dubai Property architectural heritage"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F]/75 via-transparent to-transparent" />

                {/* Bottom Credential Strip */}
                <div className="absolute bottom-3 left-3 right-3 bg-[#111112]/90 backdrop-blur-md border border-[#D4AF37]/35 px-4 py-2.5 flex items-center justify-between gap-3">
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.18em] text-[#E6C77A] inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                    RERA Registered #1162
                  </span>
                  <span className="font-[family-name:var(--font-playfair)] italic text-xs text-white/85">
                    19+ Years in Dubai
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Editorial Story (6 Cols) */}
          <div
            className={`lg:col-span-6 transition-all duration-700 delay-150 ease-out ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-[#D4AF37]" />
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold uppercase tracking-[0.24em] text-[#C59B27]">
                Our Story
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-[3.1rem] font-medium text-[#111111] leading-[1.12] tracking-tight mb-7">
              A Journey Built on{" "}
              <span className="italic text-[#C59B27]">Trust.</span>
            </h2>

            <div className="space-y-5 border-l-2 border-[#D4AF37]/60 pl-5 sm:pl-7">
              <p className="font-[family-name:var(--font-inter)] text-[#3E4248] text-sm sm:text-[15px] leading-relaxed">
                <strong className="font-semibold text-[#111111]">
                  Founded in Dubai,
                </strong>{" "}
                Manage Dubai Property began with a clear conviction: local and
                overseas property owners deserve transparent, accountable
                stewardship without chasing updates or coordinating fragmented
                contractors.
              </p>

              <p className="font-[family-name:var(--font-inter)] text-[#4A4E54] text-sm sm:text-[15px] leading-relaxed">
                Over 19+ years of operating in the Dubai market, we have built
                disciplined systems around verified tenant screening, Ejari and
                DLD compliance, scheduled inspections, and timely rent
                reporting—protecting your asset through every market cycle.
              </p>

              <p className="font-[family-name:var(--font-inter)] text-[#4A4E54] text-sm sm:text-[15px] leading-relaxed">
                Whether you own a single apartment or a multi-unit portfolio
                across Dubai&apos;s prime communities, our commitment remains the
                same: treating every property with precision and care as if it
                were our own.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}