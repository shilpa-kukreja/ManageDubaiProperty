"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Plus_Jakarta_Sans, Inter, Playfair_Display } from "next/font/google";
import { ShieldCheck } from "lucide-react";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-plus-jakarta",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export default function AboutBanner() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section
      aria-label="About Manage Dubai Property"
      className={`${playfair.variable} ${plusJakarta.variable} ${inter.variable} relative w-full h-[52vh] min-h-[380px] max-h-[560px] flex items-center justify-center overflow-hidden bg-[#0D0D0F] text-white border-b border-[#D4AF37]/30`}
    >
      {/* Desktop Banner */}
      <div className="hidden md:block absolute inset-0">
        <Image
          src="/about/about us banner.png"
          alt="Manage Dubai Property skyline and architectural stewardship"
          fill
          sizes="100vw"
          className={`object-cover transition-transform duration-1000 ease-out ${
            mounted ? "scale-100" : "scale-105"
          }`}
          priority
        />
      </div>

      {/* Mobile Banner */}
      <div className="block md:hidden absolute inset-0">
        <Image
          src="/about/about-banner-mobile.jpg"
          alt="Manage Dubai Property mobile banner"
          fill
          sizes="100vw"
          className={`object-cover transition-transform duration-1000 ease-out ${
            mounted ? "scale-100" : "scale-105"
          }`}
          priority
        />
      </div>

      {/* Obsidian Scrim for Contrast & Navbar Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0A0A0C]/75 via-[#0A0A0C]/45 to-[#0A0A0C]/80 z-0"
      />

      {/* Subtle Champagne Gold Radial Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.14),transparent_68%)] z-0"
      />

      {/* Center Editorial Content */}
      <div
        className={`relative z-10 text-center px-6 max-w-4xl mx-auto transition-all duration-700 ease-out ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="inline-flex items-center gap-3 mb-4 justify-center">
          <span className="w-8 h-[1px] bg-[#D4AF37]" />
          <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.24em] text-[#E6C77A] inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            About Manage Dubai Property • RERA #1162
          </span>
          <span className="w-8 h-[1px] bg-[#D4AF37]" />
        </div>

        <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium text-white leading-[1.08] tracking-tight">
          Redefining Property{" "}
          <span className="italic text-[#D4AF37]">Management.</span>
        </h1>
      </div>
    </section>
  );
}