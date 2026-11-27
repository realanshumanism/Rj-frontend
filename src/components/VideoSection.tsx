"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Play, Clock, ArrowUpRight } from "lucide-react";
import { videoItems as defaultVideos } from "@/data/videos";
import { api, getLocalCollection, VideoRecord } from "@/lib/api";
import VideoModal from "@/components/VideoModal";
import SectionHeading from "@/components/SectionHeading";

function resolveVideoThumbnail(video: VideoRecord): string {
  if (typeof video.thumbnail === "string" && video.thumbnail.trim()) {
    return video.thumbnail;
  }
  if (video.thumbnail && typeof video.thumbnail === "object" && video.thumbnail.url?.trim()) {
    return video.thumbnail.url;
  }
  if (typeof video.thumbnailUrl === "string" && video.thumbnailUrl.trim()) {
    return video.thumbnailUrl;
  }
  return "/cultural.jpg";
}

export default function VideoSection() {
  const [videos, setVideos] = useState<VideoRecord[]>(defaultVideos);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [selectedVideo, setSelectedVideo] = useState<VideoRecord | null>(null);

  useEffect(() => {
    let isMounted = true;

    const syncVideos = async () => {
      await Promise.resolve();
      if (!isMounted) return;
      const local = getLocalCollection<VideoRecord>("videos", defaultVideos);
      if (local) {
        setVideos(local);
      }

      const res = await api.videos.getAll();
      if (isMounted && res.data) {
        setVideos(res.data);
      }
    };

    void syncVideos();

    const handleDataUpdate = () => {
      void syncVideos();
    };
    window.addEventListener("rj_data_updated", handleDataUpdate);
    return () => {
      isMounted = false;
      window.removeEventListener("rj_data_updated", handleDataUpdate);
    };
  }, []);

  const categories = [
    "ALL",
    "Radio Shows",
    "Event Hosting",
    "Celebrity Interactions",
    "Behind The Scenes",
    "Travel Videos",
  ];

  const filteredVideos =
    activeCategory === "ALL"
      ? videos
      : videos.filter((vid) => vid.category === activeCategory);

  return (
    <section
      className="py-24 border-b relative overflow-hidden"
      style={{ backgroundColor: "#171717", borderColor: "#2A2A2A" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading
          badge="Video & Reels"
          title="Moments on Stage & In Studio"
          subtitle="Explore high-energy stage performances, morning radio reels, and celebrity interactions captured on camera."
          theme="dark"
        />

        {/* Category Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  backgroundColor: isActive ? "#FF5A1F" : "#222222",
                  color: isActive ? "#FFFFFF" : "#D1D1D1",
                  borderColor: isActive ? "#FF5A1F" : "#333333",
                }}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer border ${isActive
                  ? "shadow-md shadow-[#FF5A1F]/30"
                  : "hover:text-white hover:border-[#FF5A1F]/50"
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredVideos.map((video, idx) => {
            const videoKey = video.id || video._id || `vid-${idx}`;
            const thumbnailSrc = resolveVideoThumbnail(video);

            return (
              <div
                key={videoKey}
                onClick={() => setSelectedVideo(video)}
                style={{ backgroundColor: "#222222", borderColor: "#333333" }}
                className="rounded-3xl overflow-hidden border shadow-lg hover:shadow-2xl hover:border-[#FF5A1F]/50 transition-all duration-300 group cursor-pointer flex flex-col justify-between"
              >
                {/* Thumbnail Container */}
                <div
                  className="relative aspect-video w-full overflow-hidden"
                  style={{ backgroundColor: "#171717" }}
                >
                  <Image
                    src={thumbnailSrc}
                    alt={video.title || "Video Showcase"}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

                {/* Category & Duration Badges */}
                <div className="absolute top-3 left-3">
                  <span
                    style={{ backgroundColor: "rgba(23, 23, 23, 0.9)", color: "#FF9F1C" }}
                    className="px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider backdrop-blur-xs border border-white/10"
                  >
                    {video.category}
                  </span>
                </div>

                <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/80 text-white text-[11px] font-mono border border-white/10">
                  <Clock className="w-3 h-3 text-[#FF5A1F]" />
                  <span>{video.duration}</span>
                </div>

                {/* Centered Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#FF5A1F]/90 text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform group-hover:bg-[#FF5A1F]">
                    <Play className="w-6 h-6 fill-white stroke-none translate-x-0.5" />
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div
                className="p-6 flex-1 flex flex-col justify-between space-y-3"
                style={{ backgroundColor: "#222222" }}
              >
                <div>
                  <h4
                    style={{ color: "#FFFFFF" }}
                    className="text-base md:text-lg font-bold tracking-tight leading-snug group-hover:text-[#FF5A1F] transition-colors"
                  >
                    {video.title}
                  </h4>
                  <p style={{ color: "#D1D1D1" }} className="text-xs leading-relaxed mt-2 line-clamp-2">
                    {video.description}
                  </p>
                </div>

                <div
                  className="pt-3 border-t flex items-center justify-between text-xs font-medium"
                  style={{ borderColor: "#333333", color: "#B5B5B5" }}
                >
                  <span>{video.location}</span>
                  <span style={{ color: "#FF5A1F" }} className="font-bold group-hover:underline inline-flex items-center gap-1">
                    Watch Reel <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
        </div>
      </div>

      {/* Video Modal Popup */}
      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </section>
  );
}
