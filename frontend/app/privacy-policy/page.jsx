"use client";

import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ShieldCheck, Lock, Mail, Phone, ArrowUpRight } from "lucide-react";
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

const DISCLOSURE_ITEMS = [
  {
    title: "Agents & Advisory Team",
    body: "We may share your information with our experienced team of Manage Dubai Property specialists to contact you regarding property management, leasing, advisory, and related services.",
  },
  {
    title: "Business Transfers",
    body: "If a portion or all of our business is sold or restructured, client information may transfer as an asset in accordance with applicable UAE laws and personal data regulations.",
  },
  {
    title: "Affiliated Businesses",
    body: "Where you indicate interest in services offered by affiliated businesses or partners, we may share relevant details with those entities.",
  },
  {
    title: "Protection of the Company and Others",
    body: "We disclose information when required by law, RERA/DLD regulations, terms enforcement, or to protect the rights, property, or safety of Manage Dubai Property, its team, and others.",
  },
  {
    title: "With Your Consent",
    body: "Outside of the cases above, we notify you prior to third-party sharing and give you the choice to opt out.",
  },
];

export default function PrivacyPolicyPage() {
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
              Privacy <span className="italic text-[#E5C356]">Policy</span>
            </h1>

            <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-4 py-1.5 bg-white/[0.04] border border-[#D4AF37]/25 text-[10px] font-[family-name:var(--font-plus-jakarta)] font-semibold uppercase tracking-[0.18em] text-[#E5C356]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                RERA Reg. #1162
              </span>
              <span className="text-white/25">•</span>
              <span>19+ Years Experience</span>
              <span className="text-white/25">•</span>
              <span>Dubai, UAE</span>
            </div>
          </div>
        </section>

        {/* ================= COMPACT POLICY BODY ================= */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 font-[family-name:var(--font-inter)] space-y-8 text-[#4A4A4F] text-[14px] sm:text-[15px] leading-[1.75]">
            {/* Summary Overview Card */}
            <div className="bg-white p-6 sm:p-7 border border-[#D4AF37]/25 shadow-[0_10px_28px_-18px_rgba(17,17,18,0.14)] space-y-4">
              <p className="font-[family-name:var(--font-playfair)] text-lg sm:text-xl text-[#111112] font-medium">
                Manage Dubai Property is committed to safeguarding client and
                visitor privacy across our digital channels.
              </p>

              <p>
                This policy outlines what information we collect, how we use and
                protect it, when disclosures may occur, and how you can review
                or update your details:
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 border-l-2 border-[#D4AF37] pl-4 text-xs sm:text-[13px] text-[#111112]/85">
                <li>Information collected on our website</li>
                <li>Internal &amp; service-related usage</li>
                <li>Third-party disclosure boundaries</li>
                <li>Access, correction &amp; deletion requests</li>
                <li className="sm:col-span-2">
                  Security safeguards &amp; periodic policy updates
                </li>
              </ul>

              <p className="text-xs text-[#666666] pt-1">
                Continued use of this website after any posted updates indicates
                acceptance of the revised policy.
              </p>
            </div>

            {/* Section 1 */}
            <div className="pt-6 border-t border-[#111112]/10">
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.22em] text-[#C59B27]">
                01 / Collection
              </span>
              <h2 className="font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-medium text-[#111112] mt-0.5 mb-2.5">
                How We Collect Information
              </h2>
              <p>
                You may browse our website without sharing personal details. Our
                servers log technical data such as IP addresses, visit counts,
                page views, and session durations to measure site performance.
                When you inquire about property management, leasing, or
                advisory services—or save property preferences—we may collect your
                name, email address, phone number, mailing details, and property
                requirements.
              </p>
            </div>

            {/* Section 2 */}
            <div className="pt-6 border-t border-[#111112]/10">
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.22em] text-[#C59B27]">
                02 / Usage
              </span>
              <h2 className="font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-medium text-[#111112] mt-0.5 mb-2.5">
                How We Use Your Information
              </h2>
              <p className="mb-3">
                We use Personal Information internally to respond to inquiries,
                coordinate property management workflows, and maintain records of
                communications. Aggregated, non-identifying analytics help us and
                our affiliated entities improve platform performance.
              </p>
              <p>
                With your inquiry or preference submission, we may also share
                relevant updates, portfolio insights, or service notifications
                tailored to your real estate interests.
              </p>
            </div>

            {/* Section 3 */}
            <div className="pt-6 border-t border-[#111112]/10">
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.22em] text-[#C59B27]">
                03 / Cookies
              </span>
              <h2 className="font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-medium text-[#111112] mt-0.5 mb-2.5">
                Cookies
              </h2>
              <p>
                Browser cookies help recognize returning visitors and retain
                session or display preferences. Linked third-party services may
                set their own cookies outside our control and subject to their
                own policies. You can manage or block cookies anytime in your
                browser settings.
              </p>
            </div>

            {/* Section 4 */}
            <div className="pt-6 border-t border-[#111112]/10">
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.22em] text-[#C59B27]">
                04 / Disclosure
              </span>
              <h2 className="font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-medium text-[#111112] mt-0.5 mb-2.5">
                Information Sharing and Disclosure
              </h2>
              <p className="mb-4">
                We do not sell client personal data. Information is shared only
                with affiliated entities or in the following circumstances:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {DISCLOSURE_ITEMS.map((item, idx) => (
                  <div
                    key={item.title}
                    className={`bg-white p-4 sm:p-5 border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-colors ${
                      idx === DISCLOSURE_ITEMS.length - 1 ? "md:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold tracking-[0.2em] text-[#C59B27]">
                        0{idx + 1}
                      </span>
                      <h3 className="font-[family-name:var(--font-playfair)] text-base font-semibold text-[#111112]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#4A4A4F] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 5 */}
            <div className="pt-6 border-t border-[#111112]/10">
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.22em] text-[#C59B27]">
                05 / Security
              </span>
              <h2 className="font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-medium text-[#111112] mt-0.5 mb-2.5 flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#C59B27] shrink-0" />
                <span>Data Security</span>
              </h2>
              <p className="mb-3">
                We store Personal Information in protected systems and require
                vendors to follow industry-standard security controls for
                confidentiality, integrity, and availability. While no online
                system can guarantee absolute security, we apply applicable legal
                and regulatory standards when handling client and financial
                details.
              </p>
              <p className="text-xs sm:text-[13px]">
                Where Google APIs or embedded services are used on our site, data
                handling is also governed by the{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-[#111112] font-medium underline decoration-[#D4AF37] underline-offset-4 hover:text-[#C59B27]"
                >
                  Google Privacy Policy
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                .
              </p>
            </div>

            {/* Compact Obsidian Contact Strip */}
            <div className="bg-[#111112] text-white p-5 sm:p-6 border border-[#D4AF37]/35 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-plus-jakarta)] text-[10px] font-bold uppercase tracking-[0.2em] text-[#E5C356]">
                  Privacy &amp; Data Requests
                </p>
                <p className="font-[family-name:var(--font-playfair)] text-lg sm:text-xl text-white mt-0.5">
                  Questions or data update requests? Reach our Dubai desk.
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
                  href="tel:+971555099157"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-white/20 hover:border-[#D4AF37] text-white font-[family-name:var(--font-plus-jakarta)] text-[11px] font-semibold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E5C356]" />
                  +971 55 509 9157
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