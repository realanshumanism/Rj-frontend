"use client";

import React, { useEffect } from "react";
import { X, MapPin, Calendar, Eye, Radio } from "lucide-react";
import { VideoRecord } from "@/lib/api";

interface VideoModalProps {
  video: VideoRecord | null;
  onClose: () => void;
}

function resolveVideoPoster(video: VideoRecord): string | undefined {
  if (typeof video.thumbnail === "string" && video.thumbnail.trim()) {
    return video.thumbnail;
  }
  if (video.thumbnail && typeof video.thumbnail === "object" && video.thumbnail.url?.trim()) {
    return video.thumbnail.url;
  }
  if (typeof video.thumbnailUrl === "string" && video.thumbnailUrl.trim()) {
    return video.thumbnailUrl;
  }
  return undefined;
}

export default function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!video) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div
        className="relative w-full max-w-4xl bg-[#171717] rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-black/60 hover:bg-[#FF5A1F] text-white flex items-center justify-center transition-colors border border-white/10 cursor-pointer"
          aria-label="Close Video Player"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video Player Area */}
        <div className="relative aspect-video w-full bg-black flex items-center justify-center">
          {video.videoUrl && video.videoUrl.trim() ? (
            <video
              src={video.videoUrl}
              controls
              autoPlay
              playsInline
              poster={resolveVideoPoster(video)}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="text-[#D1D1D1] text-center p-8">
              <Radio className="w-12 h-12 mx-auto text-[#FF5A1F] mb-2 animate-pulse" />
              <p className="text-white font-bold">Video Showcase Preview</p>
              <p className="text-xs text-[#D1D1D1] mt-1">Video stream placeholder ready for production host link</p>
            </div>
          )}
        </div>

        {/* Video Details Info */}
        <div className="p-6 md:p-8 bg-[#171717] text-white space-y-3 overflow-y-auto">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#FF5A1F] text-white">
              {video.category}
            </span>
            {video.location && (
              <span className="flex items-center gap-1 text-xs text-[#D1D1D1]">
                <MapPin className="w-3 h-3 text-[#FF9F1C]" />
                {video.location}
              </span>
            )}
            {video.date && (
              <span className="flex items-center gap-1 text-xs text-[#D1D1D1]">
                <Calendar className="w-3 h-3 text-[#FF9F1C]" />
                {video.date}
              </span>
            )}
            {video.views && (
              <span className="flex items-center gap-1 text-xs text-[#D1D1D1] ml-auto">
                <Eye className="w-3 h-3 text-[#FF9F1C]" />
                {video.views} Views
              </span>
            )}
          </div>

          <h3 className="text-xl md:text-2xl font-black text-white tracking-tight">
            {video.title}
          </h3>

          <p className="text-[#D1D1D1] text-sm leading-relaxed">
            {video.description}
          </p>

          <div className="pt-3 border-t border-white/10 flex justify-between items-center text-xs text-stone-400">
            <span>RJ Anshuman Official Visual Channel</span>
            <span className="text-[#FF9F1C] font-bold uppercase tracking-wider">92.7 BIG FM & Stage Archive</span>
          </div>
        </div>
      </div>
    </div>
  );
}
