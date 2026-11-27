import React from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface ServiceCardProps {
  num: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  bullets?: string[];
  link?: string;
}

export default function ServiceCard({
  num,
  title,
  description,
  icon,
  bullets = [],
  link = "/contact?ref=service",
}: ServiceCardProps) {
  return (
    <div
      style={{ backgroundColor: "#222222", borderColor: "#333333" }}
      className="rounded-3xl p-8 border shadow-lg hover:shadow-2xl hover:border-[#FF5A1F]/60 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden h-full"
    >
      {/* Top subtle radio-orange bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF5A1F] to-[#FF9F1C] opacity-0 group-hover:opacity-100 transition-opacity" />

      <div>
        {/* Top bar with number and icon */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-3xl md:text-4xl font-black text-white/20 group-hover:text-[#FF5A1F]/40 transition-colors font-mono">
            {num}
          </span>
          <div
            style={{ backgroundColor: "#171717", borderColor: "#333333" }}
            className="w-12 h-12 rounded-2xl text-[#FF5A1F] flex items-center justify-center border group-hover:bg-[#FF5A1F] group-hover:text-white transition-all duration-300 shadow-md"
          >
            {icon}
          </div>
        </div>

        {/* Content */}
        <h3
          style={{ color: "#FFFFFF" }}
          className="text-xl md:text-2xl font-bold tracking-wide mb-3 group-hover:text-[#FF5A1F] transition-colors uppercase"
        >
          {title}
        </h3>
        <p style={{ color: "#D1D1D1" }} className="text-sm leading-relaxed mb-6 font-normal">
          {description}
        </p>

        {/* Bullet points */}
        {bullets.length > 0 && (
          <ul
            className="space-y-2.5 mb-8 border-t pt-4"
            style={{ borderColor: "#333333" }}
          >
            {bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-center gap-2.5 text-xs font-medium" style={{ color: "#B5B5B5" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] shrink-0" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Button */}
      <Link
        href={link}
        style={{ color: "#FF5A1F" }}
        className="inline-flex items-center gap-2 text-xs tracking-wider font-bold group-hover:text-[#FF9F1C] transition-colors uppercase self-start mt-2 pt-2 border-b border-transparent group-hover:border-[#FF5A1F]"
      >
        <span>Book Service</span>
        <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
      </Link>
    </div>
  );
}
