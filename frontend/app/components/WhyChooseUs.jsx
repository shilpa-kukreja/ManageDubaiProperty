
"use client";

import Image from "next/image";
import { Playfair_Display, Inter } from "next/font/google";
import { useState } from "react";
import Popup from "./Popup";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

export default function OverviewSection() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const features = [
    {
      title: "Local Dubai Expertise",
      description:
        "Our local knowledge and on-ground presence ensure your property receives professional attention and reliable management.",
      iconSrc: "/whychooseus/1.png",
            // iconSrc: "/process/11.jpg",

    },
    {
      title: "Complete Property Care",
      description:
        "From tenant management and rent collection to maintenance, we take care of your property with attention to every detail.",
      iconSrc: "/whychooseus/2.png",
    },
    {
      title: "Transparent Communication",
      description:
        "Stay informed with regular updates, clear reporting and dedicated communication about your property's performance.",
      iconSrc: "/whychooseus/3.png",
    },
    {
      title: "Management From Anywhere",
      description:
        "Whether you live in the UK, USA, India or elsewhere, we make managing your Dubai property simple and hassle-free.",
      iconSrc: "/whychooseus/4.png",
    },
  ];

  return (
    <section
      className={`${playfair.variable} ${inter.variable} py-12 bg-[#ffffff]`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">

          {/* Left Column: Text Content */}
          <div className="flex-1 lg:max-w-lg flex flex-col justify-center">
            <div className="inline-flex mb-8">
              <span
                className={`${inter.className} bg-[#fcf9f6] text-[#96683f] px-4 py-1.5 rounded text-[13px] font-medium tracking-wide`}
              >
                Why Choose Us
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-[2.75rem] font-medium text-[#111827] leading-[1.15] mb-6 tracking-tight">
              Your Dubai Property Deserves Expert Care
            </h2>

            <p
              className={`${inter.className} text-[#6b7280] text-[15px] leading-relaxed mb-10`}
            >
              Managing a property from abroad should never be complicated.
              With local expertise, dedicated support and transparent
              communication, we take care of every aspect of your Dubai
              property, giving you confidence and peace of mind wherever
              you are in the world.
            </p>

            {/* Button */}
            <div>
              <button
                onClick={() => setIsPopupOpen(true)}
                className="group relative flex h-[48px] w-[280px] [perspective:1000px]"
              >
                <div className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateX(180deg)]">

                  {/* Front Face */}
                  <div
                    className={`absolute inset-0 flex items-center justify-center rounded-sm bg-[#b07e50] [backface-visibility:hidden] ${inter.className} text-[12px] font-bold uppercase tracking-widest text-[#ffffff]`}
                  >
                    Book a Property Consultation
                  </div>

                  {/* Back Face */}
                  <div
                    className={`absolute inset-0 flex items-center justify-center rounded-sm bg-[#96683f] [backface-visibility:hidden] [transform:rotateX(180deg)] ${inter.className} text-[12px] font-bold uppercase tracking-widest text-[#ffffff]`}
                  >
                    Book a Consultation
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Right Column: Feature Grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col">
                <div className="mb-6 h-16 flex items-end rounded-full">
                  <Image
                    src={feature.iconSrc}
                    alt={feature.title}
                    width={60}
                    height={60}
                    className="object-contain"
                  />
                </div>

                {/* Feature Card Titles */}
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#111827] mb-3">
                  {feature.title}
                </h3>

                <p
                  className={`${inter.className} text-[#6b7280] text-[15px] leading-relaxed`}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Render the Popup Component */}
      <Popup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </section>
  );
}
