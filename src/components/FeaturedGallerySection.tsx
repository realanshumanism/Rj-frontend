"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { galleryItems as defaultGallery } from "@/data/gallery";
import { api, GalleryRecord } from "@/lib/api";
import { isDynamicImageSrc } from "@/lib/imageUpload";

function resolveGalleryImage(item: GalleryRecord): string {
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

export default function FeaturedGallerySection() {
  const [gallery, setGallery] = useState<GalleryRecord[]>(defaultGallery);

  useEffect(() => {
    let isMounted = true;

    const syncGallery = async () => {
      const res = await api.gallery.getAll();
      if (isMounted && res.success && res.data) {
        setGallery(res.data);
      }
    };

    void syncGallery();

    const handleDataUpdate = () => {
      void syncGallery();
    };
    window.addEventListener("rj_data_updated", handleDataUpdate);
    return () => {
      isMounted = false;
      window.removeEventListener("rj_data_updated", handleDataUpdate);
    };
  }, []);

  const featuredPhotos = gallery.slice(0, 4);

  return (
    <section className="py-24 bg-[#1F1F1F] text-white border-b border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <SectionHeading
            badge="Visual Moments"
            title="Moments in Focus"
            subtitle="Capturing the spirit of radio broadcasts, live festival audiences, and travel."
            align="left"
            theme="dark"
          />
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-xs tracking-wider font-bold text-[#FF5A1F] hover:text-[#FF9F1C] uppercase pb-2 border-b-2 border-[#FF5A1F]/30 hover:border-[#FF5A1F] transition-colors"
          >
            <span>Browse Full Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featuredPhotos.map((item, idx) => {
            const imgSrc = resolveGalleryImage(item);
            return (
              <Link
                key={item.id || item._id || `featured-gallery-${idx}`}
                href="/gallery"
                style={{ backgroundColor: "#222222", borderColor: "#333333" }}
                className="group relative aspect-square rounded-3xl overflow-hidden border shadow-md hover:shadow-xl hover:border-[#FF5A1F]/50 transition-all"
              >
                <Image
                  src={imgSrc}
                  alt={item.title || "Gallery Moment"}
                  fill
                  unoptimized={isDynamicImageSrc(imgSrc)}
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-white">
                  <span className="text-[10px] font-bold uppercase text-[#FF9F1C]">
                    {item.category}
                  </span>
                  <h5 className="text-sm font-bold truncate">
                    {item.title}
                  </h5>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
