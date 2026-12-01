"use client";

import { useEffect, useState } from "react";
import { Playfair_Display, Inter } from "next/font/google";
import Popup from "./Popup";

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
    };
  }, [sectionElement]);

  return (
    <>
      <section
        ref={sectionRef}
        className={`${playfair.variable} ${inter.variable} relative w-full overflow-hidden py-24 md:py-32 flex items-center justify-center`}
      >
        {/* ================= BACKGROUND (Parallax) ================= */}
        <div className="absolute inset-0 w-full h-full">
          <div
            className="w-full h-full bg-fixed bg-center bg-cover"
            style={{ backgroundImage: "url('/image/image banner.png')" }}
          >
            {/* Slightly darkened overlay to make centered text pop */}
            <div className="absolute inset-0 bg-[#0a0a0a]/60" />
          </div>
        </div>

        {/* ================= CENTERED CONTENT ================= */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 w-full">
          <div
            className={`flex flex-col items-center text-center transition-all duration-1000 ease-out transform ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            {/* Eyebrow */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="w-8 h-[1px] bg-[#96683f]" />
              <span className={`${inter.className} text-[#96683f] text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em]`}>
                Professional Property Management
              </span>
              <span className="w-8 h-[1px] bg-[#96683f]" />
            </div>

            {/* Heading */}
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl font-medium text-white leading-[1.15] tracking-tight mb-10">
              Your Dubai Property, <br className="hidden md:block" />
              <span className="italic text-white">In Trusted Local Hands</span>
            </h2>

            {/* Paragraph */}
            {/* <p className={`${inter.className} text-white/80 text-[15px] md:text-[17px] leading-[1.8] max-w-3xl mx-auto mb-10`}>
              Whether you own a residential or commercial property, our
              dedicated Dubai team takes care of every detail. From tenant
              management and rent collection to property maintenance and
              regular inspections, we provide reliable local support and
              transparent communication, keeping you connected to your
              investment wherever you are in the world.
            </p> */}

            {/* Centered Button */}
            <button
              onClick={() => setIsPopupOpen(true)}
              className={`${inter.className} group relative inline-flex items-center justify-center gap-2 bg-[#96683f] hover:bg-[#855b36] text-white py-4 px-10 rounded-sm text-[13px] font-bold uppercase tracking-widest transition-all duration-300 hover:-translate-y-1 shadow-lg`}
            >
              Get a Consultation
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Render Popup */}
      <Popup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </>
  );
}