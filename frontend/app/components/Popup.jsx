"use client";

import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { useState, useEffect } from "react";
import {
  X,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";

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

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-plus-jakarta",
});

const COUNTRY_CODES = [
  { code: "AE", dial: "+971", flag: "🇦🇪" },
  { code: "GB", dial: "+44", flag: "🇬🇧" },
  { code: "US", dial: "+1", flag: "🇺🇸" },
  { code: "IN", dial: "+91", flag: "🇮🇳" },
  { code: "SA", dial: "+966", flag: "🇸🇦" },
  { code: "RU", dial: "+7", flag: "🇷🇺" },
  { code: "CN", dial: "+86", flag: "🇨🇳" },
  { code: "FR", dial: "+33", flag: "🇫🇷" },
  { code: "DE", dial: "+49", flag: "🇩🇪" },
  { code: "AU", dial: "+61", flag: "🇦🇺" },
  { code: "PK", dial: "+92", flag: "🇵🇰" },
  { code: "EG", dial: "+20", flag: "🇪🇬" },
  { code: "ZA", dial: "+27", flag: "🇿🇦" },
  { code: "BR", dial: "+55", flag: "🇧🇷" },
  { code: "CA", dial: "+1", flag: "🇨🇦" },
];

const INITIAL_FORM = {
  name: "",
  email: "",
  countryCode: "+971",
  phone: "",
  propertyType: "Apartment",
  message: "",
};

export default function Popup({ isOpen, onClose }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === "error") setStatus("idle");
  };

  const handleClose = () => {
    setStatus("idle");
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    const submissionData = {
      ...formData,
      phone: `${formData.countryCode} ${formData.phone}`,
    };

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/consultation`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(submissionData),
        }
      );

      if (response.ok) {
        setStatus("success");
        setFormData(INITIAL_FORM);
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto`}
    >
      {/* Obsidian Backdrop */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-[#070709]/80 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-lg bg-[#111112] text-white border border-[#D4AF37]/35 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)] overflow-hidden my-auto">
        {/* Top Champagne Gold Accent Line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-[#D4AF37]/40 via-[#D4AF37] to-[#E6C77A]" />

        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close consultation modal"
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center border border-white/15 bg-white/[0.03] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-white/70 hover:text-black transition-all duration-200 z-20 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 sm:p-8">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 mb-2.5">
            <span className="h-[1px] w-6 bg-[#D4AF37]" />
            <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.24em] text-[#D4AF37]">
              Private Portfolio Desk
            </span>
          </div>

          <h3
            id="consultation-modal-title"
            className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-medium text-white leading-tight mb-1.5"
          >
            Book a <span className="italic text-[#D4AF37]">Consultation</span>
          </h3>

          {/* <p className="font-[family-name:var(--font-inter)] text-white/65 text-xs sm:text-sm leading-relaxed mb-6">
            Share your Dubai property details for a tailored management plan and
            rental yield review.
          </p> */}

          {status === "success" ? (
            <div className="bg-white/[0.03] border border-[#D4AF37]/35 p-6 text-center space-y-4">
              <div className="w-11 h-11 mx-auto bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-[family-name:var(--font-playfair)] text-xl text-white mb-1">
                  Request Received
                </h4>
                <p className="font-[family-name:var(--font-inter)] text-xs sm:text-sm text-white/70 leading-relaxed">
                  Thank you. Our Dubai property management team will contact you
                  shortly.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex items-center justify-center bg-[#D4AF37] hover:bg-[#E5C356] text-black px-6 py-3 font-[family-name:var(--font-plus-jakarta)] text-xs font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="popup-name"
                  className="block font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold text-[#E6C77A] uppercase tracking-[0.18em] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="popup-name"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="font-[family-name:var(--font-inter)] w-full bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="popup-email"
                  className="block font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold text-[#E6C77A] uppercase tracking-[0.18em] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="popup-email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="font-[family-name:var(--font-inter)] w-full bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>

              {/* Phone with International Country Code */}
              <div>
                <label
                  htmlFor="popup-phone"
                  className="block font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold text-[#E6C77A] uppercase tracking-[0.18em] mb-1.5"
                >
                  Phone Number
                </label>
                <div className="flex w-full">
                  <div className="relative w-[108px] shrink-0">
                    <select
                      aria-label="Country code"
                      name="countryCode"
                      value={formData.countryCode}
                      onChange={handleChange}
                      className="font-[family-name:var(--font-inter)] w-full h-full bg-[#19191D] border border-r-0 border-white/15 pl-2.5 pr-7 text-xs text-white appearance-none focus:outline-none focus:border-[#D4AF37] cursor-pointer"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option
                          key={c.code}
                          value={c.dial}
                          className="bg-[#111112] text-white"
                        >
                          {c.flag} {c.dial}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#D4AF37] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>

                  <input
                    id="popup-phone"
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="55 509 9157"
                    className="font-[family-name:var(--font-inter)] w-full bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>
              </div>

              {/* Property Type */}
              <div>
                <label
                  htmlFor="popup-propertyType"
                  className="block font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold text-[#E6C77A] uppercase tracking-[0.18em] mb-1.5"
                >
                  Property Type
                </label>
                <div className="relative">
                  <select
                    id="popup-propertyType"
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    className="font-[family-name:var(--font-inter)] w-full bg-[#19191D] border border-white/15 px-3.5 py-2.5 text-sm text-white appearance-none focus:outline-none focus:border-[#D4AF37] transition-colors cursor-pointer"
                  >
                    <option value="Apartment" className="bg-[#111112]">
                      Apartment
                    </option>
                    <option value="Villa" className="bg-[#111112]">
                      Villa
                    </option>
                    <option value="Townhouse" className="bg-[#111112]">
                      Townhouse
                    </option>
                    <option value="Commercial" className="bg-[#111112]">
                      Commercial / Retail
                    </option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#D4AF37] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="popup-message"
                  className="block font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold text-[#E6C77A] uppercase tracking-[0.18em] mb-1.5"
                >
                  Community & Notes
                </label>
                <textarea
                  id="popup-message"
                  name="message"
                  rows="3"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Area (e.g., Downtown, Marina), current status, or specific requests..."
                  className="font-[family-name:var(--font-inter)] w-full bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                />
              </div>

              {/* Error Banner */}
              {status === "error" && (
                <div className="flex items-center gap-2 bg-rose-500/10 border border-rose-500/30 px-3.5 py-2.5 text-xs text-rose-300">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>
                    Unable to submit right now. Please try again or reach us on
                    WhatsApp.
                  </span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="group w-full flex items-center justify-center gap-2 h-[48px] mt-2 bg-[#D4AF37] hover:bg-[#E5C356] text-black transition-all duration-300 font-[family-name:var(--font-plus-jakarta)] text-xs font-bold uppercase tracking-[0.18em] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>
                  {status === "loading" ? "Sending Request..." : "Request A Call"}
                </span>
                {status !== "loading" && (
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                )}
              </button>

            
            </form>
          )}
        </div>
      </div>
    </div>
  );
}