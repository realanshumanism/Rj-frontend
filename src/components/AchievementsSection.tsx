"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import { achievementsData as defaultAchievements } from "@/data/achievements";
import { AchievementRecord, api, getLocalCollection } from "@/lib/api";
import SectionHeading from "@/components/SectionHeading";

export default function AchievementsSection() {
  const [achievements, setAchievements] = useState<AchievementRecord[]>(defaultAchievements);

  useEffect(() => {
    let isMounted = true;

    const syncAchievements = async () => {
      await Promise.resolve();
      if (!isMounted) return;
      const local = getLocalCollection<AchievementRecord>("achievements", defaultAchievements);
      if (local) {
        setAchievements(local);
      }

      const res = await api.achievements.getAll();
      if (isMounted && res.data) {
        setAchievements(res.data);
      }
    };

    void syncAchievements();

    const handleDataUpdate = () => {
      void syncAchievements();
    };
    window.addEventListener("rj_data_updated", handleDataUpdate);
    return () => {
      isMounted = false;
      window.removeEventListener("rj_data_updated", handleDataUpdate);
    };
  }, []);
  const stats = [
    { label: "Prime Radio Station", val: "92.7 BIG FM", sub: "Daily Morning Host" },
    { label: "Live Stage Events", val: "100+", sub: "Concerts, Galas & Sangeets" },
    { label: "City & Cultural Pride", val: "Udaipur", sub: "Southern Rajasthan Voice" },
    { label: "Broadcasting Core", val: "Big Chai", sub: "Flagship Morning Show" },
  ];

  return (
    <section className="py-24 bg-[#171717] border-y border-white/10 relative text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading
          badge="Milestones & Recognition"
          title="Career Highlights & Achievements"
          subtitle="A verified record of key radio broadcasting milestones, notable stage hostings, and regional impact."
          theme="dark"
        />

        {/* Highlight Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-[#222222] rounded-2xl p-6 border border-white/10 text-center space-y-1 hover:border-[#FF5A1F]/40 transition-colors shadow-lg shadow-black/20"
            >
              <div className="text-2xl md:text-3xl font-black text-white tracking-tight">
                {stat.val}
              </div>
              <div className="text-xs font-bold text-[#FF5A1F] uppercase tracking-wider">
                {stat.label}
              </div>
              <div className="text-[11px] text-[#D1D1D1] font-medium">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Milestone Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, idx) => (
            <div
              key={item.id || item._id || `achieve-${idx}`}
              className="bg-[#222222] rounded-2xl p-6 md:p-8 border border-white/10 shadow-lg hover:border-[#FF5A1F]/50 hover:shadow-xl hover:shadow-[#FF5A1F]/10 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#FF5A1F]/15 border border-[#FF5A1F]/30 text-[#FF9F1C]">
                    {item.badge}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#D1D1D1]">
                    {item.year}
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-white group-hover:text-[#FF5A1F] transition-colors leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs font-bold text-[#FF9F1C]">
                    {item.organization}
                  </p>
                </div>

                <p className="text-xs md:text-sm text-[#D1D1D1] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-white/10 flex items-center gap-1.5 text-xs text-[#FF5A1F] font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Career Highlight</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
