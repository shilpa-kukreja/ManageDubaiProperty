"use client";

import Image from "next/image";
import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";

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

const PROCESS_STEPS = [
  {
    step: "01",
    shortTitle: "Consultation",
    title: "Initial Consultation",
    timeline: "Day 1 • Free Strategy Call",
    deliverable: "Custom Rental Yield & Management Roadmap",
    description:
      "We begin by understanding your property, management requirements, and expectations. Whether you live in Dubai or overseas, our team tailors the ideal management plan for your asset.",
    image: "/process/11.jpg",
  },
  {
    step: "02",
    shortTitle: "Assessment",
    title: "Property Assessment",
    timeline: "Day 2–3 • On-Site Audit",
    deliverable: "HD Condition Report & Market Valuation",
    description:
      "Our ground specialists evaluate your property's location, condition, and readiness—benchmarking rental value and identifying any touch-ups needed to command top market rent.",
    image: "/process/12.jpg",
  },
  {
    step: "03",
    shortTitle: "Tenant Placement",
    title: "Tenant Management",
    timeline: "Week 1–2 • Verified Leasing",
    deliverable: "KYC Screening, Lease & Ejari Registration",
    description:
      "We handle premium listing exposure across Bayut, Property Finder & Dubizzle, viewings, strict tenant screening, and complete Ejari/DLD tenancy documentation.",
    image: "/process/13.jpg",
  },
  {
    step: "04",
    shortTitle: "Rent Collection",
    title: "Rent Collection",
    timeline: "Scheduled • Zero-Stress Payouts",
    deliverable: "Direct Bank Transfers & Monthly Statements",
    description:
      "We coordinate rental cheques and transfers, monitor collection schedules, and deliver transparent monthly financial statements—wherever you are in the world.",
    image: "/process/14.avif",
  },
  {
    step: "05",
    shortTitle: "Maintenance",
    title: "Maintenance & Inspections",
    timeline: "24/7 • Proactive Care",
    deliverable: "Time-Stamped Inspection Photos & Vetted Repairs",
    description:
      "We coordinate rapid-response repairs, preventive AC & engineering checks, and periodic inspections so your Dubai property stays in pristine condition.",
    image: "/process/15.jpg",
  },
  {
    step: "06",
    shortTitle: "Ongoing Care",
    title: "Ongoing Property Management",
    timeline: "365 Days • Complete Stewardship",
    deliverable: "Dedicated Local Manager & Renewal Strategy",
    description:
      "From day-to-day tenant communication to timely lease renewals and asset oversight, our local team protects your property and maximizes long-term returns.",
    image: "/process/16.jpg",
  },
];

