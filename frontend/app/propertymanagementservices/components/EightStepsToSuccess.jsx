
"use client";

import { Playfair_Display, Inter } from "next/font/google";
import { useState } from "react";
import Popup from "./Popup";

// Initialize Fonts
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const STEPS = [
  {
    number: "1",
    description:
      "Our Dubai-based team understands the local property market, rental landscape and regulations, providing knowledgeable support for your investment.",
  },
  {
    number: "2",
    description:
      "From tenant sourcing and lease coordination to renewals and tenant communication, we manage the rental process with care and professionalism.",
  },
  {
    number: "3",
    description:
      "We coordinate rental payments, monitor collections and provide clear financial updates so you can stay informed about your property's income.",
  },
  {
    number: "4",
    description:
      "From routine maintenance to urgent repairs, we coordinate trusted service providers to keep your property in excellent condition.",
  },
  {
    number: "5",
    description:
      "Regular property inspections help monitor its condition, identify potential issues and ensure your investment receives ongoing attention.",
  },
  {
    number: "6",
    description:
      "Whether you live in London, New York, Mumbai or elsewhere, receive clear updates and dedicated local support while we manage your Dubai property.",
  },
];

export default function DeveloperSnagging() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <>
      <section
        className={`${playfair.variable} ${inter.variable} py-8 md:py-12 bg-white relative overflow-hidden`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

          {/* ================= CENTERED HEADER ================= */}
          <div className="flex flex-col max-w-4xl mb-16">

            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-[1px] bg-[#96683f]" />
              <span
                className={`${inter.className} text-[#96683f] text-[12px] font-bold uppercase tracking-[0.2em]`}
              >
                Why Choose Us
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-5xl font-medium text-[#111827] leading-[1.15] tracking-tight mb-6">
              Property Management{" "}
              <span className="italic text-[#96683f]">
                You Can Rely On
              </span>
            </h2>

            {/* Subtext */}
            <p
              className={`${inter.className} text-[#4b5563] text-[15px] md:text-lg leading-relaxed max-w-2xl mb-8`}
            >
              Managing a Dubai property should feel simple, even when you are
              miles away. With local expertise, comprehensive property care
              and transparent communication, we look after your investment
              while you enjoy complete peace of mind.
            </p>

            {/* Button */}
            <div>
              <button
                onClick={() => setIsPopupOpen(true)}
                className={`inline-flex items-center justify-center h-[48px] px-8 rounded-sm bg-[#96683f] hover:bg-[#855b36] transition-colors ${inter.className} text-[13px] font-semibold text-white uppercase tracking-wider shadow-md hover:shadow-lg hover:-translate-y-0.5 duration-300`}
              >
                Speak With Our Team
              </button>
            </div>
          </div>

          {/* ================= 3-COLUMN CARD GRID ================= */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STEPS.map((step, index) => (
              <div
                key={index}
                className="group bg-white border border-[#e5e7eb] rounded-2xl p-4 transition-all duration-300 hover:shadow-[0_8px_30px_-12px_rgba(150,104,63,0.15)] hover:-translate-y-1 hover:border-[#96683f]/30"
              >
                {/* Number Badge */}
                <div className="w-10 h-10 rounded-md bg-[#96683f] flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <span
                    className={`${inter.className} text-white text-[15px] font-bold`}
                  >
                    {step.number}
                  </span>
                </div>

                {/* Description */}
                <p
                  className={`${inter.className} text-[#6b7280] text-[15px] leading-[1.7]`}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <Popup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </>
  );
}
