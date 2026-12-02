import React from "react";
import Link from "next/link";
import { Mail, MapPin, Mic, Heart, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = 2026;

  const links = [
    { name: "Home", path: "/" },
    { name: "About RJ Anshuman", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Portfolio & Work", path: "/work" },
    { name: "Visual Gallery", path: "/gallery" },
    { name: "Stories & Blogs", path: "/blog" },
    { name: "Contact & Booking", path: "/contact" },
  ];

  const services = [
    "Radio Hosting (92.7 BIG FM)",
    "Stage Anchoring & Sangeets",
    "Digital Content & Video Reels",
    "Blogging & Heritage Travel",
    "Brand Collaborations",
  ];

  return (
    <footer className="bg-[#171717] border-t border-white/10 pt-16 pb-12 text-[#D1D1D1]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">

        {/* Brand Block */}
        <div className="lg:col-span-4 space-y-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-[#FF5A1F] text-white flex items-center justify-center shadow-lg shadow-[#FF5A1F]/30 group-hover:scale-105 transition-transform">
              <Mic className="w-4.5 h-4.5" />
            </div>
            <span className="text-xl font-black tracking-wider text-white group-hover:text-[#FF5A1F] transition-colors">
              RJ ANSHUMAN
            </span>
          </Link>

          <p className="text-xs font-bold uppercase tracking-widest text-[#FF9F1C]">
            Radio Host • Anchor • Blogger • Creator • Storyteller
          </p>

          <p className="text-sm text-[#D1D1D1] leading-relaxed">
            &ldquo;A voice behind the mic, an energy on stage, and a storyteller beyond the airwaves.&rdquo; Bringing morning smiles to Udaipur on <strong className="text-white">92.7 BIG FM</strong> with <em>&ldquo;Big Chai with Anshuman&rdquo;</em>.
          </p>

          <div className="pt-2 flex items-center gap-3">
            <a
              href="https://www.instagram.com/rj.anshuman/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#222222] border border-white/10 hover:border-[#FF5A1F] hover:text-[#FF5A1F] text-xs font-bold text-white transition-all shadow-xs"
              aria-label="Instagram Profile"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <span>@rj.anshuman</span>
            </a>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF5A1F]/15 border border-[#FF5A1F]/30 text-[#FF9F1C] text-[11px] font-bold">
              <span className="w-2 h-2 rounded-full bg-[#FF5A1F] animate-pulse" />
              92.7 BIG FM
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-black text-white tracking-widest uppercase">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-sm">
            {links.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.path}
                  className="hover:text-[#FF5A1F] transition-colors text-[#D1D1D1] font-medium flex items-center gap-1 group"
                >
                  <span className="group-hover:translate-x-1 transition-transform">
                    {link.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services List */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-xs font-black text-white tracking-widest uppercase">
            Services & Expertise
          </h4>
          <ul className="space-y-2 text-sm text-[#D1D1D1]">
            {services.map((svc) => (
              <li key={svc} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] shrink-0" />
                <span className="text-xs font-medium">{svc}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-xs font-black text-white tracking-widest uppercase">
            Booking & Contact
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href="mailto:real.anshumanism@gmail.com"
                className="flex items-center gap-2.5 text-[#D1D1D1] hover:text-[#FF5A1F] transition-colors group break-all"
              >
                <div className="w-7 h-7 rounded-full bg-[#222222] border border-white/10 flex items-center justify-center text-[#FF5A1F] shadow-xs shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span className="font-semibold text-xs">real.anshumanism@gmail.com</span>
              </a>
            </li>
            <li className="flex items-center gap-2.5 text-[#D1D1D1]">
              <div className="w-7 h-7 rounded-full bg-[#222222] border border-white/10 flex items-center justify-center text-[#FF5A1F] shadow-xs shrink-0">
                <MapPin className="w-3.5 h-3.5" />
              </div>
              <span className="font-semibold text-xs">Udaipur, Rajasthan, India</span>
            </li>
          </ul>

          <div className="pt-2">
            <Link
              href="/contact#booking-form"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FF5A1F] hover:bg-[#e04810] text-white font-bold text-xs tracking-wider uppercase transition-colors shadow-sm"
            >
              Inquire Booking
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>

      {/* Copyright & Disclaimer Line */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#999999]">
        <p>© {currentYear} RJ Anshuman (Anshuman Dwivedi). All Rights Reserved.</p>
        <p className="flex items-center gap-1.5">
          <span>Broadcasting live from Lake City</span>
          <Heart className="w-3.5 h-3.5 text-[#FF5A1F] fill-[#FF5A1F] inline" />
          <span>on 92.7 BIG FM</span>
        </p>
      </div>
    </footer>
  );
}