export default function ProcessSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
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

  // Smooth auto-advance every 4.5s (pauses on hover so user can read)
  useEffect(() => {
    if (!isVisible || isPaused) return;

    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isVisible, isPaused, activeStep]);

  const handlePrev = () => {
    setActiveStep((prev) =>
      prev === 0 ? PROCESS_STEPS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
  };

  const current = PROCESS_STEPS[activeStep];

  return (
    <section
      id="process"
      ref={sectionRef}
      className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} relative w-full bg-[#0D0D0F] text-white py-12 md:py-16 overflow-hidden`}
    >
      {/* Subtle Champagne Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[460px] h-[460px] rounded-full bg-[#D4AF37]/[0.06] blur-[130px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* ---------- COMPACT EDITORIAL HEADER ---------- */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-[#D4AF37]" />
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold tracking-[0.25em] uppercase text-[#D4AF37]">
                Seamless 6-Stage Journey
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-[3rem] font-normal text-white leading-[1.1] tracking-tight">
              How We Manage Your{" "}
              <span className="italic text-[#D4AF37]">Dubai Asset.</span>
            </h2>
          </div>

          <p className="font-[family-name:var(--font-inter)] text-white/60 text-sm sm:text-[15px] max-w-md leading-relaxed">
            A transparent, end-to-end stewardship framework built for effortless
            ownership—whether you reside in Dubai or anywhere in the world.
          </p>
        </div>

        {/* ---------- INTERACTIVE 6-STAGE ARCHITECTURAL STEP RAIL ---------- */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-6 transition-all duration-700 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = idx === activeStep;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`group relative text-left px-3.5 py-3 border transition-all duration-300 cursor-pointer overflow-hidden ${
                  isActive
                    ? "bg-white/[0.08] border-[#D4AF37]"
                    : "bg-white/[0.02] border-white/10 hover:border-white/25 hover:bg-white/[0.04]"
                }`}
              >
                {/* Top Active Gold Indicator Line */}
                <span
                  className={`absolute top-0 left-0 h-[2px] bg-[#D4AF37] transition-all duration-500 ${
                    isActive ? "w-full" : "w-0 group-hover:w-1/3"
                  }`}
                />

                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`font-[family-name:var(--font-playfair)] text-sm italic ${
                      isActive ? "text-[#D4AF37]" : "text-white/40"
                    }`}
                  >
                    {item.step}
                  </span>
                  {isActive && (
                    <Sparkles className="w-3 h-3 text-[#D4AF37] animate-pulse" />
                  )}
                </div>

                <div
                  className={`font-[family-name:var(--font-plus-jakarta)] text-xs font-semibold truncate ${
                    isActive ? "text-white" : "text-white/65 group-hover:text-white"
                  }`}
                >
                  {item.shortTitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* ---------- MAIN CINEMATIC STAGE (COMPACT & HIGH-IMPACT) ---------- */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className={`relative w-full min-h-[430px] md:min-h-[470px] border border-white/15 bg-[#141417] overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75)] transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Gold Corner Brackets */}
          {/* <span className="pointer-events-none absolute top-0 left-0 z-30 w-7 h-7 border-t-2 border-l-2 border-[#D4AF37]" />
          <span className="pointer-events-none absolute bottom-0 right-0 z-30 w-7 h-7 border-b-2 border-r-2 border-[#D4AF37]" /> */}

          {/* Crossfading Photos with Subtle Ken Burns Motion */}
          {PROCESS_STEPS.map((step, index) => {
            const isCurrent = activeStep === index;
            return (
              <div
                key={step.step}
                className={`absolute inset-0 transition-all duration-1000 ease-out ${
                  isCurrent
                    ? "opacity-100 scale-100 z-10"
                    : "opacity-0 scale-105 z-0 pointer-events-none"
                }`}
              >
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  priority={index === 0}
                />
              </div>
            );
          })}

          {/* Layered Luxury Vignette Overlay */}
          <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#0A0A0C]/95 via-[#0A0A0C]/70 to-[#0A0A0C]/20 pointer-events-none" />
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#0A0A0C] via-transparent to-black/30 pointer-events-none" />

          {/* Oversized Watermark Step Number */}
          {/* <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute top-4 right-6 md:right-10 z-20 font-[family-name:var(--font-playfair)] text-[6rem] md:text-[9.5rem] font-semibold leading-none text-white/[0.08]"
          >
            {current.step}
          </div> */}

          {/* Foreground Content Grid */}
          <div className="relative z-30 h-full min-h-[430px] md:min-h-[470px] p-6 sm:p-10 md:p-12 flex flex-col justify-between">
            {/* Top Row: Timeline Pill & Prev/Next Controls */}
            <div className="flex items-center justify-between gap-4">
              {/* <div className="inline-flex items-center gap-2 bg-black/60 backdrop-blur-md border border-[#D4AF37]/35 px-3.5 py-1.5">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="font-[family-name:var(--font-plus-jakarta)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E6C77A]">
                  {current.timeline}
                </span>
              </div> */}

              {/* Prev / Next Arrows */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous step"
                  className="w-10 h-10 flex items-center justify-center bg-black/55 hover:bg-[#D4AF37] text-white hover:text-black border border-white/20 hover:border-[#D4AF37] backdrop-blur-md transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next step"
                  className="w-10 h-10 flex items-center justify-center bg-black/55 hover:bg-[#D4AF37] text-white hover:text-black border border-white/20 hover:border-[#D4AF37] backdrop-blur-md transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bottom Row: Step Story + Owner Deliverable Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mt-12">
              {/* Left Narrative (7 Cols) */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-[family-name:var(--font-playfair)] italic text-2xl sm:text-3xl text-[#D4AF37]">
                    Stage {current.step}
                  </span>
                  <span className="h-[1px] w-10 bg-[#D4AF37]/60" />
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-xs uppercase tracking-[0.18em] text-white/55">
                    of 06
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-[2.65rem] font-medium text-white leading-tight mb-3">
                  {current.title}
                </h3>

                <p className="font-[family-name:var(--font-inter)] text-white/75 text-sm sm:text-[15px] leading-relaxed max-w-xl">
                  {current.description}
                </p>
              </div>

              {/* Right Glassmorphic Deliverable Proof Card (5 Cols) */}
              <div className="lg:col-span-5 bg-[#121215]/90 backdrop-blur-xl border border-[#D4AF37]/30 p-5">
                <div className="flex items-center gap-2 text-[10px] font-[family-name:var(--font-plus-jakarta)] font-bold uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>What You Receive</span>
                </div>
                <p className="font-[family-name:var(--font-playfair)] text-lg text-white leading-snug mb-3">
                  {current.deliverable}
                </p>

                {/* Step Progress Dots */}
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <div className="flex items-center gap-1.5">
                    {PROCESS_STEPS.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        aria-label={`Go to step ${idx + 1}`}
                        className={`h-1.5 transition-all duration-300 cursor-pointer ${
                          idx === activeStep
                            ? "w-7 bg-[#D4AF37]"
                            : "w-2 bg-white/25 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] uppercase tracking-widest text-white/45">
                    {isPaused ? "Paused" : "Auto-Guided"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}