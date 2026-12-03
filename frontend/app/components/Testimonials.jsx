"use client";

import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Star, Quote } from "lucide-react";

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


const TESTIMONIALS = [
  {
    quote:
      "Managing my Dubai property from the UK used to feel complicated, but their team has made everything remarkably straightforward. From tenant coordination to regular property updates and maintenance, everything is handled professionally. I have complete confidence knowing my investment is in good hands.",
    author: "Michael Chen",
    role: "Property Investor, London, UK",
    initials: "MC",
  },
  {
    quote:
      "I invested in Dubai real estate from the United States and needed a reliable team on the ground. Their organized approach to tenant sourcing, property inspections, and rental management has made ownership completely hassle-free. Communication is consistent, clear, and professional.",
    author: "James Anderson",
    role: "Real Estate Investor, New York, USA",
    initials: "JA",
  },
  {
    quote:
      "Living in Canada while owning property in Dubai means I need a management team I can trust. They have handled tenant placement, documentation, and maintenance coordination with great attention to detail. Their regular updates make me feel connected to my investment.",
    author: "Sarah Williams",
    role: "Overseas Property Owner, Toronto, Canada",
    initials: "SW",
  },
  {
    quote:
      "What I value most is their responsiveness and transparency. Whenever a maintenance issue comes up, their team coordinates the necessary work and keeps me informed throughout. Managing my Dubai property from Australia has become much easier and more convenient.",
    author: "David Thompson",
    role: "Property Investor, Sydney, Australia",
    initials: "DT",
  },
  {
    quote:
      "As an investor based in India, I wanted dependable local support for my Dubai property. Their team manages rental requirements, tenant communication, and ongoing property care efficiently. I particularly appreciate their professional approach and timely updates.",
    author: "Robert Mitchell",
    role: "Real Estate Investor, Mumbai, India",
    initials: "RM",
  },
  {
    quote:
      "Owning an investment property in Dubai while living in Germany requires reliable local management. From marketing and tenant selection to rental administration and property upkeep, their team has made the entire experience smooth and well-organized.",
    author: "Emily Carter",
    role: "International Property Investor, Berlin, Germany",
    initials: "EC",
  },
];


