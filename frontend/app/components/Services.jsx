"use client";

import Image from "next/image";
import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { useState, useEffect, useRef } from "react";
import {
  Users,
  Wallet,
  Wrench,
  ClipboardCheck,
  FileBarChart2,
  Home,
  CheckSquare,
  CalendarClock,
  ArrowUpRight,
} from "lucide-react";
import Popup from "./Popup";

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

const SERVICES = [
  {
    id: "01",
    tag: "Leasing & Ejari",
    title: "Tenant Placement",
    description:
      "Marketing, viewings, tenant screening, tenancy agreement and Ejari assistance.",
    image: "/services/Tenant Placement.png",
    icon: Users,
  },
  {
    id: "02",
    tag: "Yield & Accounting",
    title: "Rental & Financial Management",
    description:
      "Rent monitoring, collection follow-up, statements, expense tracking and renewals.",
    image: "/services/Rental & Financial Management.png",
    icon: Wallet,
  },
  {
    id: "03",
    tag: "24/7 Engineering",
    title: "Maintenance & Property Care",
    description:
      "Maintenance coordination, emergency response, preventative maintenance and contractor management.",
    image: "/services/Maintenance & Property Care.png",
    icon: Wrench,
  },
  {
    id: "04",
    tag: "Asset Audits",
    title: "Property Inspections",
    description:
      "Periodic inspections, condition reports, photos and recommendations.",
    image: "/services/Property Inspections in dubai.png",
    icon: ClipboardCheck,
  },
  {
    id: "05",
    tag: "Owner Transparency",
    title: "Landlord Reporting",
    description:
      "Monthly or quarterly reports covering income, expenses, maintenance, occupancy and property condition.",
    image: "/services/Landlord Reporting.png",
    icon: FileBarChart2,
  },
  {
    id: "06",
    tag: "Zero-Stress Custody",
    title: "Vacant Property Management",
    description:
      "Property checks, utility coordination, access management, cleaning, maintenance and preparation for leasing.",
    image: "/services/Vacant Property Management in dubai.png",
    icon: Home,
  },
  {
    id: "07",
    tag: "Developer Handover",
    title: "Property Handover & Snagging",
    description:
      "Independent inspection, defect reports, handover coordination and follow-up on rectification.",
    image: "/services/Property Handover & Snagging in dubai.png",
    icon: CheckSquare,
  },
  {
    id: "08",
    tag: "Retention Strategy",
    title: "Leasing & Renewal",
    description:
      "Rental market analysis, rent renewal recommendations, tenancy documentation and renewal coordination.",
    image: "/services/Leasing & Renewal in dubai.png",
    icon: CalendarClock,
  },
];

