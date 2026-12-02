"use client";

import Image from "next/image";
import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { useState, useEffect, useRef } from "react";
import { ShieldCheck, Sparkles, ArrowUpRight } from "lucide-react";
import Popup from "./Popup";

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

/* ---------- SMOOTH 0 -> TARGET COUNTER ---------- */
function AnimatedStat({ target, suffix = "", duration = 1500, trigger = true }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let start = null;
    let raf;

    const tick = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(eased * target);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setVal(target);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, trigger]);

  return (
    <span className="tabular-nums">
      {Math.round(val)}
      {suffix}
    </span>
  );
}

const FEATURES = [
  {
    id: "01",
    title: "Local Dubai Expertise",
    tagline: "On-Ground RERA Authority",
    description:
      "Our local knowledge and on-ground presence ensure your property receives professional attention and reliable management.",
    iconSrc: "/whychooseus/1.png",
    metricValue: 19,
    metricSuffix: "+ Yrs",
    metricLabel: "Dubai Market Track Record",
  },
  {
    id: "02",
    title: "Complete Property Care",
    tagline: "Zero-Gap Asset Stewardship",
    description:
      "From tenant management and rent collection to maintenance, we take care of your property with attention to every detail.",
    iconSrc: "/whychooseus/2.png",
    metricValue: 24,
    metricSuffix: "/7",
    metricLabel: "Maintenance & Care Desk",
  },
  {
    id: "03",
    title: "Transparent Communication",
    tagline: "Clear Ledgers & Photo Proof",
    description:
      "Stay informed with regular updates, clear reporting and dedicated communication about your property's performance.",
    iconSrc: "/whychooseus/3.png",
    metricValue: 100,
    metricSuffix: "%",
    metricLabel: "Reporting Transparency",
  },
  {
    id: "04",
    title: "Management From Anywhere",
    tagline: "UK • USA • India • Global",
    description:
      "Whether you live in the UK, USA, India or elsewhere, we make managing your Dubai property simple and hassle-free.",
    iconSrc: "/whychooseus/4.png",
    metricValue: 119,
    metricSuffix: "+",
    metricLabel: "Verified Owner Reviews",
  },
];

