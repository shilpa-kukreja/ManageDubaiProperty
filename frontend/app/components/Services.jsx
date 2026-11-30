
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

const SERVICES = [
  {
    id: "01",
    title: "Tenant Management",
    description:
      "Complete tenant management, from finding reliable tenants and handling lease agreements to managing tenant communication and renewals.",
    image: "/services/11.jpg",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2m16 0v-2a4 4 0 00-3-3.87M14 3.13a4 4 0 010 7.75M10 7a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
    ),
  },
  {
    id: "02",
    title: "Rent Collection",
    description:
      "Reliable rent collection and payment tracking with transparent financial reporting, keeping you informed about your property's income.",
    image: "/services/2.avif",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M12 8c-2.21 0-4 1.12-4 2.5s1.79 2.5 4 2.5 4 1.12 4 2.5-1.79 2.5-4 2.5m0-10V5m0 3v8m0 0v3m9-7a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    id: "03",
    title: "Property Maintenance",
    description:
      "Keep your property in excellent condition with professional maintenance coordination, timely repairs and ongoing property care.",
    image: "/services/3.avif",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M14.7 6.3a1 1 0 00-1.4 0l-7 7a1 1 0 000 1.4l3 3a1 1 0 001.4 0l7-7a1 1 0 000-1.4l-3-3zM16 5l3 3m-13 9l-2 2m12-14l2-2"
        />
      </svg>
    ),
  },
  {
    id: "04",
    title: "Property Inspections",
    description:
      "Regular property inspections to monitor condition, identify potential issues and ensure your Dubai investment remains well maintained.",
    image: "/services/4.avif",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M9 12l2 2 4-4m5-2v6a9 9 0 11-18 0V8a9 9 0 0118 0z"
        />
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
      className={`${playfair.variable} ${inter.variable} relative w-full bg-[#fcf9f6] py-8 md:py-12 overflow-hidden`}
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-[500px] bg-gradient-to-bl from-[#96683f]/5 to-transparent pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-1/3 h-[400px] bg-gradient-to-tr from-[#96683f]/5 to-transparent pointer-events-none" />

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
              <span className="italic text-[#96683f]">
                Total Peace of Mind.
              </span>
            </h2>
          </div>

          <p className="font-[family-name:var(--font-inter)] text-gray-500 text-sm md:text-base max-w-sm leading-relaxed">
            From tenant management and rent collection to maintenance and
            inspections, we take care of every detail of your Dubai property,
            wherever you are in the world.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              className={`group relative border border-black/10 transition-all duration-700 ease-out flex flex-col justify-end min-h-[400px] cursor-pointer overflow-hidden rounded-sm ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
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

              {/* Normal State Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 transition-opacity duration-500 group-hover:opacity-0" />

              {/* Hover State Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/30 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Gold Top Border */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-[#96683f] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out z-20" />

              {/* Content Container */}
              <div className="relative z-20 p-6 md:p-8 w-full">

                {/* Number */}
                <span className="absolute top-6 right-6 font-[family-name:var(--font-playfair)] text-4xl font-medium text-white/30 group-hover:text-[#96683f] transition-colors duration-500">
                  {service.id}
                </span>

                {/* Icon */}
                <div className="text-[#96683f] opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 mb-4">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-white mb-2">
                  {service.title}
                </h3>

                {/* Description & Link */}
                <div className="overflow-hidden">
                  <div className="max-h-0 opacity-0 group-hover:max-h-48 group-hover:opacity-100 transition-all duration-500 ease-in-out">
                    <p className="font-[family-name:var(--font-inter)] text-gray-300 text-[14px] leading-relaxed mb-6 pt-2">
                      {service.description}
                    </p>

                    {/* <div className="flex items-center gap-2">
                      <span className="font-[family-name:var(--font-inter)] text-xs font-semibold uppercase tracking-wider text-[#96683f]">
                        Discover More
                      </span>

                      <svg
                        className="w-4 h-4 text-[#96683f]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </div> */}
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
