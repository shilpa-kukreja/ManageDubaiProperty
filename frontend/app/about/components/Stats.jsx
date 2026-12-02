"use client";

import { useEffect, useState, useRef } from "react";
import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";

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

const STATS = [
  {
    value: 2007,
    suffix: "",
    label: "Established",
    isYear: true,
  },
  {
    value: 19,
    suffix: "+",
    label: "Years in Dubai",
  },
  {
    value: 119,
    suffix: "+",
    label: "Verified Google Reviews",
  },
  {
    value: "All",
    suffix: ".",
    label: "Major Dubai Developers",
    isText: true,
  },
];

function AnimatedNumber({ endValue, suffix, isText, isYear }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const node = elementRef.current;
    if (!node) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || isText) {
      setHasAnimated(true);
      setCount(typeof endValue === "number" ? endValue : 0);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          let startTimestamp = null;
          const duration = 1800;

          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);

            setCount(Math.floor(easeOutQuart * endValue));

            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setCount(endValue);
            }
          };

          window.requestAnimationFrame(step);
          observer.unobserve(node);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [endValue, isText, hasAnimated]);

  const displayValue = isYear ? count : count.toLocaleString();

  return (
    <div ref={elementRef} className="flex items-baseline justify-center">
      <span className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl font-medium text-white tracking-tight tabular-nums">
        {isText ? endValue : displayValue}
      </span>
      <span className="font-[family-name:var(--font-playfair)] italic text-3xl sm:text-4xl md:text-5xl font-medium text-[#D4AF37] ml-1">
        {suffix}
      </span>
    </div>
  );
}

export default function StatsSection() {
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
      aria-label="Dubai Property Stewardship Metrics"
      className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} relative w-full bg-[#111112] text-white py-8 border-y border-[#D4AF37]/25 overflow-hidden`}
    >
      {/* Champagne Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[240px] bg-[#D4AF37]/[0.08] blur-[120px] rounded-full"
      />

      {/* Subtle Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* Top Champagne Gold Hairline */}
        {/* <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent mb-10" /> */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 md:gap-x-10">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              style={{ transitionDelay: `${index * 90}ms` }}
              className={`flex flex-col items-center text-center transition-all duration-700 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <AnimatedNumber
                endValue={stat.value}
                suffix={stat.suffix}
                isText={stat.isText}
                isYear={stat.isYear}
              />

              <span className="mt-3 h-[1px] w-8 bg-[#D4AF37]/50" />

              <p className="font-[family-name:var(--font-plus-jakarta)] mt-3 text-white/65 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] max-w-[180px] leading-relaxed">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Champagne Gold Hairline */}
        {/* <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent mt-10" /> */}
      </div>
    </section>
  );
}