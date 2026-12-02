"use client";

import React, { useState, useEffect } from "react";
import SectionHeading from "@/components/SectionHeading";
import { workItemsData as defaultWork } from "@/data/work";
import { achievementsData as defaultAchievements } from "@/data/achievements";
import { AchievementRecord, api, WorkRecord } from "@/lib/api";

export default function AboutDynamicSections() {
  const [workItems, setWorkItems] = useState<WorkRecord[]>(defaultWork);
  const [achievements, setAchievements] = useState<AchievementRecord[]>(defaultAchievements);

  useEffect(() => {
    let isMounted = true;

    const syncAll = async () => {
      const [wRes, aRes] = await Promise.all([api.work.getAll(), api.achievements.getAll()]);
      if (!isMounted) return;
      if (wRes.success && wRes.data) setWorkItems(wRes.data);
      if (aRes.success && aRes.data) setAchievements(aRes.data);
    };

    void syncAll();

    const handleDataUpdate = () => {
      void syncAll();
    };
    window.addEventListener("rj_data_updated", handleDataUpdate);
    return () => {
      isMounted = false;
      window.removeEventListener("rj_data_updated", handleDataUpdate);
    };
  }, []);

  return (
    <>
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading badge="Selected Work" title="Major Campaigns & Projects" />
          <div className="grid gap-4 md:grid-cols-2">
            {workItems.map((project, idx) => (
              <article
                key={project.id || project._id || `about-work-${idx}`}
                className="rounded-2xl border border-[#333333] bg-[#222222] p-6"
              >
                <span className="text-[10px] font-black uppercase tracking-wider text-[#FF9F1C]">
                  {project.category}
                </span>
                <h3 className="mt-1 text-base font-black leading-relaxed text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#D1D1D1]">
                  {project.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#2A2A2A] bg-[#1F1F1F] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading badge="Recognition" title="Awards & Recognition" />
          <div className="space-y-4">
            {achievements.map((award, idx) => (
              <article
                key={award.id || award._id || `about-award-${idx}`}
                className="rounded-2xl border border-[#333333] bg-[#222222] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-black text-white">
                    {award.title} {award.year ? `(${award.year})` : ""}
                  </h3>
                  {award.badge && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#FF5A1F]/15 text-[#FF9F1C] border border-[#FF5A1F]/30">
                      {award.badge}
                    </span>
                  )}
                </div>
                {award.organization && (
                  <p className="mt-1 text-xs font-semibold text-[#FF9F1C]">{award.organization}</p>
                )}
                <p className="mt-1 text-sm leading-7 text-[#D1D1D1]">
                  {award.description}
                </p>
              </article>
            ))}
            <p className="rounded-2xl border border-[#333333] bg-[#222222] p-5 text-sm leading-7 text-[#D1D1D1] sm:p-6">
              Appreciated for contributions to special campaigns and awareness initiatives associated with organisations including the Election Commission of India (ECI) and UNICEF.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
