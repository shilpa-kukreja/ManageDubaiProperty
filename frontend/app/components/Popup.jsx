"use client";

import { Playfair_Display, Inter } from "next/font/google";
import { useState, useEffect } from "react";

// Initialize Fonts
const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair"
});

const inter = Inter({ 
  subsets: ["latin"], 
  weight: ["400", "500", "600"] 
});

// Comprehensive list of international country codes
const COUNTRY_CODES = [
  { code: "AE", dial: "+971", flag: "🇦🇪" },
  { code: "US", dial: "+1", flag: "🇺🇸" },
  { code: "GB", dial: "+44", flag: "🇬🇧" },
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

export default function Popup({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+971", // Default to UAE
    phone: "",
    propertyType: "Apartment",
    message: ""
  });
  
  const [status, setStatus] = useState("idle");

  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    // Combine country code and phone number for the backend
    const submissionData = {
      ...formData,
      phone: `${formData.countryCode} ${formData.phone}`
    };

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/consultation`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submissionData),
      });

      if (response.ok) {
        setStatus("success");
        alert("Thank you! Your request has been sent. We will contact you shortly.");
        setFormData({
          name: "",
          email: "",
          countryCode: "+971",
          phone: "",
          propertyType: "Apartment",
          message: ""
        });
        onClose(); // Close modal on success
      } else {
        setStatus("error");
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
      alert("Failed to connect to the server.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`${playfair.variable} ${inter.variable} fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6`}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#111827]/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-lg bg-[#ffffff] rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] border border-[#e5e7eb] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Accent Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#96683f]" />

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#6b7280] hover:text-[#111827] hover:bg-[#f3f4f6] rounded-full transition-colors z-10"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="p-6 sm:p-8">
          <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[#111827] mb-2">
            Book a Consultation
          </h3>
          <p className={`${inter.className} text-[#6b7280] text-[13px] mb-6`}>
            Fill out the form below and our team will get back to you.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Name */}
            <div>
              <label className={`${inter.className} block text-[11px] font-bold text-[#6b7280] uppercase tracking-wider mb-1.5`}>Full Name</label>
              <input 
                type="text" 
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe" 
                className={`${inter.className} w-full bg-[#ffffff] border border-[#d1d5db] rounded-md px-3.5 py-2.5 text-sm text-[#111827] placeholder-[#9ca3af] focus:outline-none focus:border-[#96683f] focus:ring-1 focus:ring-[#96683f] transition-all`}
              />
            </div>

            {/* Email */}
            <div>
              <label className={`${inter.className} block text-[11px] font-bold text-[#6b7280] uppercase tracking-wider mb-1.5`}>Email</label>
              <input 
                type="email" 
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com" 
                className={`${inter.className} w-full bg-[#ffffff] border border-[#d1d5db] rounded-md px-3.5 py-2.5 text-sm text-[#111827] placeholder-[#9ca3af] focus:outline-none focus:border-[#96683f] focus:ring-1 focus:ring-[#96683f] transition-all`}
              />
            </div>

            {/* Phone with International Country Code */}
            <div>
              <label className={`${inter.className} block text-[11px] font-bold text-[#6b7280] uppercase tracking-wider mb-1.5`}>Phone</label>
              <div className="flex w-full">
                {/* Country Code Dropdown */}
                <div className="relative w-[100px] shrink-0">
                  <select 
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    className={`${inter.className} w-full h-full bg-gray-50 border border-r-0 border-[#d1d5db] rounded-l-md pl-2 pr-6 text-[13px] text-[#4b5563] appearance-none focus:outline-none cursor-pointer`}
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.dial}>
                        {c.flag} {c.dial}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-1 flex items-center pointer-events-none text-gray-500">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </div>
                </div>

                {/* Phone Number Input */}
                <input 
                  type="tel" 
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="50 123 4567" 
                  className={`${inter.className} w-full bg-[#ffffff] border border-[#d1d5db] rounded-r-md px-3.5 py-2.5 text-sm text-[#111827] placeholder-[#9ca3af] focus:outline-none focus:border-[#96683f] focus:ring-1 focus:ring-[#96683f] transition-all`}
                />
              </div>
            </div>

            {/* Property Type */}
            <div>
              <label className={`${inter.className} block text-[11px] font-bold text-[#6b7280] uppercase tracking-wider mb-1.5`}>Property Type</label>
              <div className="relative">
                <select 
                  name="propertyType"
                  value={formData.propertyType}
                  onChange={handleChange}
                  className={`${inter.className} w-full bg-[#ffffff] border border-[#d1d5db] rounded-md px-3.5 py-2.5 text-sm text-[#111827] appearance-none focus:outline-none focus:border-[#96683f] focus:ring-1 focus:ring-[#96683f] transition-all cursor-pointer`}
                >
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Townhouse">Townhouse</option>
                  <option value="Commercial">Commercial / Retail</option>
                </select>
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-[#6b7280]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className={`${inter.className} block text-[11px] font-bold text-[#6b7280] uppercase tracking-wider mb-1.5`}>Message</label>
              <textarea 
                name="message"
                rows="3"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us briefly about your property..." 
                className={`${inter.className} w-full bg-[#ffffff] border border-[#d1d5db] rounded-md px-3.5 py-2.5 text-sm text-[#111827] placeholder-[#9ca3af] focus:outline-none focus:border-[#96683f] focus:ring-1 focus:ring-[#96683f] transition-all resize-none`}
              />
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              disabled={status === "loading"}
              className={`w-full flex items-center justify-center h-[50px] mt-4 rounded-md bg-[#96683f] hover:bg-[#855b36] transition-all duration-300 ${inter.className} text-[13px] font-bold text-[#ffffff] uppercase tracking-widest disabled:opacity-70 disabled:cursor-not-allowed shadow-md hover:shadow-lg`}
            >
              {status === "loading" ? "Sending..." : "Request A Call"}
            </button>
            
            {/* Native Email Fallback Link */}
            {/* <div className="text-center mt-4">
              <p className={`${inter.className} text-[12px] text-[#6b7280]`}>
                Prefer email?{" "}
                <a 
                  href={`mailto:info@dubaihomes.com?subject=Consultation Request from ${formData.name || "Website"}&body=Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0APhone: ${formData.countryCode} ${formData.phone}%0D%0AProperty Type: ${formData.propertyType}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`}
                  className="text-[#96683f] font-semibold hover:underline transition-all"
                >
                  Send us a message directly
                </a>
              </p>
            </div> */}
          </form>
        </div>
      </div>
    </div>
  );
}