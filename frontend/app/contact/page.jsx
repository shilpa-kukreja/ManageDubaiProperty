"use client";

import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import {
  PhoneCall,
  Mail,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  ShieldCheck,
  Building2,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-plus-jakarta",
});

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const pageRef = useRef(null);

  useEffect(() => {
    const node = pageRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === "error" || status === "success") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus("success");
        setFormData(INITIAL_FORM);
      } else {
        setStatus("error");
        setErrorMessage(
          data.message || "Something went wrong. Please try again."
        );
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
      setErrorMessage(
        "Failed to connect to the server. Please try again or message us on WhatsApp."
      );
    }
  };

  return (
    <>
      <Navbar />
      <main
        ref={pageRef}
        className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} relative min-h-screen bg-[#F7F5F0] text-[#111111] overflow-hidden selection:bg-[#D4AF37] selection:text-black`}
      >
        {/* Subtle Architectural Hairline Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* ================= 1. ARCHITECTURAL HERO BANNER ================= */}
        <section className="relative w-full h-[220px] sm:h-[300px] md:h-[360px] bg-[#0D0D0F] border-b border-[#D4AF37]/30 overflow-hidden">
          <Image
            src="/contact/contact us.png"
            alt="Contact Manage Dubai Property"
            fill
            className="object-cover opacity-65 scale-105 transition-transform duration-1000"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F] via-[#0D0D0F]/55 to-[#0D0D0F]/35" />

          <div className="relative z-10 max-w-7xl mx-auto h-full px-6 md:px-10 flex flex-col justify-end pb-8 sm:pb-12">
            <div className="inline-flex items-center gap-3 mb-2.5">
              <span className="w-8 h-[1px] bg-[#D4AF37]" />
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.24em] text-[#D4AF37]">
                RERA Registered #1162 • Dubai Desk
              </span>
            </div>
            <p className="font-[family-name:var(--font-playfair)] text-2xl sm:text-4xl text-white font-medium tracking-tight">
              Direct Stewardship for{" "}
              <span className="italic text-[#D4AF37]">Dubai Landlords.</span>
            </p>
          </div>
        </section>

        {/* ================= 2. FORM & CONTACT DETAILS ================= */}
        
        <section className="py-14 md:py-20 relative z-10">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            {/* Section Header */}
            <div
              className={`flex flex-col items-center text-center max-w-2xl mx-auto mb-12 md:mb-16 transition-all duration-700 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="w-8 h-[1px] bg-[#D4AF37]" />
                <span className="font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold uppercase tracking-[0.24em] text-[#C59B27]">
                  Get in Touch
                </span>
                <span className="w-8 h-[1px] bg-[#D4AF37]" />
              </div>

              <h1 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-[3.25rem] font-medium text-[#111111] leading-[1.12] tracking-tight mb-3">
                We&apos;d Love to{" "}
                <span className="italic text-[#C59B27]">Hear From You.</span>
              </h1>

              <p className="font-[family-name:var(--font-inter)] text-[#4A4A4A] text-sm sm:text-[15px] leading-relaxed">
                Speak with our property management specialists regarding leasing,
                Ejari, rent collection, snagging, or full-portfolio care.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* LEFT SIDE: Architectural Inquiry Form (7 Cols) */}
              <div
                className={`lg:col-span-7 transition-all duration-700 delay-100 ease-out ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <div className="h-full bg-white border border-[#111111]/12 p-7 sm:p-10 shadow-[0_24px_65px_-22px_rgba(17,17,18,0.12)] relative overflow-hidden">
                  {/* Top Champagne Gold Hairline */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#D4AF37]/40 via-[#D4AF37] to-[#E6C77A]" />

                  <div className="flex items-center justify-between gap-4 pb-5 mb-7 border-b border-[#111111]/10">
                    <div>
                      <span className="block font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.2em] text-[#C59B27] mb-1">
                        Inquiry Form
                      </span>
                      <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-medium text-[#111111] tracking-tight">
                        Send Us a Message
                      </h2>
                    </div>
                  </div>

                  {status === "success" && (
                    <div className="mb-6 flex items-start gap-3 bg-emerald-50 border border-emerald-200 p-4 text-emerald-900">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div className="font-[family-name:var(--font-inter)] text-xs sm:text-sm leading-relaxed">
                        <strong className="font-semibold block">
                          Message Sent Successfully
                        </strong>
                        Thank you for reaching out. Our Dubai team will respond
                        shortly.
                      </div>
                    </div>
                  )}

                  {status === "error" && (
                    <div className="mb-6 flex items-start gap-3 bg-rose-50 border border-rose-200 p-4 text-rose-900">
                      <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                      <div className="font-[family-name:var(--font-inter)] text-xs sm:text-sm leading-relaxed">
                        <strong className="font-semibold block">
                          Submission Failed
                        </strong>
                        {errorMessage}
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold text-[#111111] uppercase tracking-[0.16em] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="font-[family-name:var(--font-inter)] w-full bg-[#F7F5F0]/60 border border-[#111111]/15 px-4 py-3.5 text-sm text-[#111111] placeholder:text-[#8A8A8A] focus:outline-none focus:bg-white focus:border-[#D4AF37] transition-colors"
                      />
                    </div>

                    {/* Email & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold text-[#111111] uppercase tracking-[0.16em] mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className="font-[family-name:var(--font-inter)] w-full bg-[#F7F5F0]/60 border border-[#111111]/15 px-4 py-3.5 text-sm text-[#111111] placeholder:text-[#8A8A8A] focus:outline-none focus:bg-white focus:border-[#D4AF37] transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold text-[#111111] uppercase tracking-[0.16em] mb-2"
                        >
                          Phone / WhatsApp
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+971 55 509 9157"
                          className="font-[family-name:var(--font-inter)] w-full bg-[#F7F5F0]/60 border border-[#111111]/15 px-4 py-3.5 text-sm text-[#111111] placeholder:text-[#8A8A8A] focus:outline-none focus:bg-white focus:border-[#D4AF37] transition-colors"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold text-[#111111] uppercase tracking-[0.16em] mb-2"
                      >
                        Property & Service Details
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows="4"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share your Dubai community, property type, or management goals..."
                        className="font-[family-name:var(--font-inter)] w-full bg-[#F7F5F0]/60 border border-[#111111]/15 px-4 py-3.5 text-sm text-[#111111] placeholder:text-[#8A8A8A] focus:outline-none focus:bg-white focus:border-[#D4AF37] transition-colors resize-none"
                      />
                    </div>

                    {/* Submit & WhatsApp Row */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="group flex-1 inline-flex items-center justify-center gap-2 h-[50px] bg-[#111112] hover:bg-[#D4AF37] text-white hover:text-black transition-all duration-300 font-[family-name:var(--font-plus-jakarta)] text-xs font-bold uppercase tracking-[0.18em] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <span>
                          {status === "loading" ? "Sending..." : "Send Message"}
                        </span>
                        {status !== "loading" && (
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        )}
                      </button>

                      <a
                        href="https://wa.me/971555099157?text=Hello%2C%20I%20would%20like%20to%20speak%20with%20Manage%20Dubai%20Property."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 h-[50px] px-6 border border-[#111111]/20 hover:border-[#D4AF37] bg-[#F7F5F0] hover:bg-[#D4AF37]/15 text-[#111111] transition-colors font-[family-name:var(--font-plus-jakarta)] text-xs font-bold uppercase tracking-[0.16em]"
                      >
                        <MessageSquare className="w-4 h-4 text-[#C59B27]" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </form>
                </div>
              </div>

              {/* RIGHT SIDE: Obsidian Contact Details Card (5 Cols) */}
              <div
                className={`lg:col-span-5 transition-all duration-700 delay-200 ease-out ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <div className="h-full bg-[#111112] text-white border border-[#D4AF37]/30 p-7 sm:p-10 shadow-[0_28px_75px_-20px_rgba(0,0,0,0.45)] flex flex-col justify-between relative overflow-hidden">
                  {/* Top Champagne Gold Accent */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

                  <div>
                    <div className="inline-flex items-center gap-2.5 mb-2">
                      <span className="w-6 h-[1px] bg-[#D4AF37]" />
                      <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
                        Direct Channels
                      </span>
                    </div>

                    <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-medium text-white tracking-tight mb-7">
                      Contact Information
                    </h2>

                    <div className="space-y-6">
                      {/* Phone */}
                      <div className="flex items-start gap-4 group">
                        <div className="w-11 h-11 bg-white/[0.04] border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] shrink-0 transition-colors duration-300 group-hover:bg-[#D4AF37] group-hover:text-black">
                          <PhoneCall className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="font-[family-name:var(--font-playfair)] text-white font-medium text-lg leading-tight">
                            Call Our Desk
                          </h3>
                          <p className="font-[family-name:var(--font-inter)] text-white/55 text-xs mt-0.5 mb-1.5">
                            Mon–Sat • Local & Overseas Landlords
                          </p>
                          <a
                            href="tel:+971555099157"
                            className="font-[family-name:var(--font-plus-jakarta)] text-xs font-bold tracking-[0.14em] text-[#E6C77A] hover:text-[#D4AF37] transition-colors"
                          >
                            +971 55 509 9157
                          </a>
                        </div>
                      </div>

                      {/* Email */}
                      <div className="flex items-start gap-4 group">
                        <div className="w-11 h-11 bg-white/[0.04] border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] shrink-0 transition-colors duration-300 group-hover:bg-[#D4AF37] group-hover:text-black">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="font-[family-name:var(--font-playfair)] text-white font-medium text-lg leading-tight">
                            Email Stewardship
                          </h3>
                          <p className="font-[family-name:var(--font-inter)] text-white/55 text-xs mt-0.5 mb-1.5">
                            Portfolio proposals & statements
                          </p>
                          <a
                            href="mailto:managedubaiproperty@gmail.com"
                            className="font-[family-name:var(--font-inter)] text-xs sm:text-sm font-medium text-[#E6C77A] hover:text-[#D4AF37] transition-colors break-all"
                          >
                            managedubaiproperty@gmail.com
                          </a>
                        </div>
                      </div>

                      {/* Office */}
                      <div className="flex items-start gap-4 group">
                        <div className="w-11 h-11 bg-white/[0.04] border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] shrink-0 transition-colors duration-300 group-hover:bg-[#D4AF37] group-hover:text-black">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="font-[family-name:var(--font-playfair)] text-white font-medium text-lg leading-tight">
                            Dubai Presence
                          </h3>
                          <p className="font-[family-name:var(--font-inter)] text-white/55 text-xs mt-0.5 mb-1.5">
                            Downtown Dubai • Sheikh Zayed Rd Corridor
                          </p>
                          <p className="font-[family-name:var(--font-plus-jakarta)] text-xs font-bold tracking-[0.14em] text-[#E6C77A] uppercase">
                            Dubai, United Arab Emirates
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Credentials & Socials */}
                  <div className="mt-9 pt-6 border-t border-white/10 space-y-5">
                    <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-[#D4AF37]/30 px-3 py-1.5 text-[10px] font-[family-name:var(--font-plus-jakarta)] font-bold uppercase tracking-[0.18em] text-[#E6C77A]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>RERA Registered #1162 • 19+ Yrs Experience</span>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold text-white/50 uppercase tracking-[0.18em]">
                        Connect
                      </span>
                      <div className="flex gap-2">
                        {["instagram", "facebook", "linkedin"].map((social) => (
                          <a
                            key={social}
                            href="#"
                            aria-label={social}
                            className="w-9 h-9 border border-white/15 bg-white/[0.03] flex items-center justify-center text-white/75 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300"
                          >
                            {social === "instagram" && (
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.75"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <rect
                                  x="2"
                                  y="2"
                                  width="20"
                                  height="20"
                                  rx="5"
                                  ry="5"
                                />
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                <line
                                  x1="17.5"
                                  y1="6.5"
                                  x2="17.51"
                                  y2="6.5"
                                />
                              </svg>
                            )}
                            {social === "facebook" && (
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.75"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                              </svg>
                            )}
                            {social === "linkedin" && (
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.75"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                                <rect x="2" y="9" width="4" height="12" />
                                <circle cx="4" cy="4" r="2" />
                              </svg>
                            )}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 3. DUBAI OFFICE MAP ================= */}
                          <div className=" h-[1px] w-full bg-[#111111]/12 mb-10" />

        <section className="pb-20 md:pb-20 relative z-10">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div
              className={`bg-white border border-[#111111]/12 p-4 sm:p-6 shadow-[0_24px_65px_-22px_rgba(17,17,18,0.12)] grid grid-cols-1 lg:grid-cols-12 overflow-hidden transition-all duration-700 delay-300 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              {/* Left Address Panel (4 Cols) */}
              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[#111111]/10">
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="w-8 h-[1px] bg-[#D4AF37]" />
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.22em] text-[#C59B27]">
                    Visit Us
                  </span>
                </div>

                <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-medium text-[#111111] leading-[1.15] tracking-tight mb-6">
                  Find Our{" "}
                  <span className="italic text-[#C59B27]">Dubai Office</span>
                </h2>

                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 bg-[#F7F5F0] border border-[#D4AF37]/40 flex items-center justify-center text-[#C59B27] shrink-0">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-playfair)] text-[#111111] font-semibold text-base">
                        Manage Dubai Property
                      </h3>
                      <p className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.16em] text-[#666666] mt-0.5">
                        RERA Reg. #1162
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 bg-[#F7F5F0] border border-[#D4AF37]/40 flex items-center justify-center text-[#C59B27] shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <p className="font-[family-name:var(--font-inter)] text-[#4A4A4A] text-sm leading-relaxed">
                      Mezzanine Floor, Liberty Building,
                      <br />
                      Al Quoz 3, Sheikh Zayed Road,
                      <br />
                      Dubai, UAE
                    </p>
                  </div>
                </div>

                <a
                  href="https://maps.google.com/?q=Liberty+Building+Al+Quoz+3+Sheikh+Zayed+Road+Dubai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 mt-7 font-[family-name:var(--font-plus-jakarta)] text-xs font-bold uppercase tracking-[0.16em] text-[#111111] hover:text-[#C59B27] transition-colors"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D4AF37] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              {/* Right Map Frame (8 Cols) */}
              <div className="lg:col-span-8 h-[340px] sm:h-[400px] lg:h-auto min-h-[340px] relative bg-[#EAE6DE] overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14442.67876518669!2d55.2401414!3d25.1392479!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6d5a7c6f6d5b%3A0x6b6f6d5a7c6f6d5b!2sAl%20Quoz%203%2C%20Al%20Quoz%20-%20Dubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    filter: "grayscale(65%) contrast(1.05)",
                  }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Manage Dubai Property Office Location"
                />
                <div className="pointer-events-none absolute inset-0 border border-[#D4AF37]/20" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}