"use client";

import Image from "next/image";
import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { useState } from "react";
import {
  ShieldCheck,
  ArrowUpRight,
  Search,
  Sparkles,
  CheckCircle2,
  X,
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

const FAQS = [
  {
    id: "01",
    category: "Full Service",
    tag: "End-to-End Stewardship",
    question: "What is included in your full property management service?",
    answer:
      "Our full management service covers tenant sourcing, strict KYC background checks, Ejari registration, rent collection, 24/7 maintenance coordination, and scheduled photo inspections. We act as your single local point of contact in Dubai.",
    keyTakeaway: "Single-window execution from listing to renewal",
  },
  {
    id: "02",
    category: "Remote Owners",
    tag: "Global Landlord Desk",
    question: "I live overseas. Can I manage my Dubai property through you?",
    answer:
      "Absolutely. Most of our landlords reside in the UK, USA, India, and Europe. You receive time-stamped monthly photo and financial reports, direct bank rent transfers, and full on-ground representation without flying to Dubai.",
    keyTakeaway: "100% remote oversight with monthly photo & ledger proof",
  },
  {
    id: "03",
    category: "Leasing & Legal",
    tag: "Strict KYC Protocol",
    question: "How do you screen potential tenants?",
    answer:
      "Every applicant undergoes thorough verification—including Emirates ID and visa validation, employment and income verification, and prior landlord references—before any tenancy contract or Ejari is issued.",
    keyTakeaway: "Verified income, visa & reference checks before signing",
  },
  {
    id: "04",
    category: "Fees & Repairs",
    tag: "Zero Hidden Markups",
    question: "What are your management fees?",
    answer:
      "We charge a transparent, competitive percentage of the annual rent with zero hidden fees. Any specialized maintenance or third-party work is quoted upfront with photo proof for your approval first.",
    keyTakeaway: "Clear percentage-based fee with owner-approved quotes",
  },
  {
    id: "05",
    category: "Fees & Repairs",
    tag: "24/7 Engineering SLA",
    question: "How do you handle property maintenance and repairs?",
    answer:
      "Our vetted, RERA-compliant contractor network operates 24/7. Urgent issues are stabilized immediately to prevent property damage, while routine repairs include itemized estimates and before/after photo documentation.",
    keyTakeaway: "24/7 emergency dispatch + before/after photo verification",
  },
  {
    id: "06",
    category: "Leasing & Legal",
    tag: "RDC Legal Protection",
    question: "What happens if a tenant delays or defaults on rent?",
    answer:
      "We enforce strict payment schedules and proactive reminders. If a cheque bounces or payment is delayed, we notify you immediately and manage formal legal notices and Rental Dispute Center (RDC) filings on your behalf.",
    keyTakeaway: "Immediate notice & full Dubai RDC representation",
  },
];

const CATEGORIES = ["All", "Remote Owners", "Leasing & Legal", "Fees & Repairs"];

export default function PremiumFAQSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const filteredFaqs = FAQS.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.tag.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const safeIndex =
    activeIndex >= 0 && activeIndex < filteredFaqs.length ? activeIndex : 0;
  const activeFaq = filteredFaqs[safeIndex] || FAQS[0];

  return (
    <>
      <section
        id="faq"
        className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} relative w-full bg-[#F7F5F0] py-12 md:py-16 overflow-hidden scroll-mt-20`}
      >
        {/* Subtle Architectural Hairline Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #96683f 1px, transparent 1px), linear-gradient(to bottom, #96683f 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          {/* ================= COMPACT EDITORIAL HEADER ================= */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-[#111111]/10">
            <div>
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="h-[1px] w-8 bg-[#96683f]" />
                <span className="font-[family-name:var(--font-plus-jakarta)] text-[#96683f] text-[11px] font-bold uppercase tracking-[0.24em]">
                  Landlord Advisory Dossier
                </span>
              </div>

              <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-[3rem] font-medium text-[#111111] leading-[1.1] tracking-tight">
                Answers Before You{" "}
                <span className="italic text-[#96683f]">Hand Over the Keys.</span>
              </h2>
            </div>

            {/* Instant Search Input */}
            <div className="relative w-full lg:w-[320px]">
              <Search className="w-4 h-4 text-[#96683f] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search Ejari, fees, overseas..."
                className="w-full bg-white border border-[#111111]/15 focus:border-[#96683f] pl-10 pr-9 py-2.5 text-xs sm:text-sm font-[family-name:var(--font-inter)] text-[#111111] placeholder:text-[#888888] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777777] hover:text-[#111111] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const selected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      setActiveIndex(0);
                    }}
                    className={`px-3.5 py-1.5 text-xs font-[family-name:var(--font-plus-jakarta)] font-semibold uppercase tracking-wider border transition-all cursor-pointer ${
                      selected
                        ? "bg-[#111111] text-white border-[#111111]"
                        : "bg-white/75 text-[#555555] border-[#111111]/12 hover:border-[#96683f] hover:text-[#111111]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <span className="font-[family-name:var(--font-plus-jakarta)] text-[11px] uppercase tracking-[0.18em] text-[#777777]">
              Showing {filteredFaqs.length} of {FAQS.length} Briefs
            </span>
          </div>

          {/* ================= UNIQUE DUAL-PANE DOSSIER SHOWCASE ================= */}
          {filteredFaqs.length === 0 ? (
            <div className="bg-white border border-[#111111]/10 p-10 text-center">
              <p className="font-[family-name:var(--font-playfair)] text-2xl text-[#111111] mb-2">
                No matching questions found.
              </p>
              <p className="font-[family-name:var(--font-inter)] text-sm text-[#666666] mb-5">
                Ask our Dubai advisory team directly for a personalized answer.
              </p>
              <button
                type="button"
                onClick={() => setIsPopupOpen(true)}
                className="inline-flex items-center gap-2 bg-[#111111] text-white px-5 py-2.5 text-xs font-[family-name:var(--font-plus-jakarta)] font-semibold uppercase tracking-widest cursor-pointer"
              >
                <span>Ask Our Team</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* LEFT PANE (6 COLS): INTERACTIVE QUESTION INDEX */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-2.5">
                {filteredFaqs.map((faq, idx) => {
                  const isSelected = idx === safeIndex;
                  return (
                    <div
                      key={faq.id}
                      className={`border transition-all duration-300 ${
                        isSelected
                          ? "bg-[#111113] text-white border-[#D4AF37] shadow-[0_18px_40px_-15px_rgba(0,0,0,0.28)]"
                          : "bg-white/80 hover:bg-white text-[#111111] border-[#111111]/10 hover:border-[#96683f]/50"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <span
                            className={`font-[family-name:var(--font-playfair)] italic text-xl shrink-0 transition-colors ${
                              isSelected ? "text-[#D4AF37]" : "text-[#96683f]/65"
                            }`}
                          >
                            {faq.id}
                          </span>
                          <span
                            className={`font-[family-name:var(--font-inter)] text-sm sm:text-[15px] font-semibold leading-snug ${
                              isSelected ? "text-white" : "text-[#222222]"
                            }`}
                          >
                            {faq.question}
                          </span>
                        </div>

                        <ArrowUpRight
                          className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                            isSelected
                              ? "text-[#D4AF37] rotate-45"
                              : "text-[#999999]"
                          }`}
                        />
                      </button>

                      {/* Mobile-only inline answer */}
                      {isSelected && (
                        <div className="lg:hidden px-5 pb-5 pt-1 border-t border-white/10">
                          <p className="font-[family-name:var(--font-inter)] text-xs sm:text-sm text-white/75 leading-relaxed mt-2">
                            {faq.answer}
                          </p>
                          <div className="mt-3 flex items-center gap-2 text-[11px] text-[#E6C77A] font-[family-name:var(--font-plus-jakarta)]">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            <span>{faq.keyTakeaway}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* RIGHT PANE (6 COLS): FLOATING LUXURY ADVISOR BRIEF OVER ARCHITECTURAL PHOTO */}
              <div className="hidden lg:block lg:col-span-6 relative min-h-[460px] bg-[#111113] border border-[#D4AF37]/30 overflow-hidden shadow-[0_28px_70px_-20px_rgba(0,0,0,0.35)]">
                {/* Gold Corner Accents */}
                {/* <span className="pointer-events-none absolute top-0 left-0 z-30 w-7 h-7 border-t-2 border-l-2 border-[#D4AF37]" />
                <span className="pointer-events-none absolute bottom-0 right-0 z-30 w-7 h-7 border-b-2 border-r-2 border-[#D4AF37]" /> */}

                {/* Architectural Background Image */}
                <Image
                  src="/faq/image.avif"
                  alt="Dubai Luxury Property Advisory"
                  fill
                  className="object-cover opacity-55"
                  sizes="50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/75 to-[#0B0B0D]/35" />

                {/* Oversized Watermark Number */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute top-3 right-6 font-[family-name:var(--font-playfair)] text-[7rem] font-semibold leading-none text-white/[0.07]"
                >
                  {activeFaq.id}
                </div>

                {/* Foreground Glassmorphic Brief */}
                <div className="relative z-20 h-full p-8 flex flex-col justify-between text-white">
                  {/* Top Pill */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 bg-black/60 backdrop-blur-md border border-[#D4AF37]/35 px-3.5 py-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.2em] text-[#E6C77A]">
                        {activeFaq.tag}
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-[11px] font-[family-name:var(--font-plus-jakarta)] text-white/75">
                      <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                      <span>RERA Reg. 1162</span>
                    </div>
                  </div>

                  {/* Center Active Question + Detailed Answer */}
                  <div className="my-auto py-6">
                    <h3 className="font-[family-name:var(--font-playfair)] text-2xl xl:text-[1.75rem] font-medium text-white leading-snug mb-4">
                      {activeFaq.question}
                    </h3>

                    <p className="font-[family-name:var(--font-inter)] text-white/80 text-[15px] leading-relaxed mb-6">
                      {activeFaq.answer}
                    </p>

                    {/* Key Takeaway Highlight Box */}
                    <div className="flex items-center gap-3 bg-white/[0.06] backdrop-blur-md border border-[#D4AF37]/30 px-4 py-3">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span className="font-[family-name:var(--font-plus-jakarta)] text-xs font-semibold text-[#E6C77A]">
                        {activeFaq.keyTakeaway}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Direct Advisor CTA Bar */}
                  <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-4">
                    <div>
                      <span className="block font-[family-name:var(--font-plus-jakarta)] text-[10px] uppercase tracking-[0.18em] text-white/50">
                        Need Custom Advice?
                      </span>
                      <span className="font-[family-name:var(--font-playfair)] text-sm text-white">
                        Ask a Dubai Portfolio Specialist
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsPopupOpen(true)}
                      className="group inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#E5C356] text-black px-5 py-2.5 font-[family-name:var(--font-plus-jakarta)] text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                    >
                      <span>Ask Question</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Popup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </>
  );
}