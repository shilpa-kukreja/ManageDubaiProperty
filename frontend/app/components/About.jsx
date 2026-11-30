
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Plus_Jakarta_Sans, Inter, Playfair_Display } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [sectionElement, setSectionElement] = useState(null);

  const sectionRef = (node) => {
    if (node) setSectionElement(node);
  };

  useEffect(() => {
    if (!sectionElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    observer.observe(sectionElement);

    return () => {
      observer.unobserve(sectionElement);
      observer.disconnect();
    };
  }, [sectionElement]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`${plusJakarta.variable} ${inter.variable} ${playfair.variable} relative w-full py-20 md:py-20 overflow-hidden`}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ---------- LEFT: CONTENT ---------- */}
          <div
            className={`transition-all duration-1000 ease-out transform ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            {/* Eyebrow label */}
            <div className="flex items-center gap-3 mb-6">
                            <span className="h-[1px] w-8 bg-[#96683f]" />

              <span className="font-[family-name:var(--font-plus-jakarta)] text-[11px] md:text-sm font-bold tracking-[0.2em] uppercase text-[#96683f]">
                Introduction
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-[3.5rem] font-medium text-black leading-[1.1] tracking-tight mb-8">
              YOUR PROPERTY.
              <span className="text-[#96683f]"> OUR CARE.</span>
              <br />
            </h2>

            {/* Paragraphs */}
            <div className="font-[family-name:var(--font-inter)] text-gray-500 text-sm md:text-base leading-relaxed space-y-4 mb-10">
              <p>
                Owning a property in Dubai is a valuable investment, but
                managing it from a distance can bring challenges. From
                finding reliable tenants and collecting rent to coordinating
                maintenance and keeping your property in excellent condition,
                every detail requires attention.
              </p>

              <p>
                That is where having a trusted local property management
                partner makes all the difference. With a dedicated team on
                the ground in Dubai, you can be confident that your property
                is receiving the professional care and attention it deserves.
              </p>

              {/* <p>
                Whether you live in London, New York, Mumbai or anywhere else
                in the world, we handle the day-to-day responsibilities of
                your Dubai property with transparent communication, reliable
                support and a commitment to protecting your investment.
              </p> */}
            </div>
          </div>

          {/* ---------- RIGHT: LANDSCAPE IMAGE COMPOSITION ---------- */}
          <div
            className={`relative transition-all duration-1000 ease-out delay-200 transform ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            {/* Image Container */}
            <div className="relative w-full aspect-video md:aspect-[16/10] overflow-hidden">
              <Image
                src="/about/about.png"
                alt="Dubai skyline representing professional property management"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
            </div>

            {/* Premium Gold Frame Border */}
            <div className="absolute -inset-2 md:-inset-3 border border-[#d4af37]/50 pointer-events-none" />

            {/* Gold Accent Details */}
            <div className="absolute -top-4 -right-4 w-12 h-12 border-t-2 border-r-2 border-[#d4af37]" />
            <div className="absolute -bottom-4 -left-4 w-12 h-12 border-b-2 border-l-2 border-[#d4af37]" />
          </div>

        </div>
      </div>
    </section>
  );
}
