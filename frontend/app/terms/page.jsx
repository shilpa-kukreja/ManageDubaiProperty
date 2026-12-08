"use client";

import Link from "next/link";
import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ShieldCheck, Scale, Mail, Phone } from "lucide-react";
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

const TERMS_SECTIONS = [
  {
    code: "01",
    tag: "Privacy",
    title: "Privacy",
    content: (
      <p>
        Please review our{" "}
        <Link
          href="/privacy"
          className="text-[#111112] font-medium underline decoration-[#D4AF37] underline-offset-4 hover:text-[#C59B27] transition-colors"
        >
          Privacy Policy
        </Link>
        , which governs the collection, protection, and use of any personal
        information you provide through our website.
      </p>
    ),
  },
  {
    code: "02",
    tag: "Intellectual Property",
    title: "Copyright",
    content: (
      <p>
        All content on this website—including property listings, text,
        graphics, photographs, logos, imagery, media, digital assets, and data
        compilations—is the property of Manage Dubai Property or its licensors
        and is protected under applicable copyright laws. All site software is
        owned by Manage Dubai Property or its respective technology suppliers.
      </p>
    ),
  },
  {
    code: "03",
    tag: "Brand Marks",
    title: "Trademarks",
    content: (
      <p>
        The name Manage Dubai Property and its associated marks and emblems are
        trademarks of Manage Dubai Property. They may not be used in connection
        with any unauthorized product or service, in a manner likely to cause
        confusion, or in any way that disparages the brand. Third-party marks
        appearing on the site remain the property of their respective owners.
      </p>
    ),
  },
  {
    code: "04",
    tag: "Permitted Use",
    title: "Scope of Use",
    content: (
      <p>
        This website and its content are provided to assist prospective clients
        and real estate partners in contacting Manage Dubai Property regarding
        property management, leasing, and advisory services. You may not contact
        property owners directly outside authorized channels, nor copy, scrape,
        republish, distribute, or commercially exploit listings or site content
        without prior written authorization or a formal co-brokerage/referral
        agreement where applicable.
      </p>
    ),
  },
  {
    code: "05",
    tag: "Disclaimers",
    title: "No Warranties",
    content: (
      <div className="space-y-3">
        <p>
          All website information is provided on an &ldquo;as is&rdquo; and
          &ldquo;as available&rdquo; basis without express or implied warranties,
          including merchantability, fitness for a particular purpose,
          non-infringement, or continuous availability.
        </p>
        <p>
          Manage Dubai Property does not warrant that listings, market figures,
          or content are error-free, complete, or current at all times.
          Listings and availability are subject to change, withdrawal, or prior
          commitment without notice, and use of the site is at your own risk.
        </p>
      </div>
    ),
  },
  {
    code: "06",
    tag: "Liability",
    title: "Limitation of Liability",
    content: (
      <p>
        To the fullest extent permitted by law, Manage Dubai Property, its
        officers, directors, employees, agents, and service providers shall not
        be liable for any direct, indirect, incidental, consequential, or
        special damages arising out of or connected with your access to or use
        of the website or its content.
      </p>
    ),
  },
  {
    code: "07",
    tag: "Indemnity",
    title: "Indemnification",
    content: (
      <p>
        You agree to indemnify, defend, and hold harmless Manage Dubai Property,
        its officers, directors, employees, affiliates, and agents from and
        against claims, losses, liabilities, expenses, and reasonable legal fees
        arising from your breach of these Terms of Use or misuse of the
        website.
      </p>
    ),
  },
  {
    code: "08",
    tag: "Third Parties",
    title: "Third Party Rights",
    content: (
      <p>
        These Terms of Use are established for the benefit of Manage Dubai
        Property and its affiliates, officers, directors, employees, and agents.
        No third party other than those expressly covered shall acquire enforceable
        rights under these terms.
      </p>
    ),
  },
  {
    code: "09",
    tag: "Amendments",
    title: "Modifications to Terms of Use and Content",
    content: (
      <p>
        Manage Dubai Property may update or revise these Terms of Use and modify
        website content at any time. Continued use of the website after changes
        are posted constitutes acceptance of the updated terms.
      </p>
    ),
  },
  {
    code: "10",
    tag: "Enforcement",
    title: "Violations of Terms and Conditions of Use",
    content: (
      <p>
        Manage Dubai Property reserves all legal and equitable remedies for
        violations of these Terms of Use, including restricting or blocking
        access to the website from specific accounts, devices, or IP addresses.
      </p>
    ),
  },
];

