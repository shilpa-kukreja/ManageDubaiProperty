
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Popup from "./Popup";

const NAV_LINKS = [
  { label: "Why Choose Us", href: "#whychooseus" },
  { label: "Services", href: "#services" },
  { label: "FAQs", href: "#faq" },
  { label: "Testimonials", href: "#testimonials" },
];

const FONT_HEADING =
  "[font-family:var(--font-inter),system-ui,sans-serif]";

const FONT_BODY =
  "[font-family:var(--font-inter),system-ui,sans-serif]";

const SHADOW_PREMIUM =
  "[box-shadow:0_4px_20px_rgba(176,126,80,0.08)]";

const EASE = "ease-[cubic-bezier(0.25,1,0.5,1)]";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const pathname = usePathname();

  const isHome =
    pathname === "/propertymanagementservices" ||
    pathname === "/propertymanagementservices/";

  const fullWidth = !isHome || scrolled;

  // Scroll detection
  useEffect(() => {
    let raf = 0;

    const onScroll = () => {
      if (raf) return;

      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 20);
        raf = 0;
      });
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);

      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close mobile menu on Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setIsPopupOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Navigation URLs
  const getHref = (linkHref) => {
    if (linkHref.startsWith("#")) {
      return `${isHome ? "" : "/propertymanagementservices"}${linkHref}`;
    }

    return linkHref;
  };

  const handleMobileNavigation = () => {
    setMobileOpen(false);
  };

  const openConsultation = () => {
    setMobileOpen(false);
    setIsPopupOpen(true);
  };

  return (
    <>
      {/* ================= HEADER ================= */}

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${EASE} ${
          fullWidth
            ? "bg-white/95 backdrop-blur-xl border-b border-[#e5e7eb] shadow-[0_4px_20px_rgba(176,126,80,0.08)]"
            : "px-4 pt-4 sm:px-6 sm:pt-6"
        }`}
      >
        {/* Main Navbar Container */}

        <div
          className={`relative mx-auto flex h-[76px] w-full max-w-7xl items-center justify-between gap-3 transition-all duration-500 ${EASE} ${
            fullWidth
              ? "rounded-none border-transparent bg-transparent px-4 sm:px-6 lg:px-8 shadow-none"
              : "rounded-xl border border-[#f0e7dc] bg-white px-4 sm:px-6 shadow-[0_4px_20px_rgba(176,126,80,0.08)]"
          }`}
        >
          {/* ================= LOGO ================= */}

          <Link
            href="/"
            aria-label="Manage Dubai Property Home"
            className="group flex shrink-0 items-center gap-2"
          >
            <div className="text-[#b07e50] transition-colors duration-300 group-hover:text-[#96683f]">
              <svg
                width="32"
                height="36"
                viewBox="0 0 24 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2L2 10V26H22V10L12 2Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 26V16H16V26"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <span
              className={`${FONT_HEADING} whitespace-nowrap text-[16px] font-semibold tracking-[-0.04em] text-[#111827] sm:text-[18px] xl:text-[19px]`}
            >
              Manage<span className="text-[#b07e50]">Dubai</span>Property
            </span>
          </Link>

          {/* ================= DESKTOP NAVIGATION ================= */}

          <nav
            aria-label="Main navigation"
            className="hidden min-w-0 flex-1 justify-center lg:flex"
          >
            <ul className="flex items-center justify-center gap-0 xl:gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.label} className="shrink-0">
                  <Link
                    href={getHref(link.href)}
                    className={`relative whitespace-nowrap rounded-lg px-2.5 py-3 ${FONT_BODY} text-[13px] font-semibold text-[#292929] transition-colors duration-300 hover:bg-[#faf7f3] hover:text-[#b07e50] xl:px-3 xl:text-[14px]`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ================= DESKTOP CTA ================= */}

          <div className="hidden shrink-0 items-center lg:flex">
            <button
              type="button"
              onClick={() => setIsPopupOpen(true)}
              className={`${FONT_BODY} inline-flex h-[46px] items-center justify-center whitespace-nowrap rounded-xl bg-[#b07e50] px-4 text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#96683f] hover:shadow-lg xl:px-6 xl:text-[14px]`}
            >
              Book a Consultation
            </button>
          </div>

          {/* ================= MOBILE TOGGLE ================= */}

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#faf7f3] text-[#b07e50] transition-colors duration-300 hover:bg-[#f0e7dc] lg:hidden"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* ================= MOBILE DRAWER ================= */}

      <div
        className={`fixed inset-0 z-[60] lg:hidden ${
          mobileOpen
            ? "pointer-events-auto visible"
            : "pointer-events-none invisible"
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* Overlay */}

        <div
          className={`absolute inset-0 bg-[#111827]/45 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer */}

        <aside
          className={`absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-500 ${EASE} ${
            mobileOpen
              ? "translate-x-0"
              : "translate-x-full"
          }`}
          aria-label="Mobile navigation"
        >
          {/* Drawer Header */}

          <div className="flex h-[76px] items-center justify-between border-b border-[#f3f4f6] px-5">
            <Link
              href="/"
              onClick={handleMobileNavigation}
              className="flex items-center gap-2"
            >
              <div className="text-[#b07e50]">
                <svg
                  width="27"
                  height="32"
                  viewBox="0 0 24 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 2L2 10V26H22V10L12 2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8 26V16H16V26"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </div>

              <span
                className={`${FONT_HEADING} whitespace-nowrap text-[16px] font-semibold tracking-[-0.04em] text-[#111827]`}
              >
                Manage<span className="text-[#b07e50]">Dubai</span>Property
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#faf7f3] text-[#b07e50] transition-colors hover:bg-[#f0e7dc]"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Drawer Navigation */}

          <nav
            aria-label="Mobile navigation links"
            className="flex-1 overflow-y-auto px-5 py-7"
          >
            <p className="mb-5 px-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#b07e50]">
              Navigation
            </p>

            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={getHref(link.href)}
                    onClick={handleMobileNavigation}
                    className={`flex items-center justify-between rounded-xl px-4 py-4 ${FONT_BODY} text-[15px] font-semibold text-[#374151] transition-all duration-300 hover:bg-[#faf7f3] hover:text-[#96683f]`}
                  >
                    {link.label}

                    <svg
                      className="h-4 w-4 text-[#b07e50]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Drawer CTA */}

          <div className="border-t border-[#f3f4f6] bg-[#fdfbf9] p-6">
            <p className="mb-4 text-center text-[13px] text-[#6b7280]">
              Let us take care of your Dubai property.
            </p>

            <button
              type="button"
              onClick={openConsultation}
              className={`${FONT_BODY} flex h-[52px] w-full items-center justify-center rounded-xl bg-[#b07e50] text-[14px] font-semibold text-white transition-all duration-300 hover:bg-[#96683f]`}
            >
              Book a Consultation
            </button>
          </div>
        </aside>
      </div>

      {/* ================= CONSULTATION POPUP ================= */}

      <Popup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </>
  );
}