const AUTOSCROLL_TIME = 4500;

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);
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

  useEffect(() => {
    if (!isVisible || isPaused) return;

    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const pct = Math.min((elapsed / AUTOSCROLL_TIME) * 100, 100);
      setProgress(pct);

      if (elapsed >= AUTOSCROLL_TIME) {
        setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isVisible, isPaused, activeIndex]);

  const selectSlide = (nextIndex) => {
    setProgress(0);
    setActiveIndex(nextIndex);
  };

  const handleNext = () => {
    selectSlide((activeIndex + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    selectSlide((activeIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} py-8 md:py-12 bg-[#F7F5F0] text-[#111111] overflow-hidden relative selection:bg-[#D4AF37] selection:text-black`}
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

      {/* Ambient Champagne Gold Glow */}
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[280px] bg-[#D4AF37]/10 blur-[120px] rounded-full"
      /> */}

      <div className="max-w-6xl mx-auto px-6 md:px-10 relative z-10">
        {/* ---------- SECTION HEADER ---------- */}
        <div
          className={`flex flex-col items-center text-center max-w-2xl mx-auto mb-8 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-[#D4AF37]" />
            <span className="font-[family-name:var(--font-plus-jakarta)] text-[#D4AF37] text-[11px] font-bold uppercase tracking-[0.24em]">
              Client Testimonials • 4.5★ Across 119+ Reviews
            </span>
            <span className="w-8 h-[1px] bg-[#D4AF37]" />
          </div> */}

          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-[3.25rem] font-medium text-[#111111] leading-[1.12] tracking-tight mb-3">
            Trusted by Property Owners{" "}
            <span className="italic text-[#D4AF37]">Worldwide.</span>
          </h2>

          {/* <p className="font-[family-name:var(--font-inter)] text-[#4A4A4A] text-sm sm:text-[15px] leading-relaxed max-w-lg">
            Local and overseas landlords rely on our Dubai team for transparent
            reporting, rapid maintenance, and dependable rental returns.
          </p> */}
        </div>

        {/* ---------- AUTO-ADVANCE GOLD PROGRESS TRACK ---------- */}
        <div
          className={`w-full max-w-[220px] mx-auto h-[2px] bg-[#111111]/12 mb-8 overflow-hidden transition-opacity duration-700 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="h-full bg-[#D4AF37] transition-[width] duration-75 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* ---------- CAROUSEL STAGE ---------- */}
        <div
          className={`relative h-[430px] sm:h-[380px] w-full max-w-5xl mx-auto flex items-center justify-center transition-all duration-700 delay-150 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {TESTIMONIALS.map((testimonial, index) => {
            let offset = index - activeIndex;
            const half = Math.floor(TESTIMONIALS.length / 2);
            if (offset > half) offset -= TESTIMONIALS.length;
            if (offset < -half) offset += TESTIMONIALS.length;

            const isActive = offset === 0;
            const isLeft = offset === -1;
            const isRight = offset === 1;

            let transformStyle = "translate3d(0, 0, 0) scale(0.85)";
            let cardClasses =
              "z-10 opacity-0 pointer-events-none border-[#111111]/10";

            if (isActive) {
              transformStyle = "translate3d(0, 0, 0) scale(1)";
              cardClasses =
                "z-30 opacity-100 border-[#D4AF37]/60 shadow-[0_28px_65px_-20px_rgba(17,17,18,0.22)]";
            } else if (isLeft) {
              transformStyle = "translate3d(-78%, 12px, 0) scale(0.9)";
              cardClasses =
                "hidden sm:block z-20 opacity-35 hover:opacity-60 cursor-pointer border-[#111111]/10";
            } else if (isRight) {
              transformStyle = "translate3d(78%, 12px, 0) scale(0.9)";
              cardClasses =
                "hidden sm:block z-20 opacity-35 hover:opacity-60 cursor-pointer border-[#111111]/10";
            }

            return (
              <article
                key={testimonial.author}
                onClick={() => {
                  if (isLeft) handlePrev();
                  if (isRight) handleNext();
                }}
                style={{ transform: transformStyle }}
                className={`absolute w-full max-w-lg transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform ${cardClasses}`}
              >
                <div className="bg-white border border-inherit p-7 sm:p-9 relative overflow-hidden">
                  {/* Top Gold Accent Bar */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-40"
                    }`}
                  />

                  {/* Decorative Quote Icon */}
                  <Quote
                    aria-hidden="true"
                    className="w-8 h-8 text-[#D4AF37]/25 mb-3"
                  />

                  {/* Gold Stars */}
                  <div
                    aria-label="5 out of 5 stars"
                    className="flex items-center gap-1 text-[#D4AF37] mb-4"
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]"
                      />
                    ))}
                  </div>

                  {/* Quote Copy */}
                  <blockquote className="font-[family-name:var(--font-inter)] text-[#374151] text-sm sm:text-[15px] leading-[1.7] mb-6 min-h-[108px]">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>

                  {/* Author Footer */}
                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#111111]/10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#111112] border border-[#D4AF37]/40 flex items-center justify-center font-[family-name:var(--font-plus-jakarta)] font-bold text-[#D4AF37] text-xs tracking-wider shrink-0">
                        {testimonial.initials}
                      </div>
                      <div>
                        <h3 className="font-[family-name:var(--font-playfair)] text-[#111111] text-lg font-semibold leading-tight">
                          {testimonial.author}
                        </h3>
                        <p className="font-[family-name:var(--font-plus-jakarta)] text-[#96683f] text-[10px] font-bold uppercase tracking-[0.14em] mt-0.5">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>

                    <span className="font-[family-name:var(--font-playfair)] italic text-sm text-[#111111]/35">
                      0{index + 1}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* ---------- NAVIGATION CONTROLS ---------- */}
        <div
          className={`flex items-center justify-center gap-5 mt-8 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="group w-10 h-10 border border-[#111111]/15 bg-white flex items-center justify-center hover:border-[#D4AF37] hover:bg-[#D4AF37] transition-all duration-300 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#111111] group-hover:text-black transition-colors" />
          </button>

          {/* Gold Step Bars */}
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((item, index) => (
              <button
                key={item.author}
                type="button"
                onClick={() => selectSlide(index)}
                aria-label={`Go to testimonial from ${item.author}`}
                className={`h-1.5 transition-all duration-300 cursor-pointer ${
                  activeIndex === index
                    ? "w-7 bg-[#D4AF37]"
                    : "w-2 bg-[#111111]/20 hover:bg-[#D4AF37]/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="group w-10 h-10 border border-[#111111]/15 bg-white flex items-center justify-center hover:border-[#D4AF37] hover:bg-[#D4AF37] transition-all duration-300 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4 text-[#111111] group-hover:text-black transition-colors" />
          </button>
        </div>
      </div>
            <div className="mt-12 md:mt-16 h-[1px] w-full bg-[#111111]/12" />

    </section>
  );
}