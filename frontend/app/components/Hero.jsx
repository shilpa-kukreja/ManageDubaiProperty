"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Inter, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { Mail, ShieldCheck, Clock, Star, Award } from "lucide-react";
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
    src: "/hero/hero1.jpeg",
    alt: "Luxury Dubai Marina & Downtown skyline property",
    caption: "Downtown • Marina • Palm Jumeirah",
  },
];


const TRUST_BAR_ITEMS = [
  { eyebrow: "Dubai Track Record", value: "10+ Years Experience", icon: Award },
  { eyebrow: "Professional Management", value: "Dedicated Property Experts", icon: ShieldCheck },
  { eyebrow: "Ground Engineering", value: "24/7 Tenant & Asset Care", icon: Clock },
  { eyebrow: "119 Client Reviews", value: "4.5-Star Owner Rating", icon: Star },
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
        className={`${inter.variable} ${playfair.variable} ${plusJakarta.variable} relative w-full overflow-hidden bg-[#0A0A0C] text-white`}
      >
        {/* ================= CAROUSEL IMAGES (define the section height) ================= */}
        <div className="relative w-full">
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === currentImage;
            return (
              <div
                key={slide.src}
                className={`${
                  index === 0 ? "relative" : "absolute inset-0"
                } w-full transition-opacity duration-1000 ease-out ${
                  isActive ? "opacity-100 z-0" : "opacity-0 -z-10"
                }`}
              >
                {/* Plain img so it sizes naturally to the container width */}
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="w-full h-auto block"
                />
              </div>
            );
          })}
        </div>

        {/* ================= ARCHITECTURAL CREDENTIAL DOCK (floats at bottom of image) ================= */}
        <div
          className={`absolute bottom-0 left-0 right-0 z-20 w-full bg-[#0E0E10]/85 backdrop-blur-xl border-t border-white/15 transition-all duration-700 delay-500 ${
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