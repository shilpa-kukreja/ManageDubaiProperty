"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Plus_Jakarta_Sans, Inter, Playfair_Display } from "next/font/google";
import {
  ShieldCheck,
  ArrowUpRight,
  KeyRound,
  Sparkles,
  Building2,
} from "lucide-react";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-plus-jakarta",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-playfair",
});

/* ---------- SMOOTH COUNT-UP NUMBER COMPONENT ---------- */
function AnimatedCounter({
  target,
  duration = 1600,
  decimals = 0,
  prefix = "",
  suffix = "",
  trigger = true,
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    let startTime = null;
    let frameId;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Cubic ease-out for luxury smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * target);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [target, duration, trigger]);

  const formatted =
    decimals > 0 ? count.toFixed(decimals) : Math.round(count).toLocaleString();

  return (
    <span className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

const KEYCARD_MODES = [
  {
    step: "01",
    tab: "Leasing & Ejari",
    tag: "Zero-Vacancy Focus",
    headline: "Verified Tenants Placed Fast",
    summary:
      "Featured across Bayut, Property Finder & Dubizzle with strict tenant KYC and full DLD/Ejari registration.",
    statLabel: "Avg. Placement Time",
    statValue: 14,
    statSuffix: " Days",
    statPrefix: "",
  },
  {
    step: "02",
    tab: "24/7 Care",
    tag: "Dubai Ground Engineering",
    headline: "Inspections & Rapid Maintenance",
    summary:
      "Scheduled condition audits with HD photo reports and vetted Dubai contractors—protecting your asset 24/7.",
    statLabel: "Emergency Response",
    statValue: 2,
    statSuffix: " Hrs",
    statPrefix: "< ",
  },
  {
    step: "03",
    tab: "Rent & Yield",
    tag: "Remote Owner Control",
    headline: "Transparent Returns Worldwide",
    summary:
      "Automated rent collection, renewal negotiations, and crystal-clear monthly statements for global owners.",
    statLabel: "Occupancy Retention",
    statValue: 98,
    statSuffix: "%",
    statPrefix: "",
  },
];

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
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

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const current = KEYCARD_MODES[activeIdx];

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`${plusJakarta.variable} ${inter.variable} ${playfair.variable} relative w-full py-12 md:py-16 bg-[#F7F5F0] text-[#111111] overflow-hidden`}
    >
      {/* Subtle Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #8A6236 1px, transparent 1px), linear-gradient(to bottom, #8A6236 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* ---------- LEFT (5 COLS): COMPACT EDITORIAL STORY + ANIMATED COUNTERS ---------- */}
          <div
            className={`lg:col-span-5 transition-all duration-700 ease-out ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="h-[1px] w-8 bg-[#96683f]" />
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold tracking-[0.24em] uppercase text-[#96683f]">
                About Us • RERA 1162
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-[2.85rem] font-medium leading-[1.1] tracking-tight text-[#111111] mb-4">
              Your Dubai Property,{" "}
              <span className="italic text-[#96683f]">
                Run Like a Private Asset.
              </span>
            </h2>

            <p className="font-[family-name:var(--font-inter)] text-[#4A4A4A] text-sm sm:text-[15px] leading-relaxed mb-7">
              Whether you live in London, Mumbai, New York, or Dubai, our
              on-ground specialists handle tenant placement, rent collection,
              Ejari, and 24/7 maintenance—so your property earns effortlessly
              while you stay in complete control.
            </p>

            {/* Compact 3-Stat Row with 0 -> Target Count-Up */}
            <div className="grid grid-cols-3 gap-4 py-4 mb-7 border-y border-[#111111]/12">
              <div>
                <div className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-semibold text-[#111111]">
                  <AnimatedCounter
                    target={19}
                    suffix="+"
                    duration={1500}
                    trigger={isVisible}
                  />
                </div>
                <div className="font-[family-name:var(--font-plus-jakarta)] text-[10px] uppercase tracking-[0.14em] text-[#666666] mt-0.5">
                  Years in Dubai
                </div>
              </div>

              <div>
                <div className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-semibold text-[#96683f]">
                  <AnimatedCounter
                    target={119}
                    suffix="+"
                    duration={1700}
                    trigger={isVisible}
                  />
                </div>
                <div className="font-[family-name:var(--font-plus-jakarta)] text-[10px] uppercase tracking-[0.14em] text-[#666666] mt-0.5">
                  Google Reviews
                </div>
              </div>

              <div>
                <div className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-semibold text-[#111111]">
                  <AnimatedCounter
                    target={4.5}
                    decimals={1}
                    suffix="★"
                    duration={1600}
                    trigger={isVisible}
                  />
                </div>
                <div className="font-[family-name:var(--font-plus-jakarta)] text-[10px] uppercase tracking-[0.14em] text-[#666666] mt-0.5">
                  Owner Rating
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 bg-[#111111] hover:bg-[#96683f] text-white px-6 py-3.5 font-[family-name:var(--font-plus-jakarta)] text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-300"
              >
                <span>Get Free Assessment</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* <a
                href="#services"
                className="font-[family-name:var(--font-plus-jakarta)] text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] hover:text-[#96683f] underline underline-offset-4 transition-colors"
              >
                See All Services
              </a> */}
            </div>
          </div>

          {/* ---------- RIGHT (7 COLS): INTERACTIVE SPOTLIGHT STEWARDSHIP VAULT ---------- */}
          <div
            className={`lg:col-span-7 transition-all duration-700 ease-out delay-150 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div
              onMouseMove={handleCardMouseMove}
              className="relative bg-[#111112] text-white p-3.5 sm:p-4 shadow-[0_28px_75px_-20px_rgba(0,0,0,0.4)] border border-[#D4AF37]/30 overflow-hidden"
            >
              {/* Cursor-Reactive Champagne Gold Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(420px circle at ${mousePos.x}% ${mousePos.y}%, rgba(212, 175, 55, 0.14), transparent 65%)`,
                }}
              />

              {/* Gold Corner Accents */}
              {/* <span className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#D4AF37]" />
              <span className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#D4AF37]" /> */}

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
                {/* Architectural Photo Frame (5 Cols) */}
                <div className="md:col-span-5 relative min-h-[240px] md:min-h-[345px] overflow-hidden bg-[#1B1B1D] group">
                  <Image
                    src="/about/about.png"
                    alt="Dubai luxury property skyline"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  {/* <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-black/65 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[10px] font-[family-name:var(--font-plus-jakarta)] uppercase tracking-[0.16em] text-[#E6C77A]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>RERA Reg. 1162</span>
                  </div> */}

                  {/* Floating Mini Experience Counter inside Photo */}
                  {/* <div className="absolute bottom-3 left-3 right-3 bg-black/65 backdrop-blur-md border border-white/10 p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] uppercase tracking-[0.18em] text-[#E6C77A]">
                        Prime Coverage
                      </span>
                      <Building2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                    </div>
                    <p className="font-[family-name:var(--font-playfair)] text-sm text-white mt-1">
                      Downtown • Marina • Palm • Business Bay
                    </p>
                  </div> */}
                </div>

                {/* Interactive "Owner Stewardship Pass" (7 Cols) */}
                <div className="md:col-span-7 flex flex-col justify-between p-4 sm:p-5 bg-gradient-to-br from-[#19191C] to-[#121214] border border-white/10">
                  <div>
                    {/* Pass Header */}
                    <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <KeyRound className="w-4 h-4 text-[#D4AF37]" />
                        <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">
                          Owner Stewardship Pass
                        </span>
                      </div>
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                    </div>

                    {/* Interactive Mode Switcher */}
                    <div className="grid grid-cols-3 gap-1.5 mb-5">
                      {KEYCARD_MODES.map((item, idx) => {
                        const active = idx === activeIdx;
                        return (
                          <button
                            key={item.step}
                            type="button"
                            onClick={() => setActiveIdx(idx)}
                            className={`text-left p-2.5 border transition-all cursor-pointer ${
                              active
                                ? "bg-[#D4AF37] text-black border-[#D4AF37] shadow-md"
                                : "bg-white/[0.03] text-white/70 border-white/10 hover:border-white/25 hover:text-white"
                            }`}
                          >
                            <div
                              className={`font-[family-name:var(--font-plus-jakarta)] text-[9px] font-bold tracking-widest ${
                                active ? "text-black/75" : "text-[#D4AF37]"
                              }`}
                            >
                              {item.step}
                            </div>
                            <div className="font-[family-name:var(--font-plus-jakarta)] text-[11px] font-semibold leading-tight mt-0.5 truncate">
                              {item.tab}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Dynamic Card Content */}
                    <div className="space-y-2">
                      <span className="inline-block font-[family-name:var(--font-plus-jakarta)] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                        {current.tag}
                      </span>
                      <h3 className="font-[family-name:var(--font-playfair)] text-xl sm:text-2xl text-white leading-snug">
                        {current.headline}
                      </h3>
                      <p className="font-[family-name:var(--font-inter)] text-xs sm:text-[13px] text-white/70 leading-relaxed">
                        {current.summary}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Live Animated Metric Strip */}
                  <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="block font-[family-name:var(--font-plus-jakarta)] text-[10px] uppercase tracking-[0.16em] text-white/45">
                        {current.statLabel}
                      </span>
                      <span className="font-[family-name:var(--font-playfair)] text-xl font-medium text-[#E6C77A]">
                        <AnimatedCounter
                          key={activeIdx}
                          target={current.statValue}
                          prefix={current.statPrefix}
                          suffix={current.statSuffix}
                          duration={900}
                          trigger={isVisible}
                        />
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] text-emerald-400 font-[family-name:var(--font-plus-jakarta)]">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Active Dubai Desk</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}