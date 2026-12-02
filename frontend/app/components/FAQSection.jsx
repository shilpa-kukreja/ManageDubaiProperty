"use client";

import Image from "next/image";
import { Playfair_Display, Inter } from "next/font/google";
import { useState, useEffect } from "react";
import Popup from "./Popup"; // Assuming you have this component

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

const FAQS = [
  {
    question: "What is included in your full property management service?",
    answer: "Our full management service covers everything from tenant sourcing and rigorous background checks to rent collection, 24/7 maintenance coordination, Ejari registration, and regular property inspections. We act as your single point of contact, handling all the day-to-day operations so you don't have to.",
  },
  {
    question: "I live overseas. Can I still manage my Dubai property through you?",
    answer: "Absolutely. A large portion of our clients are overseas investors. We provide monthly photo and financial reports, use secure digital payment gateways for rent transfers, and handle all physical aspects of the property. You can manage everything from your phone, no matter your timezone.",
  },
  {
    question: "How do you screen potential tenants?",
    answer: "We employ a strict vetting process which includes verifying employment status, checking previous landlord references, reviewing credit history where applicable, and ensuring all identification and visa documents are valid and authentic before signing any lease.",
  },
  {
    question: "What are your management fees?",
    answer: "Our fees are highly competitive and transparent. We typically charge a percentage of the annual rent, which covers all standard management duties. There are no hidden costs; any maintenance or specialized services are quoted and approved by you beforehand.",
  },
  {
    question: "How do you handle property maintenance and repairs?",
    answer: "We have a network of licensed, trusted contractors. For minor repairs, we handle them immediately to prevent further damage. For major repairs or replacements, we provide you with a detailed quote and photo evidence for your approval before any work begins.",
  },
  {
    question: "What happens if a tenant stops paying rent?",
    answer: "We follow a strict follow-up procedure. If a cheque bounces, we immediately notify you and initiate the legal process through the Rental Dispute Center (RDC) if necessary. We handle all communications and legal paperwork to protect your investment.",
  },
];

export default function PremiumFAQSection() {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <>
      <section id="faq" className={`${playfair.variable} ${inter.variable} relative w-full bg-[#fcfbf9] py-8 md:py-15 overflow-hidden scroll-mt-20`}>
        
        {/* Subtle Background Decoration */}
        <div className="absolute top-0 right-0 w-1/2 h-[600px] bg-[#96683f]/[0.02] blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          
          {/* ================= HEADER ================= */}
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 md:mb-10">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-[1px] w-8 bg-[#96683f]" />
              <span className={`${inter.className} text-[#96683f] text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em]`}>
                Common Questions
              </span>
              <span className="h-[1px] w-8 bg-[#96683f]" />
            </div>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-[3.25rem] font-medium text-[#111827] leading-[1.15] tracking-tight mb-6">
              Everything you need to <span className="italic text-[#96683f]">know</span>
            </h2>
            <p className={`${inter.className} text-[#6b7280] text-[15px] md:text-base leading-relaxed max-w-2xl`}>
              Find answers to the most common questions about our property management services in Dubai. Can't find what you're looking for? Reach out to our team.
            </p>
          </div>

          {/* ================= MAIN CONTENT SPLIT ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            
            {/* LEFT COLUMN: Sticky Editorial Image & CTA */}
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <div className="relative w-full aspect-[4/6] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/faq/image.avif" // Replace with a premium interior image
                  alt="Luxury Property Management"
                  fill
                  className="object-cover"
                />
                {/* Subtle bronze overlay */}
                <div className="absolute inset-0 bg-[#96683f]/10 mix-blend-multiply" />
              </div>

              
            </div>

            {/* RIGHT COLUMN: The FAQ Accordion */}
            <div className="lg:col-span-7">
              <div className="flex flex-col">
                {FAQS.map((faq, index) => {
                  const isOpen = openIndex === index;
                  
                  return (
                    <div
                      key={index}
                      className={`group border-b border-[#e5e7eb] transition-all duration-500 ease-in-out ${
                        isOpen ? "bg-white rounded-xl border-transparent shadow-[0_8px_30px_-12px_rgba(0,0,0,0.08)] my-2" : "bg-transparent"
                      }`}
                    >
                      <button
                        onClick={() => toggleFAQ(index)}
                        className="w-full flex items-start gap-6 p-6 text-left focus:outline-none"
                      >
                        {/* Number Indicator */}
                        <span className={`font-[family-name:var(--font-playfair)] text-2xl font-medium mt-0.5 transition-colors duration-500 ${
                          isOpen ? "text-[#96683f]" : "text-gray-300 group-hover:text-[#96683f]"
                        }`}>
                          0{index + 1}
                        </span>

                        {/* Question */}
                        <span className={`${inter.className} flex-1 text-[16px] md:text-[18px] font-semibold transition-colors duration-300 ${
                          isOpen ? "text-[#111827]" : "text-[#4b5563] group-hover:text-[#111827]"
                        }`}>
                          {faq.question}
                        </span>

                        {/* Plus/Minus Icon */}
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${
                          isOpen 
                            ? "bg-[#96683f] text-white rotate-45" 
                            : "bg-[#f3f4f6] text-[#6b7280] group-hover:bg-[#faf7f3] group-hover:text-[#96683f]"
                        }`}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                          </svg>
                        </div>
                      </button>

                      {/* Answer */}
                      <div
                        className={`overflow-hidden transition-all duration-500 ease-in-out ${
                          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="px-6 pb-6 pl-[4.5rem]">
                          <p className={`${inter.className} text-[#6b7280] text-[15px] leading-[1.8]`}>
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      <Popup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </>
  );
}