export default function OverviewSection() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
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

  const activeFeature = FEATURES[activeIdx];

  return (
    <>
      <section
        id="why-choose-us"
        ref={sectionRef}
        className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} relative py-12 md:py-16 bg-[#FAF8F5] text-[#111111] overflow-hidden`}
      >
        {/* Subtle Architectural Hairline Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #96683f 1px, transparent 1px), linear-gradient(to bottom, #96683f 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* ---------- LEFT COLUMN (5 COLS): EDITORIAL LEAD + ACTIVE PILLAR HIGHLIGHT ---------- */}
            <div
              className={`lg:col-span-5 flex flex-col justify-between transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <div>
                <div className="inline-flex items-center gap-2.5 mb-4">
                  <span className="h-[1px] w-8 bg-[#96683f]" />
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-[#96683f] text-[11px] font-bold uppercase tracking-[0.24em]">
                    Why Choose Us • RERA 1162
                  </span>
                </div>

                <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-[2.85rem] font-medium text-[#111111] leading-[1.1] mb-4 tracking-tight">
                  Your Dubai Property Deserves{" "}
                  <span className="italic text-[#96683f]">Expert Care.</span>
                </h2>

                <p className="font-[family-name:var(--font-inter)] text-[#555555] text-sm sm:text-[15px] leading-relaxed mb-6">
                  Managing a property from abroad should never be complicated.
                  With local expertise, dedicated support, and transparent
                  communication, we protect your asset and peace of mind from
                  anywhere in the world.
                </p>

                {/* Compact Live Highlight Strip Synced With Selected Card */}
                <div className="bg-[#111113] text-white p-4 sm:p-5 border border-[#D4AF37]/30 mb-6 relative overflow-hidden">
                  <span className="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]" />
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                      <Sparkles className="w-3 h-3" />
                      {activeFeature.tagline}
                    </span>
                    <span className="font-[family-name:var(--font-playfair)] italic text-sm text-white/50">
                      {activeFeature.id} / 04
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-[family-name:var(--font-playfair)] text-lg text-white">
                      {activeFeature.title}
                    </span>
                    <span className="font-[family-name:var(--font-playfair)] text-2xl text-[#E6C77A] shrink-0">
                      <AnimatedStat
                        key={activeIdx}
                        target={activeFeature.metricValue}
                        suffix={activeFeature.metricSuffix}
                        duration={850}
                        trigger={isVisible}
                      />
                    </span>
                  </div>
                  <p className="font-[family-name:var(--font-inter)] text-xs text-white/60 mt-1">
                    {activeFeature.metricLabel}
                  </p>
                </div>
              </div>

              {/* 3D Flip Consultation CTA Button */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsPopupOpen(true)}
                  className="group relative flex h-[48px] w-[270px] [perspective:1000px] cursor-pointer"
                >
                  <div className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateX(180deg)]">
                    <div className="absolute inset-0 flex items-center justify-center gap-2 rounded-sm bg-[#111113] [backface-visibility:hidden] font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold uppercase tracking-[0.18em] text-[#E6C77A] border border-[#D4AF37]/40">
                      <span>Book a Property Consultation</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center gap-2 rounded-sm bg-[#96683f] [backface-visibility:hidden] [transform:rotateX(180deg)] font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                      <span>Start Free Assessment</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </button>

                <span className="inline-flex items-center gap-1.5 text-xs font-[family-name:var(--font-plus-jakarta)] text-[#666666]">
                  <ShieldCheck className="w-4 h-4 text-[#96683f]" />
                  <span>No Obligation</span>
                </span>
              </div>
            </div>

            {/* ---------- RIGHT COLUMN (7 COLS): INTERACTIVE 2x2 LUXURY FEATURE MATRIX ---------- */}
            <div
              className={`lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 transition-all duration-700 delay-150 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              {FEATURES.map((feature, index) => {
                const isSelected = activeIdx === index;

                return (
                  <div
                    key={feature.id}
                    onClick={() => setActiveIdx(index)}
                    onMouseEnter={() => setActiveIdx(index)}
                    className={`group relative p-5 sm:p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? "bg-white border-[#96683f] shadow-[0_20px_45px_-18px_rgba(150,104,63,0.25)] -translate-y-0.5"
                        : "bg-white/75 hover:bg-white border-[#111111]/10 hover:border-[#96683f]/50"
                    }`}
                  >
                    {/* Gold Top Accent Bar */}
                    <span
                      className={`absolute top-0 left-0 h-[2px] bg-[#96683f] transition-all duration-500 ${
                        isSelected ? "w-full" : "w-0 group-hover:w-1/2"
                      }`}
                    />

                    <div>
                      {/* Top Row: Icon + Animated Stat */}
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="w-12 h-12 flex items-center justify-center bg-[#FAF8F5] border border-[#96683f]/20 p-2 shrink-0">
                          <Image
                            src={feature.iconSrc}
                            alt={feature.title}
                            width={40}
                            height={40}
                            className="object-contain"
                          />
                        </div>

                        <div className="text-right">
                          <div className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[#96683f] leading-none">
                            <AnimatedStat
                              target={feature.metricValue}
                              suffix={feature.metricSuffix}
                              duration={1600}
                              trigger={isVisible}
                            />
                          </div>
                          <span className="font-[family-name:var(--font-plus-jakarta)] text-[9px] uppercase tracking-[0.16em] text-[#888888]">
                            {feature.id}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-[family-name:var(--font-playfair)] text-lg sm:text-xl font-semibold text-[#111111] mb-2">
                        {feature.title}
                      </h3>

                      <p className="font-[family-name:var(--font-inter)] text-[#555555] text-xs sm:text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#111111]/8 flex items-center justify-between text-[11px] font-[family-name:var(--font-plus-jakarta)] font-semibold uppercase tracking-[0.14em]">
                      <span className="text-[#96683f]">{feature.tagline}</span>
                      <ArrowUpRight
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          isSelected
                            ? "text-[#96683f] translate-x-0.5 -translate-y-0.5"
                            : "text-[#999999]"
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Popup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </>
  );
}