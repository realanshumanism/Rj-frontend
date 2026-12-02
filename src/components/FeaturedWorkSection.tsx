"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { workItemsData as defaultWork } from "@/data/work";
import { api, WorkRecord } from "@/lib/api";
import { isDynamicImageSrc } from "@/lib/imageUpload";

function resolveWorkImage(item: WorkRecord): string {
  if (typeof item.image === "string" && item.image.trim()) {
    return item.image;
  }
  if (item.image && typeof item.image === "object" && item.image.url?.trim()) {
    return item.image.url;
  }
  if (typeof item.imageUrl === "string" && item.imageUrl.trim()) {
    return item.imageUrl;
  }
  return "/images/gallery/radio/rj-studio.jpg";
}

export default function FeaturedWorkSection() {
  const [workItems, setWorkItems] = useState<WorkRecord[]>(defaultWork);

  useEffect(() => {
    let isMounted = true;

    const syncWork = async () => {
      const res = await api.work.getAll();
      if (isMounted && res.success && res.data) {
        setWorkItems(res.data);
      }
    };

    void syncWork();

    const handleDataUpdate = () => {
      void syncWork();
    };
    window.addEventListener("rj_data_updated", handleDataUpdate);
    return () => {
      isMounted = false;
      window.removeEventListener("rj_data_updated", handleDataUpdate);
    };
  }, []);

  const featured = workItems.slice(0, 3);

  return (
    <section className="py-24 bg-[#1F1F1F] text-white border-b border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <SectionHeading
            badge="Selected Work"
            title="From the Mic to the Stage"
            subtitle="Highlights from radio broadcasts, lakeside festivals, and heritage vlogs."
            align="left"
            theme="dark"
          />
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs tracking-wider font-bold text-[#FF5A1F] hover:text-[#FF9F1C] uppercase pb-2 border-b-2 border-[#FF5A1F]/30 hover:border-[#FF5A1F] transition-colors"
          >
            <span>View Full Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((work, idx) => {
            const imgSrc = resolveWorkImage(work);
            return (
              <Link
                key={work.id || work._id || `featured-work-${idx}`}
                href="/work"
                style={{ backgroundColor: "#222222", borderColor: "#333333" }}
                className="rounded-3xl overflow-hidden border shadow-lg hover:shadow-2xl hover:border-[#FF5A1F]/50 transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden" style={{ backgroundColor: "#171717" }}>
                  <Image
                    src={imgSrc}
                    alt={work.title}
                    fill
                    unoptimized={isDynamicImageSrc(imgSrc)}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#FF5A1F] text-white shadow-xs">
                      {work.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-2 flex-1" style={{ backgroundColor: "#222222" }}>
                  <h4 className="text-lg font-bold text-white group-hover:text-[#FF5A1F] transition-colors">
                    {work.title}
                  </h4>
                  <p className="text-xs text-[#D1D1D1] leading-relaxed line-clamp-3">
                    {work.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
