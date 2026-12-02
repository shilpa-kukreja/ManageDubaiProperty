"use client";

import Link from "next/link";
import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  MapPin,
  PhoneCall,
  Mail,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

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

const EXPLORE_LINKS = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/#about" },
  { name: "How It Works", href: "/#process" },
  { name: "Services", href: "/#services" },
  { name: "Contact", href: "/#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error | invalid
  const [openSection, setOpenSection] = useState("explore");
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef(null);

  useEffect(() => {
    const node = footerRef.current;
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

  const toggleSection = (section) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus("invalid");
      return;
    }

    setStatus("loading");
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/subscribe`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      if (response.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Subscription error:", error);
      setStatus("error");
    }

    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <footer
      ref={footerRef}
      className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} relative bg-[#0D0D0F] text-white pt-14 sm:pt-20 pb-24 lg:pb-10 overflow-hidden border-t border-[#D4AF37]/25 selection:bg-[#D4AF37] selection:text-black`}
    >
      {/* Top Champagne Gold Accent Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-70"
      />

      {/* Subtle Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* ================= TOP SECTION: NEWSLETTER ================= */}
        <div
          className={`flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 pb-12 border-b border-white/10 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-7 h-[1px] bg-[#D4AF37]" />
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.24em] text-[#D4AF37]">
                Dubai Landlord Briefing
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-medium tracking-tight leading-[1.15] mb-3">
              Stay <span className="italic text-[#D4AF37]">Informed.</span>
            </h2>

            <p className="font-[family-name:var(--font-inter)] text-white/65 text-sm sm:text-[15px] leading-relaxed">
              Receive Dubai rental yield updates, DLD/Ejari regulatory insights,
              and practical guidance on protecting your property asset.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            noValidate
            className="w-full lg:w-auto flex flex-col gap-2.5"
          >
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                className="font-[family-name:var(--font-inter)] w-full sm:w-80 bg-white/[0.04] border border-white/15 focus:border-[#D4AF37] px-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="group inline-flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#E5C356] text-black px-6 py-3.5 font-[family-name:var(--font-plus-jakarta)] text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 disabled:opacity-60 cursor-pointer shrink-0"
              >
                <span>
                  {status === "loading" ? "Subscribing..." : "Subscribe"}
                </span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            {/* Inline Status Message */}
            {status === "success" && (
              <p className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-[family-name:var(--font-inter)]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Subscribed. You will receive our next Dubai market brief.</span>
              </p>
            )}
            {status === "invalid" && (
              <p className="inline-flex items-center gap-1.5 text-xs text-[#E6C77A] font-[family-name:var(--font-inter)]">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Please enter a valid email address.</span>
              </p>
            )}
            {status === "error" && (
              <p className="inline-flex items-center gap-1.5 text-xs text-rose-400 font-[family-name:var(--font-inter)]">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Could not subscribe right now. Please try again.</span>
              </p>
            )}
          </form>
        </div>

        {/* ================= MIDDLE SECTION: BRAND + ACCORDION COLUMNS ================= */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-10 py-6 lg:py-14 transition-all duration-700 delay-150 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Column 1: Brand Signature (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col items-start py-6 lg:py-0 border-b border-white/10 lg:border-none">
            <Link href="/" className="flex items-center gap-3 mb-5 group">
              <div className="w-10 h-10 bg-[#141417] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-colors duration-300">
                <svg
                  width="18"
                  height="20"
                  viewBox="0 0 24 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 2L2 10V26H22V10L12 2Z"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="square"
                  />
                  <path
                    d="M8 26V16H16V26"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="square"
                  />
                </svg>
              </div>
              <div>
                <span className="block font-[family-name:var(--font-playfair)] text-xl font-semibold tracking-tight text-white leading-none">
                  Manage<span className="italic text-[#D4AF37]">Dubai</span>
                  Property
                </span>
                <span className="block font-[family-name:var(--font-plus-jakarta)] text-[9px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]/80 mt-1">
                  Private Asset Stewardship
                </span>
              </div>
            </Link>

            <p className="font-[family-name:var(--font-inter)] text-white/60 text-sm leading-relaxed max-w-sm mb-5">
              End-to-end Dubai property management for local and global
              landlords—covering tenant placement, Ejari, rent collection, and
              24/7 maintenance.
            </p>

            <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-[#D4AF37]/30 px-3 py-1.5 text-[10px] font-[family-name:var(--font-plus-jakarta)] font-bold uppercase tracking-[0.18em] text-[#E6C77A]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>RERA Registered #1162 • 19+ Yrs</span>
            </div>
          </div>

          {/* Column 2: Explore (2 Cols) */}
          <div className="lg:col-span-2 border-b border-white/10 lg:border-none">
            <button
              type="button"
              onClick={() => toggleSection("explore")}
              aria-expanded={openSection === "explore"}
              className="w-full flex items-center justify-between py-4 lg:py-0 lg:cursor-default text-left"
            >
              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold tracking-[0.2em] text-[#D4AF37] uppercase lg:mb-6">
                Explore
              </h3>
              <ChevronDown
                className={`w-4 h-4 text-[#D4AF37] transition-transform duration-300 lg:hidden ${
                  openSection === "explore" ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-300 ease-out lg:block ${
                openSection === "explore"
                  ? "grid-rows-[1fr] pb-5"
                  : "grid-rows-[0fr] lg:grid-rows-[1fr]"
              }`}
            >
              <ul className="overflow-hidden space-y-3">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 font-[family-name:var(--font-inter)] text-sm text-white/70 hover:text-[#D4AF37] transition-colors"
                    >
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Dubai Office & Direct Desk (3 Cols) */}
          <div className="lg:col-span-3 border-b border-white/10 lg:border-none">
            <button
              type="button"
              onClick={() => toggleSection("contact")}
              aria-expanded={openSection === "contact"}
              className="w-full flex items-center justify-between py-4 lg:py-0 lg:cursor-default text-left"
            >
              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold tracking-[0.2em] text-[#D4AF37] uppercase lg:mb-6">
                Dubai Desk
              </h3>
              <ChevronDown
                className={`w-4 h-4 text-[#D4AF37] transition-transform duration-300 lg:hidden ${
                  openSection === "contact" ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-300 ease-out lg:block ${
                openSection === "contact"
                  ? "grid-rows-[1fr] pb-5"
                  : "grid-rows-[0fr] lg:grid-rows-[1fr]"
              }`}
            >
              <ul className="overflow-hidden font-[family-name:var(--font-inter)] space-y-3.5 text-sm text-white/70">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>Downtown Dubai, United Arab Emirates</span>
                </li>
                <li>
                  <a
                    href="tel:+971555099157"
                    className="inline-flex items-center gap-2.5 hover:text-[#D4AF37] transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>+971 55 509 9157</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/971555099157?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20Dubai%20property%20management."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#D4AF37] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>WhatsApp Concierge</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:managedubaiproperty@gmail.com"
                    className="inline-flex items-center gap-2.5 hover:text-[#D4AF37] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>managedubaiproperty@gmail.com</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: Connect & Legal (3 Cols) */}
          <div className="lg:col-span-3 border-b border-white/10 lg:border-none">
            <button
              type="button"
              onClick={() => toggleSection("connect")}
              aria-expanded={openSection === "connect"}
              className="w-full flex items-center justify-between py-4 lg:py-0 lg:cursor-default text-left"
            >
              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold tracking-[0.2em] text-[#D4AF37] uppercase lg:mb-6">
                Connect & Legal
              </h3>
              <ChevronDown
                className={`w-4 h-4 text-[#D4AF37] transition-transform duration-300 lg:hidden ${
                  openSection === "connect" ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-300 ease-out lg:block ${
                openSection === "connect"
                  ? "grid-rows-[1fr] pb-5"
                  : "grid-rows-[0fr] lg:grid-rows-[1fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="flex items-center gap-2.5 mb-6">
                  <a
                    href="#"
                    aria-label="Instagram"
                    className="w-10 h-10 border border-white/15 bg-white/[0.03] flex items-center justify-center hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300 text-white/75"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>

                  <a
                    href="#"
                    aria-label="Facebook"
                    className="w-10 h-10 border border-white/15 bg-white/[0.03] flex items-center justify-center hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300 text-white/75"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>

                  <a
                    href="#"
                    aria-label="LinkedIn"
                    className="w-10 h-10 border border-white/15 bg-white/[0.03] flex items-center justify-center hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300 text-white/75"
                  >
                    <svg
                      width="16"
                      height="16"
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
                  </a>
                </div>

                <ul className="font-[family-name:var(--font-inter)] space-y-2.5 text-xs text-white/55">
                  <li>
                    <Link
                      href="/privacy-policy"
                      className="hover:text-[#D4AF37] transition-colors"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/terms"
                      className="hover:text-[#D4AF37] transition-colors"
                    >
                      Terms of Service
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM SECTION: COPYRIGHT ================= */}
        <div
          className={`pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-3 font-[family-name:var(--font-inter)] text-xs text-white/45 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <p>© {currentYear} Manage Dubai Property. All Rights Reserved.</p>
          <p>
            RERA-Licensed Property Management • Dubai, United Arab Emirates
          </p>
        </div>
      </div>
    </footer>
  );
}