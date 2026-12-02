"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, X, ArrowUpRight, MapPin } from "lucide-react";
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

export default function WorkGrid() {
  const [workItems, setWorkItems] = useState<WorkRecord[]>(defaultWork);
  const [selectedItem, setSelectedItem] = useState<WorkRecord | null>(null);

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

  return (
    <div className="space-y-12">
      {/* Portfolio Grid */}
      {workItems.length === 0 ? (
        <div className="text-center py-20 text-[#B5B5B5] text-sm tracking-wider uppercase font-bold border border-dashed border-[#333333] rounded-3xl bg-[#222222] p-8">
          No portfolio work items published yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {workItems.map((item, idx) => {
            const itemKey = item.id || item._id || `work-${idx}`;
            const imageSrc = resolveWorkImage(item);

            return (
              <div
                key={itemKey}
                onClick={() => setSelectedItem(item)}
                style={{
                  backgroundColor: "#222222",
                  borderColor: "#333333",
                }}
                className="rounded-3xl overflow-hidden border shadow-xl hover:shadow-2xl hover:border-[#FF5A1F]/60 transition-all duration-300 group cursor-pointer flex flex-col justify-between"
              >
                {/* Card Image */}
                <div
                  className="relative aspect-[4/3] w-full overflow-hidden"
                  style={{ backgroundColor: "#171717" }}
                >
                  <Image
                    src={imageSrc}
                    alt={item.title}
                    fill
                    unoptimized={isDynamicImageSrc(imageSrc)}
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors" />

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span
                      style={{ backgroundColor: "#FF5A1F", color: "#FFFFFF" }}
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shadow-md"
                    >
                      {item.category}
                    </span>
                    {item.hasVideo && (
                      <span
                        style={{ backgroundColor: "#171717", borderColor: "#333333" }}
                        className="p-1 rounded-full text-[#FF5A1F] shadow-sm border"
                      >
                        <Play className="w-3 h-3 fill-[#FF5A1F] stroke-none" />
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Content (Guaranteed Dark Theme) */}
                <div
                  className="p-6 flex-1 flex flex-col justify-between space-y-3"
                  style={{ backgroundColor: "#222222" }}
                >
                  <div>
                    <h4
                      style={{ color: "#FFFFFF" }}
                      className="text-lg font-bold group-hover:text-[#FF5A1F] transition-colors leading-snug"
                    >
                      {item.title}
                    </h4>
                    <p
                      style={{ color: "#D1D1D1" }}
                      className="text-xs leading-relaxed mt-2 line-clamp-2"
                    >
                      {item.description}
                    </p>
                  </div>

                  <div
                    className="pt-3 border-t flex items-center justify-between text-xs font-bold uppercase tracking-wider"
                    style={{ borderColor: "#333333" }}
                  >
                    <span
                      style={{ color: "#A3A3A3" }}
                      className="font-medium flex items-center gap-1"
                    >
                      <MapPin className="w-3 h-3 text-[#FF9F1C]" />
                      {item.location || "Udaipur"}
                    </span>
                    <span
                      style={{ color: "#FF5A1F" }}
                      className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                    >
                      View Details <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Details Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedItem(null)}
        >
          <div
            style={{ backgroundColor: "#171717", borderColor: "#333333" }}
            className="text-white max-w-2xl w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border flex flex-col max-h-[92vh] animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Image */}
            <div className="relative h-48 sm:h-56 md:h-64 w-full bg-black shrink-0">
              {(() => {
                const detailSrc = resolveWorkImage(selectedItem);
                return (
                  <Image
                    src={detailSrc}
                    alt={selectedItem.title}
                    fill
                    unoptimized={isDynamicImageSrc(detailSrc)}
                    className="object-cover"
                  />
                );
              })()}
              <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-black/40 to-transparent" />

              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-3 sm:top-4 right-3 sm:right-4 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/70 hover:bg-[#FF5A1F] text-white flex items-center justify-center transition-colors border border-white/20 cursor-pointer"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <div className="absolute bottom-3 sm:bottom-4 left-4 sm:left-6 right-4 sm:right-6">
                <span
                  style={{ backgroundColor: "#FF5A1F", color: "#FFFFFF" }}
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm"
                >
                  {selectedItem.category}
                </span>
                <h3 className="text-lg sm:text-2xl font-black mt-1 sm:mt-2 text-white line-clamp-2">
                  {selectedItem.title}
                </h3>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6 overflow-y-auto flex-1">
              {selectedItem.location && (
                <div
                  style={{ color: "#FF9F1C" }}
                  className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Location: {selectedItem.location}
                </div>
              )}

              <p style={{ color: "#D1D1D1" }} className="text-xs sm:text-sm leading-relaxed">
                {selectedItem.details || selectedItem.description}
              </p>

              <div
                style={{ backgroundColor: "#222222", borderColor: "#333333" }}
                className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border text-xs text-[#B5B5B5] space-y-1"
              >
                <span className="font-bold text-white block uppercase tracking-wider">Key Note</span>
                <span>All event anchoring and radio segments are conducted live with active audience participation and on-stage improvisation.</span>
              </div>

              <div
                className="pt-4 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 border-t"
                style={{ borderColor: "#333333" }}
              >
                <Link
                  href="/contact#booking-form"
                  className="px-6 py-3 rounded-full bg-[#FF5A1F] hover:bg-[#e04a13] text-white font-bold text-xs uppercase tracking-wider text-center transition-all shadow-md shadow-[#FF5A1F]/30"
                >
                  Book RJ Anshuman
                </Link>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="text-xs font-bold text-[#A3A3A3] hover:text-white uppercase tracking-wider text-center py-2 cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