export default function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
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
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <>

      <section
        id="services"
        ref={sectionRef}
        className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} relative w-full bg-[#F7F5F0] text-[#111111] py-16 md:py-24 overflow-hidden`}
      >
                  <div className=" h-[1px] w-full bg-[#111111]/12 mb-10" />

        
        {/* Subtle Architectural Hairline Grid matching AboutSection */}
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
          {/* ---------- EDITORIAL HEADER ---------- */}
          <div
            className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16 transition-all duration-700 ease-out ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-[1px] w-8 bg-[#D4AF37]" />
                <span className="font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold tracking-[0.24em] uppercase text-[#D4AF37]">
                  Full-Scope Property Management
                </span>
              </div>

              <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-[3rem] font-medium text-[#111111] leading-[1.1] tracking-tight">
                Complete Care.{" "}
                <span className="italic text-[#C59B27]">
                  Total Peace of Mind.
                </span>
              </h2>
            </div>

            <p className="font-[family-name:var(--font-inter)] text-[#4A4A4A] text-sm sm:text-[15px] max-w-md leading-relaxed">
              From tenant management and rent collection to maintenance and
              inspections, we take care of every detail of your Dubai property,
              wherever you are in the world.
            </p>
          </div>

          {/* ---------- 8-CARD ARCHITECTURAL SERVICE GRID ---------- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              const isExpanded = activeCard === service.id;

              return (
                <article
                  key={service.id}
                  onClick={() =>
                    setActiveCard((prev) =>
                      prev === service.id ? null : service.id
                    )
                  }
                  className={`group relative bg-[#111112] border transition-all duration-700 ease-out flex flex-col justify-between min-h-[390px] cursor-pointer overflow-hidden shadow-[0_20px_50px_-20px_rgba(0,0,0,0.28)] ${
                    isExpanded
                      ? "border-[#D4AF37]"
                      : "border-[#111111]/15 hover:border-[#D4AF37]/70"
                  } ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  {/* Background Image with Slow Zoom */}
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className={`object-cover transition-transform duration-1000 ease-out ${
                        isExpanded ? "scale-110" : "group-hover:scale-110"
                      }`}
                    />
                  </div>

                  {/* Base Vignette Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/95 via-[#0A0A0C]/45 to-black/25 z-10 transition-opacity duration-500 ${
                      isExpanded ? "opacity-0" : "group-hover:opacity-0"
                    }`}
                  />

                  {/* Active / Hover Obsidian Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/88 to-[#0A0A0C]/45 z-10 transition-opacity duration-500 ${
                      isExpanded
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                  />

                  {/* Top Animated Gold Hairline */}
                  <div
                    className={`absolute top-0 left-0 w-full h-[2px] bg-[#D4AF37] origin-left transition-transform duration-500 ease-out z-20 ${
                      isExpanded
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />

                  {/* Top Metadata Bar */}
                  <div className="relative z-20 p-6 flex items-center justify-between">
                    <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.2em] text-[#E6C77A] bg-black/55 backdrop-blur-md border border-white/15 px-2.5 py-1">
                      {service.tag}
                    </span>

                    {/* <span
                      className={`font-[family-name:var(--font-playfair)] italic text-xl transition-colors duration-300 ${
                        isExpanded
                          ? "text-[#D4AF37]"
                          : "text-white/45 group-hover:text-[#D4AF37]"
                      }`}
                    >
                      {service.id}
                    </span> */}
                  </div>

                  {/* Bottom Content Container */}
                  <div className="relative z-20 p-6 w-full flex flex-col justify-end">
                    {/* Icon Badge */}
                    <div
                      className={`w-10 h-10 flex items-center justify-center border mb-4 transition-all duration-500 ${
                        isExpanded
                          ? "bg-[#D4AF37] text-black border-[#D4AF37] translate-y-0"
                          : "bg-black/55 backdrop-blur-md text-[#D4AF37] border-white/15 group-hover:bg-[#D4AF37] group-hover:text-black group-hover:border-[#D4AF37]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>

                    {/* Service Title */}
                    <h3 className="font-[family-name:var(--font-playfair)] text-[21px] font-medium text-white leading-snug">
                      {service.title}
                    </h3>

                    {/* Description (Reveals smoothly on hover OR tap on mobile) */}
                    <div
                      className={`grid transition-all duration-500 ease-out ${
                        isExpanded
                          ? "grid-rows-[1fr] opacity-100 mt-3"
                          : "grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mt-3"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="font-[family-name:var(--font-inter)] text-white/75 text-[13px] leading-relaxed pt-3 border-t border-white/15">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* ---------- BOTTOM STEWARDSHIP STRIP ---------- */}
          <div
            className={`mt-10 bg-[#111112] text-white border border-[#D4AF37]/25 px-6 py-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-700 delay-300 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <div>
              <span className="block font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                Tailored Management Packages
              </span>
              <p className="font-[family-name:var(--font-playfair)] text-lg sm:text-xl text-white mt-0.5">
                Need full-service management or a custom scope for your portfolio?
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsPopupOpen(true)}
              className="group shrink-0 inline-flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#E5C356] text-black px-6 py-3.5 font-[family-name:var(--font-plus-jakarta)] text-xs font-bold uppercase tracking-[0.16em] transition-colors duration-300 cursor-pointer"
            >
              <span>Request Custom Scope</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </section>

      <Popup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </>
  );
}