export default function TermsOfUsePage() {
  return (
    <>
      <Navbar />
      <main
        className={`${playfair.variable} ${inter.variable} ${plusJakarta.variable} bg-[#F7F5F0] text-[#111112] min-h-screen`}
      >
        {/* ================= COMPACT OBSIDIAN HERO ================= */}
        <section className="relative pt-12 pb-12 md:pt-12 md:pb-12 bg-[#111112] text-white overflow-hidden border-b border-[#D4AF37]/25">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-1/4 w-[480px] h-[260px] bg-[#D4AF37]/10 blur-[110px] rounded-full"
          />

          <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-6 h-[1px] bg-[#D4AF37]" />
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[#E5C356] text-[10px] font-bold uppercase tracking-[0.24em]">
                Legal &amp; Governance
              </span>
              <span className="w-6 h-[1px] bg-[#D4AF37]" />
            </div>

            <h1 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-5xl font-normal text-white tracking-tight">
              Terms of <span className="italic text-[#E5C356]">Use</span>
            </h1>

            <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-4 py-1.5 bg-white/[0.04] border border-[#D4AF37]/25 text-[10px] font-[family-name:var(--font-plus-jakarta)] font-semibold uppercase tracking-[0.18em] text-[#E5C356]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                Dubai Property Management Experts
              </span>
              <span className="text-white/25">•</span>
              <span>10+ Years Experience</span>
              <span className="text-white/25">•</span>
              <span>Dubai, UAE</span>
            </div>
          </div>
        </section>

        {/* ================= COMPACT TERMS BODY ================= */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 font-[family-name:var(--font-inter)] space-y-8 text-[#4A4A4F] text-[14px] sm:text-[15px] leading-[1.75]">
            {/* Acceptance Overview Card */}
            <div className="bg-white p-6 sm:p-7 border border-[#D4AF37]/25 shadow-[0_10px_28px_-18px_rgba(17,17,18,0.14)] space-y-3">
              <div className="inline-flex items-center gap-2 text-[#C59B27] font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.2em]">
                <Scale className="w-3.5 h-3.5" />
                Agreement Overview
              </div>

              <p className="font-[family-name:var(--font-playfair)] text-lg sm:text-xl text-[#111112] font-medium leading-snug">
                Welcome to Manage Dubai Property. By accessing or using this
                website and related services, you agree to these Terms of Use.
              </p>

              <p className="text-xs sm:text-[13px] text-[#5C5F66]">
                Please read these terms carefully before using the site. If you
                do not agree with any part of these terms, please discontinue use
                of the website.
              </p>
            </div>

            {/* Numbered Clauses */}
            <div className="space-y-6">
              {TERMS_SECTIONS.map((section) => (
                <div
                  key={section.code}
                  className="pt-6 border-t border-[#111112]/10"
                >
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.22em] text-[#C59B27]">
                    {section.code} / {section.tag}
                  </span>
                  <h2 className="font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-medium text-[#111112] mt-0.5 mb-2.5">
                    {section.title}
                  </h2>
                  <div className="text-[#4A4A4F]">{section.content}</div>
                </div>
              ))}
            </div>

            {/* Compact Obsidian Contact Strip */}
            <div className="bg-[#111112] text-white p-5 sm:p-6 border border-[#D4AF37]/35 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.2em] text-[#E5C356]">
                  Legal &amp; Stewardship Desk
                </p>
                <p className="font-[family-name:var(--font-playfair)] text-lg sm:text-xl text-white mt-0.5">
                  Questions regarding our terms or services? Speak with our team.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 shrink-0">
                <a
                  href="mailto:managedubaiproperty@gmail.com"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#D4AF37] hover:bg-[#E5C356] text-[#111112] font-[family-name:var(--font-plus-jakarta)] text-[11px] font-bold uppercase tracking-[0.14em] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Email
                </a>
                <a
                  href="tel:+971555734830"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-white/20 hover:border-[#D4AF37] text-white font-[family-name:var(--font-plus-jakarta)] text-[11px] font-semibold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E5C356]" />
                  +971 55 573 4830
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}