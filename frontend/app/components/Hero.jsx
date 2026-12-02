"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Inter, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import {
  PhoneCall,
  MessageSquare,
  Mail,
  ArrowUpRight,
  ShieldCheck,
  Clock,
  Star,
  Award,
} from "lucide-react";
import Popup from "./Popup";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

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

const HERO_SLIDES = [
  {
    src: "/hero/01.png",
    alt: "Luxury Dubai Marina & Downtown skyline property",
    caption: "Downtown • Marina • Palm Jumeirah",
  },
  {
    src: "/hero/hero.webp",
    alt: "Premium residential tower in Dubai",
    caption: "Full-Service Asset Stewardship",
  },
];

const TRUST_BAR_ITEMS = [
  {
    eyebrow: "Dubai Track Record",
    value: "19+ Years Experience",
    icon: Award,
  },
  {
    eyebrow: "Fully Compliant",
    value: "RERA Registered – 1162",
    icon: ShieldCheck,
  },
  {
    eyebrow: "Ground Engineering",
    value: "24/7 Tenant & Asset Care",
    icon: Clock,
  },
  {
    eyebrow: "119 Google Reviews",
    value: "4.5-Star Owner Rating",
    icon: Star,
  },
];

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <section
        className={`${inter.variable} ${playfair.variable} ${plusJakarta.variable} relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#0A0A0C] text-white`}
      >
        {/* ================= KEN BURNS CAROUSEL BACKGROUND ================= */}
        <div className="absolute inset-0 w-full h-full">
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === currentImage;
            return (
              <div
                key={slide.src}
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                  isActive ? "opacity-100 z-0" : "opacity-0 -z-10"
                }`}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className={`object-cover transition-transform duration-[7000ms] ease-out ${
                    isActive ? "scale-105" : "scale-100"
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* ================= EDITORIAL VIGNETTE & ARCHITECTURAL OVERLAY ================= */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#0A0A0C]/92 via-[#0A0A0C]/68 to-[#0A0A0C]/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#0A0A0C] via-transparent to-[#0A0A0C]/55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        {/* ================= MAIN HERO CONTENT ================= */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pt-36 sm:pt-44 pb-12 my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            {/* Left Editorial Column (9 Cols) */}
            <div className="lg:col-span-9">
              {/* Eyebrow */}
              <div
                className={`inline-flex items-center gap-3 mb-6 transition-all duration-700 ease-out ${
                  mounted
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-5"
                }`}
              >
                <span className="w-9 h-[1px] bg-[#D4AF37]" />
                <span className="font-[family-name:var(--font-plus-jakarta)] text-[#D4AF37] text-[11px] font-bold uppercase tracking-[0.25em]">
                  Professional Property Management • Dubai
                </span>
              </div>

              {/* Headline */}
              <h1
                className={`font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl lg:text-[4.35rem] font-medium text-white leading-[1.08] tracking-tight max-w-4xl mb-6 transition-all duration-700 delay-100 ease-out ${
                  mounted
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
              >
                Your Property,{" "}
                <span className="block italic text-[#D4AF37] mt-1">
                  Our Responsibility.
                </span>
              </h1>

              {/* Subheadline */}
              <p
                className={`font-[family-name:var(--font-inter)] text-white/75 text-[15px] sm:text-lg leading-relaxed max-w-2xl mb-9 transition-all duration-700 delay-200 ease-out ${
                  mounted
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
              >
                Own a property in Dubai without the day-to-day stress. From
                verified tenant placement and Ejari registration to rent
                collection and 24/7 maintenance, our RERA-licensed team manages
                your asset end-to-end.
              </p>

              {/* Primary + Concierge Action Row */}
              <div
                className={`flex flex-wrap items-center gap-3.5 transition-all duration-700 delay-300 ease-out ${
                  mounted
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
              >
                {/* Primary Gold Action */}
                <button
                  type="button"
                  onClick={() => setIsPopupOpen(true)}
                  className="group inline-flex items-center gap-2.5 bg-[#D4AF37] hover:bg-[#E5C356] text-black px-7 py-4 font-[family-name:var(--font-plus-jakarta)] text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 shadow-[0_16px_40px_-12px_rgba(212,175,55,0.45)] cursor-pointer"
                >
                  <span>Get Free Assessment</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                {/* WhatsApp Concierge */}
                <a
                  href="https://wa.me/971555099157?text=Hello%2C%20I%20own%20a%20property%20in%20Dubai%20and%20would%20like%20a%20management%20consultation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 bg-white/[0.07] hover:bg-white/[0.14] border border-white/20 hover:border-[#D4AF37]/60 backdrop-blur-md text-white px-6 py-4 font-[family-name:var(--font-plus-jakarta)] text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300"
                >
                  <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
                  <span>WhatsApp Us</span>
                </a>

                {/* Direct Call */}
                <a
                  href="tel:+971555099157"
                  className="inline-flex items-center gap-2.5 px-4 py-4 text-white/80 hover:text-[#D4AF37] font-[family-name:var(--font-plus-jakarta)] text-xs font-semibold tracking-wider transition-colors duration-300"
                >
                  <PhoneCall className="w-4 h-4 text-[#D4AF37]" />
                  <span>+971 55 509 9157</span>
                </a>
              </div>
            </div>

            {/* Right Slide Progress Indicator (3 Cols) */}
            <div
              className={`lg:col-span-3 flex lg:flex-col lg:items-end justify-between gap-4 transition-all duration-700 delay-300 ${
                mounted ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="lg:text-right">
                <span className="block font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                  0{currentImage + 1} / 0{HERO_SLIDES.length}
                </span>
                <span className="font-[family-name:var(--font-playfair)] italic text-sm text-white/75">
                  {HERO_SLIDES[currentImage].caption}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setCurrentImage(idx)}
                    aria-label={`View slide ${idx + 1}`}
                    className={`h-[3px] transition-all duration-500 cursor-pointer ${
                      idx === currentImage
                        ? "w-10 bg-[#D4AF37]"
                        : "w-4 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ================= ARCHITECTURAL CREDENTIAL DOCK ================= */}
        <div
          className={`relative z-20 w-full bg-[#0E0E10]/85 backdrop-blur-xl border-t border-white/15 transition-all duration-700 delay-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="max-w-9xl mx-auto grid grid-cols-2 lg:grid-cols-5">
            {TRUST_BAR_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.value}
                  className="flex flex-col justify-center px-6 py-4 sm:py-5 border-b lg:border-b-0 border-r border-white/10 hover:bg-white/[0.03] transition-colors"
                >
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.18em] text-[#E6C77A]/80 mb-1">
                    {item.eyebrow}
                  </span>
                  <div className="flex items-center gap-2 text-white font-[family-name:var(--font-playfair)] text-sm sm:text-base font-medium">
                    <Icon className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{item.value}</span>
                  </div>
                </div>
              );
            })}

            {/* Dock Action Cell */}
            <button
              type="button"
              onClick={() => setIsPopupOpen(true)}
              className="col-span-2 lg:col-span-1 group flex items-center justify-center gap-2 px-6 py-4 sm:py-5 bg-black hover:bg-[#D4AF37] text-white hover:text-black font-[family-name:var(--font-plus-jakarta)] text-xs font-bold uppercase tracking-[0.18em] transition-colors duration-300 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Book Consultation</span>
            </button>
          </div>
        </div>
      </section>

      <Popup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </>
  );
}