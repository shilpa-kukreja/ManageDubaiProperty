"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import {
  ArrowUpRight,
  Menu,
  X,
  ShieldCheck,
  MessageSquare,
  PhoneCall,
} from "lucide-react";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-plus-jakarta",
});

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/#process" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div
      className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable}`}
    >
      {/* STICKY ARCHITECTURAL HEADER — sits in flow, no overlap */}
      <header
        className={`sticky z-50 top-0 inset-x-0 transition-all duration-300 ${
          scrolled
            ? "bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#111111]/12 shadow-[0_12px_35px_-15px_rgba(0,0,0,0.12)]"
            : "bg-[#F7F5F0]/90 backdrop-blur-sm border-b border-[#111111]/10"
        }`}
      >
        {/* Top Champagne Gold Accent Hairline */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#96683f] to-transparent opacity-70" />

        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex h-[76px] items-center justify-between gap-4">
            {/* ---- Brand Signature ---- */}
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <div className="w-9 h-9 bg-[#111112] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#96683f] group-hover:text-white group-hover:border-[#96683f] transition-colors duration-300">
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

              <div className="flex flex-col">
                <span className="font-[family-name:var(--font-playfair)] font-semibold text-[18px] sm:text-[20px] leading-none text-[#111111] tracking-tight">
                  Manage<span className="italic text-[#96683f]">Dubai</span>
                  Property
                </span>
                <span className="font-[family-name:var(--font-plus-jakarta)] text-[9px] font-bold uppercase tracking-[0.22em] text-[#666666] mt-1">
                  Private Asset Stewardship • RERA 1162
                </span>
              </div>
            </Link>

            {/* ---- Desktop Navigation ---- */}
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href === "/" && pathname === "/");
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`group relative py-2 font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold uppercase tracking-[0.18em] transition-colors duration-300 ${
                      isActive
                        ? "text-[#96683f]"
                        : "text-[#111111]/75 hover:text-[#96683f]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] bg-[#96683f] transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* ---- Desktop Actions ---- */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <a
                href="https://wa.me/971555099157?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20Dubai%20property%20management."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="inline-flex items-center justify-center h-[42px] px-3.5 border border-[#111111]/15 bg-white/70 hover:border-[#96683f] text-[#111111] hover:text-[#96683f] font-[family-name:var(--font-plus-jakarta)] text-[11px] font-semibold uppercase tracking-[0.14em] gap-2 transition-colors duration-300"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#96683f]" />
                <span>WhatsApp</span>
              </a>

              <Link
                href="/#contact"
                className="group inline-flex items-center justify-center gap-2 h-[42px] px-5 bg-[#111112] hover:bg-[#96683f] text-white font-[family-name:var(--font-plus-jakarta)] text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300"
              >
                <span>Free Assessment</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37] group-hover:text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* ---- Mobile Menu Button ---- */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center border border-[#111111]/15 bg-white text-[#111111] hover:border-[#96683f] hover:text-[#96683f] transition-colors duration-300 cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ============ MOBILE OBSIDIAN CONCIERGE DRAWER ============ */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />

        {/* Dark Architectural Panel matching Process & CTA sections */}
        <aside
          className={`absolute right-0 top-0 h-full w-[86%] max-w-sm bg-[#0E0E10] text-white border-l border-[#D4AF37]/25 shadow-2xl flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Corner Gold Accent */}
          <span className="pointer-events-none absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#D4AF37]" />

          {/* Drawer Header */}
          <div className="flex items-center justify-between px-6 h-[76px] border-b border-white/10">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex flex-col"
            >
              <span className="font-[family-name:var(--font-playfair)] font-semibold text-[18px] text-white leading-none">
                Manage<span className="italic text-[#D4AF37]">Dubai</span>
                Property
              </span>
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[9px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]/80 mt-1">
                RERA Registered #1162
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-white/[0.04] text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Drawer Links */}
          <ul className="flex-1 overflow-y-auto px-6 py-8 space-y-2">
            {NAV_LINKS.map((link, index) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="group flex items-center justify-between py-3.5 border-b border-white/10 hover:border-[#D4AF37]/60 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-[family-name:var(--font-playfair)] italic text-sm text-[#D4AF37]">
                      0{index + 1}
                    </span>
                    <span className="font-[family-name:var(--font-playfair)] text-xl text-white group-hover:text-[#D4AF37] transition-colors">
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-[#D4AF37] transition-colors" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Drawer Footer Concierge Actions */}
          <div className="border-t border-white/10 p-6 bg-[#141417] space-y-3">
            <div className="flex items-center gap-2 text-[10px] font-[family-name:var(--font-plus-jakarta)] uppercase tracking-[0.18em] text-white/55 mb-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Dubai Owner Desk • Direct Access</span>
            </div>

            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 h-[48px] w-full bg-[#D4AF37] hover:bg-[#E5C356] text-black font-[family-name:var(--font-plus-jakarta)] text-xs font-bold uppercase tracking-[0.16em] transition-colors"
            >
              <span>Get Free Assessment</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="https://wa.me/971555099157?text=Hello%2C%20I%20would%20like%20a%20property%20management%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 h-[42px] border border-white/15 bg-white/[0.03] hover:border-[#D4AF37]/50 text-white font-[family-name:var(--font-plus-jakarta)] text-[11px] font-semibold uppercase tracking-wider transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>WhatsApp</span>
              </a>

              <a
                href="tel:+971555099157"
                className="flex items-center justify-center gap-1.5 h-[42px] border border-white/15 bg-white/[0.03] hover:border-[#D4AF37]/50 text-white font-[family-name:var(--font-plus-jakarta)] text-[11px] font-semibold uppercase tracking-wider transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Call Desk</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}