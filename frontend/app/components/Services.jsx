"use client";

import Image from "next/image";
import { Playfair_Display, Inter } from "next/font/google";
import { useState, useEffect } from "react";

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

// 👈 1. Updated Services Data with exact client content
const SERVICES = [
  {
    id: "01",
    title: "Tenant Placement",
    description: "Marketing, viewings, tenant screening, tenancy agreement and Ejari assistance.",
    image: "/services/Tenant Placement.png", // Replace with your images
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2m16 0v-2a4 4 0 00-3-3.87M14 3.13a4 4 0 010 7.75M10 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    id: "02",
    title: "Rental & Financial Management",
    description: "Rent monitoring, collection follow-up, statements, expense tracking and renewals.",
    image: "/services/Rental & Financial Management.png",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-2.21 0-4 1.12-4 2.5s1.79 2.5 4 2.5 4 1.12 4 2.5-1.79 2.5-4 2.5m0-10V5m0 3v8m0 0v3m9-7a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: "03",
    title: "Maintenance & Property Care",
    description: "Maintenance coordination, emergency response, preventative maintenance and contractor management.",
    image: "/services/Maintenance & Property Care.png",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.7 6.3a1 1 0 00-1.4 0l-7 7a1 1 0 000 1.4l3 3a1 1 0 001.4 0l7-7a1 1 0 000-1.4l-3-3zM16 5l3 3m-13 9l-2 2m12-14l2-2" />
      </svg>
    ),
  },
  {
    id: "04",
    title: "Property Inspections",
    description: "Periodic inspections, condition reports, photos and recommendations.",
    image: "/services/Property Inspections in dubai.png",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5-2v6a9 9 0 11-18 0V8a9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: "05",
    title: "Landlord Reporting",
    description: "Monthly or quarterly reports covering income, expenses, maintenance, occupancy and property condition.",
    image: "/services/Landlord Reporting.png",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    id: "06",
    title: "Vacant Property Management",
    description: "Property checks, utility coordination, access management, cleaning, maintenance and preparation for leasing.",
    image: "/services/Vacant Property Management in dubai.png",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    id: "07",
    title: "Property Handover & Snagging",
    description: "Independent inspection, defect reports, handover coordination and follow-up on rectification.",
    image: "/services/Property Handover & Snagging in dubai.png",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    id: "08",
    title: "Leasing & Renewal",
    description: "Rental market analysis, rent renewal recommendations, tenancy documentation and renewal coordination.",
    image: "/services/Leasing & Renewal in dubai.png",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [sectionElement, setSectionElement] = useState(null);

  const sectionRef = (node) => {
    if (node) setSectionElement(node);
  };

  useEffect(() => {
    if (!sectionElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(sectionElement);

    return () => observer.unobserve(sectionElement);
  }, [sectionElement]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className={`${playfair.variable} ${inter.variable} relative w-full bg-[#fcf9f6] py-20 md:py-28 overflow-hidden`}
    >
      {/* Decorative Background Elements */}
      {/* <div className="absolute top-0 right-0 w-1/2 h-[500px] bg-gradient-to-bl from-[#96683f]/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-[400px] bg-gradient-to-tr from-[#96683f]/5 to-transparent pointer-events-none" /> */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#96683f]" />
              <span className="font-[family-name:var(--font-inter)] text-xs font-semibold tracking-[0.2em] uppercase text-[#96683f]">
                Our Property Management Services
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl font-medium text-black leading-[1.1] tracking-tight">
              Complete Care. <br />
              <span className="italic text-[#96683f]">Total Peace of Mind.</span>
            </h2>
          </div>

          <p className="font-[family-name:var(--font-inter)] text-gray-500 text-sm md:text-base max-w-sm leading-relaxed">
            From tenant management and rent collection to maintenance and inspections, we take care of every detail of your Dubai property, wherever you are in the world.
          </p>
        </div>

        {/* Services Grid - 👈 Changed to 4 columns for 8 items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              className={`group relative border border-black/10 transition-all duration-700 ease-out flex flex-col justify-end min-h-[400px] cursor-pointer overflow-hidden rounded-sm ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />
              </div>

              {/* Normal State Overlay (Subtle, keeps image clear) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 transition-opacity duration-500 group-hover:opacity-0" />

              {/* Hover State Overlay (Strong, makes text pop) */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-black/30 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Gold Top Border (Animated on hover) */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-[#96683f] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out z-20" />

              {/* Content Container */}
              <div className="relative z-20 p-6 md:p-8 w-full flex flex-col h-full justify-end">
                
                {/* Number (Top Right) */}
                {/* <span className="absolute top-6 right-6 font-[family-name:var(--font-playfair)] text-4xl font-medium text-white/30 group-hover:text-[#96683f] transition-colors duration-500">
                  {service.id}
                </span> */}

                {/* Icon (Only visible on hover) */}
                <div className="text-[#96683f] opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 mb-4">
                  {service.icon}
                </div>

                {/* Title (Always visible) */}
                <h3 className="font-[family-name:var(--font-playfair)] text-[22px] font-semibold text-white mb-2 leading-tight">
                  {service.title}
                </h3>

                {/* Description (Hidden by default, slides up on hover) */}
                <div className="overflow-hidden">
                  <div className="max-h-0 opacity-0 group-hover:max-h-48 group-hover:opacity-100 transition-all duration-500 ease-in-out">
                    <p className="font-[family-name:var(--font-inter)] text-gray-300 text-[13px] leading-relaxed pt-2 border-t border-white/20 mt-2">
                      {service.description}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}