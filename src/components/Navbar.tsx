"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Radio, Mic } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleContactNavClick = (closeDrawer = false) => {
    if (closeDrawer) setIsOpen(false);
    if (pathname === "/contact") {
      if (window.location.hash || window.location.search) {
        window.history.replaceState(null, "", "/contact");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBookNavClick = (e: React.MouseEvent, closeDrawer = false) => {
    if (closeDrawer) setIsOpen(false);
    if (pathname === "/contact") {
      e.preventDefault();
      window.history.replaceState(null, "", "/contact#booking-form");
      window.dispatchEvent(new CustomEvent("rj_scroll_to_booking"));
    }
  };

  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
    { name: "SERVICES", path: "/services" },
    { name: "WORK", path: "/work" },
    { name: "GALLERY", path: "/gallery" },
    { name: "BLOG", path: "/blog" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled
          ? "bg-[#171717]/95 backdrop-blur-md border-b border-white/10 py-3.5 shadow-xl shadow-black/30"
          : "bg-[#171717]/80 backdrop-blur-sm border-b border-white/5 py-4.5"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-[#FF5A1F] text-white flex items-center justify-center shadow-lg shadow-[#FF5A1F]/30 group-hover:scale-105 transition-transform">
              <Mic className="w-4.5 h-4.5" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-black tracking-wider text-white group-hover:text-[#FF5A1F] transition-colors">
                RJ ANSHUMAN
              </span>
              <span className="text-[9px] font-bold tracking-widest text-[#FF9F1C] uppercase -mt-0.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] animate-pulse" />
                92.7 BIG FM • UDAIPUR
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.path || (link.path !== "/" && pathname.startsWith(link.path));
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={link.path === "/contact" ? () => handleContactNavClick(false) : undefined}
                  className={`text-xs tracking-widest font-bold transition-all duration-200 relative py-1.5 hover:text-[#FF5A1F] ${isActive ? "text-[#FF5A1F]" : "text-[#D1D1D1]"
                    }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FF5A1F] rounded-full shadow-[0_0_8px_#FF5A1F]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact#booking-form"
              onClick={(e) => handleBookNavClick(e, false)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF5A1F] hover:bg-[#e04810] text-white font-bold text-xs tracking-widest shadow-md shadow-[#FF5A1F]/30 hover:shadow-lg hover:shadow-[#FF5A1F]/40 transform hover:-translate-y-0.5 active:translate-y-0 transition-all uppercase"
            >
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              BOOK RJ ANSHUMAN
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-xl text-[#D1D1D1] hover:text-[#FF5A1F] hover:bg-[#222222] transition-colors focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {isOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#171717]/98 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-8 overflow-y-auto max-h-screen pb-12 transition-all duration-300 lg:hidden ${isOpen
          ? "opacity-100 pointer-events-auto translate-y-0"
          : "opacity-0 pointer-events-none -translate-y-4"
          }`}
      >
        <div className="pt-24 sm:pt-28 flex flex-col gap-3 sm:gap-4">
          <div className="text-xs font-bold uppercase tracking-widest text-[#FF9F1C] mb-2 flex items-center gap-2">
            <Mic className="w-3.5 h-3.5" />
            Navigation Menu
          </div>
          {navLinks.map((link) => {
            const isActive = pathname === link.path || (link.path !== "/" && pathname.startsWith(link.path));
            return (
              <Link
                key={link.name}
                href={link.path}
                onClick={() =>
                  link.path === "/contact" ? handleContactNavClick(true) : setIsOpen(false)
                }
                className={`text-lg sm:text-xl tracking-wider font-black transition-all flex items-center justify-between py-2.5 sm:py-3 border-b border-white/5 ${isActive ? "text-[#FF5A1F]" : "text-white hover:text-[#FF5A1F]"
                  }`}
              >
                <span>{link.name}</span>
                {isActive && <span className="w-2 h-2 rounded-full bg-[#FF5A1F]" />}
              </Link>
            );
          })}
        </div>

        <div className="pt-8 space-y-4 border-t border-white/10 mt-6">
          <Link
            href="/contact#booking-form"
            onClick={(e) => handleBookNavClick(e, true)}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#FF5A1F] text-white font-bold text-sm tracking-wider uppercase shadow-lg shadow-[#FF5A1F]/30 active:scale-95 transition-all min-h-[48px]"
          >
            <Radio className="w-4 h-4 animate-pulse" />
            BOOK RJ ANSHUMAN
          </Link>
          <p className="text-center text-xs text-[#D1D1D1]">
            Live on 92.7 BIG FM Udaipur • Available for Live Stage & Anchoring
          </p>
        </div>
      </div>
    </>
  );
}
