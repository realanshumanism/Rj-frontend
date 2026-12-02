"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin,
  Eye,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import { isDynamicImageSrc } from "@/lib/imageUpload";
import Footer from "@/components/Footer";
import { galleryItems as defaultGallery } from "@/data/gallery";
import { api, GalleryRecord } from "@/lib/api";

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
  return "/cultural.jpg";
}

export default function GalleryPage() {
  const [gallery, setGallery] = useState<GalleryRecord[]>(defaultGallery);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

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

  const categories: string[] = [
    "All",
    "Radio Studio",
    "Events",
    "Celebrity Moments",
    "Content Creation",
    "Travel",
    "Behind The Scenes (BTS)",
  ];

  const filteredItems = gallery.filter((item) => {
    if (activeCategory === "All") return true;
    return item.category.toLowerCase() === activeCategory.toLowerCase();
  });

  const handlePrev = useCallback(() => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((prevIndex) =>
      prevIndex === null ? null : (prevIndex - 1 + filteredItems.length) % filteredItems.length
    );
  }, [selectedPhotoIndex, filteredItems.length]);

  const handleNext = useCallback(() => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((prevIndex) =>
      prevIndex === null ? null : (prevIndex + 1) % filteredItems.length
    );
  }, [selectedPhotoIndex, filteredItems.length]);

  const handleClose = useCallback(() => {
    setSelectedPhotoIndex(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhotoIndex === null) return;
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "Escape") handleClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhotoIndex, handlePrev, handleNext, handleClose]);

  const currentPhoto = selectedPhotoIndex !== null ? filteredItems[selectedPhotoIndex] : null;

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#171717] text-white">
        {/* ================================================== */}
        {/* HERO HEADER (DARK CHARCOAL)                        */}
        {/* ================================================== */}
        <section className="bg-[#171717] text-white pt-28 sm:pt-36 pb-14 sm:pb-20 border-b border-[#2A2A2A] relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
            <div className="w-[800px] h-[300px] bg-[radial-gradient(ellipse_at_center,_#FF5A1F_0%,_transparent_70%)]" />
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-4 relative z-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#222222] border border-[#333333] text-[#FF5A1F] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#FF9F1C]" />
              Visual Archive & Moments
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight">
              Moments in Focus
            </h1>
            <p className="text-[#D1D1D1] text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
              A curated visual gallery capturing radio studio broadcasts, festival mainstages, celebrity interviews, and Rajasthan travel diaries.
            </p>
            <div className="flex items-center justify-center gap-1.5 pt-2">
              <span className="w-8 h-1 bg-[#FF5A1F] rounded-full" />
              <span className="w-3 h-1 bg-[#FF9F1C] rounded-full" />
              <span className="w-1.5 h-1 bg-white/40 rounded-full" />
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* CATEGORY FILTERS & GALLERY (DARK CANVAS)           */}
        {/* ================================================== */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 md:gap-3 mb-10 md:mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedPhotoIndex(null);
                }}
                className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${activeCategory === category
                  ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
                  : "bg-[#222222] text-[#D1D1D1] hover:text-white hover:bg-[#2A2A2A] border border-[#333333]"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Masonry Image Grid */}
          {filteredItems.length === 0 ? (
            <div className="text-center py-20 text-[#B5B5B5] text-sm tracking-wider uppercase font-bold border border-dashed border-[#333333] rounded-3xl bg-[#222222] p-8">
              No photos found in this category.
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {filteredItems.map((item, index) => {
                const aspectClass = item.featured ? "aspect-[3/4]" : "aspect-[4/3]";
                const itemKey = item.id || item._id || `gallery-${index}`;
                const imageSrc = resolveGalleryImage(item);

                return (
                  <motion.div
                    key={itemKey}
                    layoutId={`gallery-card-${itemKey}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
                    className="break-inside-avoid"
                  >
                    <div
                      onClick={() => setSelectedPhotoIndex(index)}
                      style={{ backgroundColor: "#222222", borderColor: "#333333" }}
                      className={`group relative overflow-hidden rounded-2xl border shadow-md cursor-pointer transition-all duration-300 hover:shadow-2xl hover:border-[#FF5A1F]/60 ${aspectClass}`}
                    >
                      <Image
                        src={imageSrc}
                        alt={item.title || "Gallery Photograph"}
                        fill
                        unoptimized={isDynamicImageSrc(imageSrc)}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        priority={index < 3}
                      />

                      {/* Ambient Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/90 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

                      {/* Category Label */}
                      <div className="absolute top-3 left-3 z-10">
                        <span className="px-2.5 py-1 rounded-md bg-[#171717]/90 backdrop-blur-xs text-[10px] font-black tracking-wider text-white uppercase border border-[#333333]">
                          {item.category}
                        </span>
                      </div>

                      {/* Hover Info */}
                      <div className="absolute inset-x-0 bottom-0 z-10 p-5 translate-y-2 group-hover:translate-y-0 transition-all duration-300 text-white space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[#FF9F1C] text-[10px] font-bold uppercase tracking-wider">
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Full Photo</span>
                        </div>
                        <h4 className="text-lg font-bold tracking-tight leading-snug text-white">
                          {item.title}
                        </h4>

                        {(item.location || item.date) && (
                          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[#D1D1D1] pt-1">
                            {item.location && (
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-[#FF5A1F]" />
                                {item.location}
                              </span>
                            )}
                            {item.date && (
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3 text-[#FF5A1F]" />
                                {new Date(item.date).toLocaleDateString("en-US", {
                                  year: "numeric",
                                  month: "short",
                                })}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* ================================================== */}
        {/* LIGHTBOX MODAL (CINEMATIC DARK CHARCOAL)           */}
        {/* ================================================== */}
        <AnimatePresence>
          {selectedPhotoIndex !== null && currentPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex flex-col justify-between bg-[#171717]/95 backdrop-blur-md p-4 md:p-8"
              onClick={handleClose}
            >
              {/* Top Controls */}
              <div
                className="flex justify-between items-center z-50 max-w-6xl mx-auto w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <span className="px-3 py-1 rounded-full bg-[#222222] border border-[#333333] text-white text-xs font-mono">
                  {selectedPhotoIndex + 1} / {filteredItems.length}
                </span>

                <button
                  onClick={handleClose}
                  className="w-10 h-10 rounded-full bg-[#222222] border border-[#333333] hover:bg-[#FF5A1F] text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close Lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Middle Image & Controls */}
              <div
                className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={handlePrev}
                  className="absolute left-2 md:left-8 z-50 w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#222222]/80 hover:bg-[#FF5A1F] text-white flex items-center justify-center transition-colors border border-[#333333] cursor-pointer"
                  aria-label="Previous Photo"
                >
                  <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                </button>

                <div className="relative w-full h-full max-w-5xl max-h-[65vh] sm:max-h-[72vh] aspect-[16/10]">
                  {(() => {
                    const lightboxSrc = resolveGalleryImage(currentPhoto);
                    return (
                      <Image
                        src={lightboxSrc}
                        alt={currentPhoto.title || "Gallery Photo"}
                        fill
                        unoptimized={isDynamicImageSrc(lightboxSrc)}
                        className="object-contain"
                        priority
                      />
                    );
                  })()}
                </div>

                <button
                  onClick={handleNext}
                  className="absolute right-2 md:right-8 z-50 w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#222222]/80 hover:bg-[#FF5A1F] text-white flex items-center justify-center transition-colors border border-[#333333] cursor-pointer"
                  aria-label="Next Photo"
                >
                  <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              </div>

              {/* Bottom Metadata Panel */}
              <div
                className="max-w-3xl mx-auto w-full text-center space-y-2 text-white"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FF5A1F] text-white text-[10px] font-bold uppercase tracking-wider">
                    {currentPhoto.category}
                  </span>
                  {currentPhoto.location && (
                    <span className="text-xs text-[#D1D1D1] flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#FF9F1C]" />
                      {currentPhoto.location}
                    </span>
                  )}
                </div>

                <h3 className="text-xl md:text-2xl font-black text-white">
                  {currentPhoto.title}
                </h3>

                {currentPhoto.description && (
                  <p className="text-xs md:text-sm text-[#D1D1D1] max-w-xl mx-auto leading-relaxed">
                    {currentPhoto.description}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </>
  );
}
