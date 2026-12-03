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
    shortTitle: "Property Onboarding",
    title: "Seamless Property Onboarding",
    timeline: "Day 1 • Initial Consultation",
    deliverable: "Property Profile & Management Agreement",
    description:
      "We begin by understanding your property, ownership details, investment goals, and management expectations. Whether you are based in Dubai or overseas, our team ensures a smooth onboarding experience tailored to your property's unique requirements.",
    image: "/process/11.jpg",
  },
  {
    step: "02",
    shortTitle: "Rental Assessment",
    title: "Detailed Rental Assessment",
    timeline: "Day 2–3 • Property Evaluation",
    deliverable: "Rental Valuation & Property Condition Report",
    description:
      "Our property specialists assess your property's location, condition, amenities, and market demand. We evaluate comparable rental listings and recommend the right rental price to attract quality tenants while maximizing your property's earning potential.",
    image: "/process/12.jpg",
  },
  {
    step: "03",
    shortTitle: "Tenant Sourcing",
    title: "Professional Tenant Sourcing",
    timeline: "Week 1–2 • Marketing & Leasing",
    deliverable: "Verified Tenant Profile & Signed Tenancy Contract",
    description:
      "We market your property across leading UAE real estate platforms, including Bayut, Property Finder, and Dubizzle. From handling enquiries and property viewings to tenant verification, negotiations, and lease documentation, we manage the entire tenant acquisition process.",
    image: "/process/13.jpg",
  },
  {
    step: "04",
    shortTitle: "Contract Administration",
    title: "Complete Contract Administration",
    timeline: "Before Move-In • Legal Documentation",
    deliverable: "Signed Tenancy Agreement & Ejari Registration",
    description:
      "We coordinate tenancy agreements, required documentation, Ejari registration, and move-in formalities. Our team ensures that all contractual obligations, payment terms, and tenancy requirements are properly documented for a smooth and compliant rental experience.",
    image: "/process/14.avif",
  },
  {
    step: "05",
    shortTitle: "Rent Monitoring",
    title: "Transparent Rent Monitoring",
    timeline: "Monthly • Payment Tracking & Reporting",
    deliverable: "Rent Collection Records & Financial Statements",
    description:
      "We monitor rental payment schedules, coordinate cheque deposits and bank transfers, and follow up on outstanding payments. With transparent financial reporting and regular updates, you stay informed about your property's rental income wherever you are.",
    image: "/process/15.jpg",
  },
  {
    step: "06",
    shortTitle: "Maintenance Coordination",
    title: "Proactive Property Maintenance",
    timeline: "Ongoing • 24/7 Support",
    deliverable: "Maintenance Reports & Inspection Records",
    description:
      "We coordinate routine inspections, emergency repairs, preventive maintenance, and trusted service providers to keep your property in excellent condition. From tenant maintenance requests to long-term asset care, our team protects your investment throughout the tenancy.",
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

  // Smooth auto-advance every 4.5s (pauses on hover or focus)
  useEffect(() => {
    if (!isVisible || isPaused) return;

    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [isVisible, isPaused]);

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
      className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} relative w-full bg-[#F7F5F0] text-[#1C1E22] py-14 md:py-20 overflow-hidden border-y border-[#1C1E22]/10`}
    >
      {/* Subtle Champagne Gold Grid & Soft Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[460px] h-[460px] rounded-full bg-[#D4AF37]/[0.12] blur-[130px]"
      /> */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* ---------- EDITORIAL HEADER ---------- */}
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

            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-[3rem] font-medium text-[#1C1E22] leading-[1.1] tracking-tight">
              How We Manage Your{" "}
              <span className="italic text-[#D4AF37]">Dubai Asset.</span>
            </h2>
          </div>

          <p className="font-[family-name:var(--font-inter)] text-[#4A4E54] text-sm sm:text-[15px] max-w-md leading-relaxed">
            A transparent, end-to-end stewardship framework built for effortless
            ownership—whether you reside in Dubai or anywhere in the world.
          </p>
        </div>

        {/* ---------- INTERACTIVE 6-STAGE STEP RAIL ---------- */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6 transition-all duration-700 delay-100 ${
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
                    ? "bg-white border-[#D4AF37] shadow-[0_10px_25px_-12px_rgba(212,175,55,0.35)]"
                    : "bg-white/65 border-[#1C1E22]/12 hover:bg-white hover:border-[#D4AF37]/60"
                }`}
              >
                <span
                  className={`absolute top-0 left-0 h-[2px] bg-[#D4AF37] transition-all duration-500 ${
                    isActive ? "w-full" : "w-0 group-hover:w-1/3"
                  }`}
                />

                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`font-[family-name:var(--font-playfair)] text-sm italic ${
                      isActive ? "text-[#D4AF37] font-semibold" : "text-[#1C1E22]/45"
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
                    isActive
                      ? "text-[#1C1E22]"
                      : "text-[#1C1E22]/70 group-hover:text-[#1C1E22]"
                  }`}
                >
                  {item.shortTitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* ---------- MAIN STAGE (LIGHT EDITORIAL CARD WITH PHOTO & DELIVERABLE PANEL) ---------- */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className={`grid grid-cols-1 lg:grid-cols-12 border border-[#1C1E22]/12 bg-white shadow-[0_24px_65px_-22px_rgba(28,30,34,0.16)] overflow-hidden transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Left Photo Showcase (6 Cols) */}
          <div className="lg:col-span-6 relative min-h-[290px] sm:min-h-[360px] lg:min-h-[430px] bg-[#EFECE6] overflow-hidden">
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
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority={index === 0}
                  />
                </div>
              );
            })}

            {/* Timeline Badge */}
            <div className="relative z-20 p-5 flex items-center justify-between">
              <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-md border border-[#D4AF37]/50 px-3.5 py-1.5 shadow-sm">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="font-[family-name:var(--font-plus-jakarta)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1C1E22]">
                  {current.timeline}
                </span>
              </div>
            </div>
          </div>

          {/* Right Step Story & Deliverable Card (6 Cols) */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
            <div>
              {/* Top Stage Meta + Prev/Next */}
              <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#1C1E22]/10">
                <div className="flex items-center gap-3">
                  <span className="font-[family-name:var(--font-playfair)] italic text-2xl text-[#D4AF37] font-medium">
                    Stage {current.step}
                  </span>
                  <span className="h-[1px] w-8 bg-[#D4AF37]/70" />
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B7078]">
                    of 06
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous step"
                    className="w-9 h-9 flex items-center justify-center bg-[#F7F5F0] hover:bg-[#D4AF37] text-[#1C1E22] hover:text-black border border-[#1C1E22]/15 hover:border-[#D4AF37] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next step"
                    className="w-9 h-9 flex items-center justify-center bg-[#F7F5F0] hover:bg-[#D4AF37] text-[#1C1E22] hover:text-black border border-[#1C1E22]/15 hover:border-[#D4AF37] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Step Title & Description */}
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl lg:text-[2.25rem] font-medium text-[#1C1E22] leading-tight mb-3">
                {current.title}
              </h3>

              <p className="font-[family-name:var(--font-inter)] text-[#4A4E54] text-sm sm:text-[15px] leading-relaxed mb-6">
                {current.description}
              </p>
            </div>

            {/* Deliverable Box on Warm Stone */}
            <div className="bg-[#F7F5F0] border border-[#D4AF37]/40 p-5">
              <div className="flex items-center gap-2 text-[10px] font-[family-name:var(--font-plus-jakarta)] font-bold uppercase tracking-[0.2em] text-[#D4AF37] mb-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>What You Receive</span>
              </div>
              <p className="font-[family-name:var(--font-playfair)] text-lg text-[#1C1E22] font-medium leading-snug mb-4">
                {current.deliverable}
              </p>

              {/* Step Progress Bars & Status */}
              <div className="flex items-center justify-between pt-3 border-t border-[#1C1E22]/10">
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
                          : "w-2 bg-[#1C1E22]/20 hover:bg-[#D4AF37]/60"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] uppercase tracking-widest text-[#6B7078]">
                  {isPaused ? "Paused" : "Auto-Guided"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}