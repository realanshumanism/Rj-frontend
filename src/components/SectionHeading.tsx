import React from "react";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = "center",
  theme = "dark",
}: SectionHeadingProps) {
  const isLight = theme === "light";

  return (
    <div
      className={`space-y-3 mb-12 md:mb-16 ${
        align === "center" ? "text-center mx-auto max-w-3xl" : "text-left"
      }`}
    >
      {badge && (
        <span
          className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] md:text-xs tracking-widest font-bold uppercase shadow-2xs ${
            isLight
              ? "bg-[#222222] border border-[#333333] text-[#FF9F1C]"
              : "bg-[#222222] border border-[#333333] text-[#FF9F1C]"
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] animate-pulse" />
          {badge}
        </span>
      )}
      <h2
        className={`text-3xl md:text-5xl font-black tracking-tight uppercase ${
          isLight ? "text-white" : "text-white"
        }`}
      >
        {title}
      </h2>
      <div
        className={`h-1 w-20 bg-gradient-to-r from-[#FF5A1F] via-[#FF5A1F] to-[#FF9F1C] rounded-full mt-2.5 ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
      {subtitle && (
        <p
          className={`text-sm md:text-base leading-relaxed mt-4 max-w-2xl font-normal ${
            align === "center" ? "mx-auto" : ""
          } text-[#D1D1D1]`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
