"use client";

import { useEffect, useState, useRef } from "react";
import { Playfair_Display, Inter } from "next/font/google";

const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair"
});

const inter = Inter({ 
  subsets: ["latin"], 
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter"
});

const STATS = [
  { 
    value: 2007, 
    suffix: "", 
    label: "Established",
    isYear: true 
  },
  { 
    value: 30, 
    suffix: "+", 
    label: "Years Combined Experience" 
  },
  { 
    value: 1000, 
    suffix: "s", 
    label: "Happy Clients Worldwide" 
  },
  { 
    value: "All", 
    suffix: ".", 
    label: "Major Dubai Developers",
    isText: true
  },
];

// 👈 Sub-component to handle the counting animation
function AnimatedNumber({ endValue, suffix, isText, isYear }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          if (isText) return; // Skip counting for text values like "All"

          let startTimestamp = null;
          const duration = 2000; // 2 seconds animation

          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            
            // Easing function for a smooth slowdown at the end
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            
            setCount(Math.floor(easeOutQuart * endValue));

            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setCount(endValue); // Ensure it hits the exact final number
            }
          };

          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 } // Trigger when 50% of the element is visible
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [endValue, isText, hasAnimated]);

  // Format the year without a comma (e.g., 2,007 -> 2007)
  const displayValue = isYear ? count : count.toLocaleString();

  return (
    <div ref={elementRef} className="flex items-baseline justify-center">
      <span className="font-[family-name:var(--font-playfair)] text-5xl md:text-6xl lg:text-7xl font-semibold text-white tracking-tight">
        {isText ? endValue : displayValue}
      </span>
      <span className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl font-semibold text-[#96683f] ml-1">
        {suffix}
      </span>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className={`${playfair.variable} ${inter.variable} relative w-full bg-[#96683f] py-8 md:py-12 overflow-hidden`}>
      
      {/* Ambient Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#96683f]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Top & Bottom Decorative Lines */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-10" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8 md:gap-x-12">
          {STATS.map((stat, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center"
            >
              {/* Animated Number */}
              <AnimatedNumber 
                endValue={stat.value} 
                suffix={stat.suffix} 
                isText={stat.isText}
                isYear={stat.isYear}
              />
              
              {/* Label */}
              <p className={`${inter.className} mt-4 text-white/50 text-[10px] md:text-[10px] font-bold uppercase tracking-[0.2em] max-w-[160px] leading-relaxed`}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Decorative Line */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mt-10" />
      </div>
    </section>
  );
}