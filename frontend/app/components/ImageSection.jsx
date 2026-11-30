
"use client";

import { useEffect, useState } from "react";
import { Playfair_Display, Inter } from "next/font/google";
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

export default function SnaggingParallaxSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [sectionElement, setSectionElement] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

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
      { threshold: 0.2 }
    );

    observer.observe(sectionElement);

    return () => {
      observer.unobserve(sectionElement);
      observer.disconnect();
    };
  }, [sectionElement]);

  const locations = ["London", "New York", "Mumbai", "Europe"];

  const services = [
    "Tenant & rental management",
    "Rent collection & financial updates",
    "Property maintenance & inspections",
    "Dedicated local support",
  ];

  return (
    <>
      <section
        ref={sectionRef}
        className={`${playfair.variable} ${inter.variable} relative w-full overflow-hidden py-20 md:py-28 flex items-center justify-center`}
      >
        {/* BACKGROUND */}
        <div className="absolute inset-0 w-full h-full">
          <div
            className="w-full h-full bg-fixed bg-center bg-cover"
            style={{
              backgroundImage: "url('/image/image banner.png')",
            }}
          >
            <div className="absolute inset-0 bg-[#0a0a0a]/65" />
          </div>
        </div>

        {/* CONTENT */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div
            className={`grid grid-cols-1 lg:grid-cols-2 items-center gap-14 lg:gap-20 transition-all duration-1000 ease-out transform ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            {/* LEFT SIDE */}
            <div className="max-w-2xl">
              {/* Eyebrow */}
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[1px] bg-[#b07e50]" />
                <span
                  className={`${inter.className} text-white text-[11px] md:text-[12px] font-semibold uppercase tracking-[0.22em]`}
                >
                  Property Management Without Borders
                </span>
              </div>

              {/* Heading */}
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-medium text-white leading-[1.15] tracking-tight mb-7">
                Your Property in Dubai.
                <br />
                <span className="italic text-[#d4ad89]">
                  Our Responsibility.
                </span>
              </h2>

              {/* Description */}
              <p
                className={`${inter.className} text-white/75 text-[14px] md:text-[15px] leading-[1.9] max-w-xl mb-8`}
              >
                Whether you call London, New York, Mumbai or anywhere else
                home, your Dubai property is always in capable hands. Our
                local team takes care of the day-to-day management, tenants,
                rent collection and property maintenance while you stay
                informed from wherever you are.
              </p>

              {/* Location Tags */}
              <div className="mb-9">
                <p
                  className={`${inter.className} text-white/50 text-[10px] uppercase tracking-[0.2em] font-semibold mb-4`}
                >
                  Wherever you are in the world
                </p>

                <div className="flex flex-wrap gap-2">
                  {locations.map((location) => (
                    <span
                      key={location}
                      className={`${inter.className} border border-white/20 bg-white/[0.06] text-white/85 px-4 py-2 text-[11px] tracking-wide rounded-full`}
                    >
                      {location}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={() => setIsPopupOpen(true)}
                className={`${inter.className} group inline-flex items-center justify-center gap-3 bg-[#96683f] hover:bg-[#855b36] text-white py-4 px-7 rounded-sm text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-300`}
              >
                Manage Your Property
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
            </div>

            {/* RIGHT SIDE: REMOTE MANAGEMENT CARD */}
            <div className="w-full max-w-lg mx-auto lg:ml-auto">
              <div className="relative border border-white/15 bg-[#101010]/75 backdrop-blur-xl rounded-xl p-6 sm:p-8 md:p-9 shadow-2xl">
                {/* Card Header */}
                <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/10">
                  <div>
                    <p
                      className={`${inter.className} text-white/45 text-[10px] uppercase tracking-[0.2em] mb-2`}
                    >
                      Your Property
                    </p>
                    <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-white">
                      Dubai, UAE
                    </h3>
                  </div>

                  <div className="w-12 h-12 rounded-full border border-[#b07e50]/40 bg-[#96683f]/15 flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-[#d4ad89]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01M15 12v.01M15 15v.01M15 18v.01"
                      />
                    </svg>
                  </div>
                </div>

                {/* Location Connection */}
                <div className="py-7">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p
                        className={`${inter.className} text-white/40 text-[9px] uppercase tracking-[0.18em] mb-2`}
                      >
                        Property Owner
                      </p>
                      <p
                        className={`${inter.className} text-white text-sm font-medium`}
                      >
                        Anywhere Worldwide
                      </p>
                    </div>

                    <div className="flex-1 flex items-center justify-center px-2">
                      <div className="w-full border-t border-dashed border-[#b07e50]/70 relative">
                        <span className="absolute left-1/2 -translate-x-1/2 -top-[10px] bg-[#171717] px-2 text-[#d4ad89] text-[10px]">
                          ↔
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <p
                        className={`${inter.className} text-white/40 text-[9px] uppercase tracking-[0.18em] mb-2`}
                      >
                        Local Team
                      </p>
                      <p
                        className={`${inter.className} text-white text-sm font-medium`}
                      >
                        Dubai, UAE
                      </p>
                    </div>
                  </div>
                </div>

                {/* Management Status */}
                <div className="bg-white/[0.06] border border-white/10 rounded-lg p-5 mb-6">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                    </span>

                    <span
                      className={`${inter.className} text-white/90 text-[10px] uppercase tracking-[0.15em] font-semibold`}
                    >
                      Your Property, Professionally Managed
                    </span>
                  </div>

                  <div className="space-y-4">
                    {services.map((service, index) => (
                      <div
                        key={service}
                        className="flex items-center gap-3"
                      >
                        <div className="w-5 h-5 rounded-full bg-[#96683f]/20 flex items-center justify-center shrink-0">
                          <svg
                            className="w-3 h-3 text-[#d4ad89]"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M5 12l4 4L19 6"
                            />
                          </svg>
                        </div>

                        <p
                          className={`${inter.className} text-white/75 text-[12px] md:text-[13px]`}
                        >
                          {service}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Message */}
                <div className="flex items-center justify-between gap-4">
                  <p
                    className={`${inter.className} text-white/45 text-[10px] leading-relaxed`}
                  >
                    Local expertise.
                    <br />
                    Wherever you are.
                  </p>

                  <span
                    className={`${inter.className} text-[#d4ad89] text-[10px] uppercase tracking-[0.16em] font-semibold`}
                  >
                    Dubai Property Care
                  </span>
                </div>
              </div>

              {/* Decorative Accent */}
              <div className="flex justify-end mt-4">
                <span
                  className={`${inter.className} text-white/35 text-[9px] uppercase tracking-[0.25em]`}
                >
                  Your investment. Our local attention.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POPUP */}
      <Popup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </>
  );
}
