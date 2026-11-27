"use client";

import React from "react";
import Image from "next/image";
import { Heart, MessageCircle, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

export default function InstagramShowcase() {
  const instagramPosts = [
    {
      id: "ig-1",
      image: "/rj.jpg",
      caption: "Morning studio vibes at 92.7 BIG FM! Bringing Udaipur all the smiles on Big Chai 🎙️☕",
      likes: "1,420",
      comments: "84",
    },
    {
      id: "ig-2",
      image: "/cultural.jpg",
      caption: "Anchoring the Lakeside Cultural Festival! Energy by Fateh Sagar was unbelievable tonight ✨",
      likes: "2,310",
      comments: "142",
    },
    {
      id: "ig-3",
      image: "/celebrity.jpg",
      caption: "Candid moments with visiting stars in Udaipur. Great conversations and laughter behind the scenes! 🎬",
      likes: "3,150",
      comments: "198",
    },
    {
      id: "ig-4",
      image: "/Kumbalgarh.jpg",
      caption: "Walking the Great Wall of Mewar. Rajasthan's history always leaves you speechless 🏰",
      likes: "2,840",
      comments: "115",
    },
  ];

  return (
    <section
      className="py-24 border-b"
      style={{ backgroundColor: "#171717", borderColor: "#2A2A2A" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-12">
        <SectionHeading
          badge="Social Feed"
          title="Follow The Journey on Instagram"
          subtitle="Glimpses into early morning radio sessions, high-energy stage moments, and travel diaries across Rajasthan."
          theme="dark"
        />

        <div className="flex items-center justify-center gap-2 -mt-6">
          <span className="text-sm font-black text-[#FF5A1F] tracking-wider">
            @rj.anshuman
          </span>
          <span style={{ color: "#D1D1D1" }} className="text-xs">• Udaipur, Rajasthan</span>
        </div>

        {/* Instagram Post Grids */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              href="https://www.instagram.com/rj.anshuman/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: "#222222", borderColor: "#333333" }}
              className="rounded-3xl overflow-hidden border shadow-lg hover:shadow-2xl hover:border-[#FF5A1F]/50 transition-all duration-300 group flex flex-col"
            >
              <div
                className="relative aspect-square w-full overflow-hidden"
                style={{ backgroundColor: "#171717" }}
              >
                <Image
                  src={post.image}
                  alt={post.caption}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-[#171717]/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-white text-sm font-bold">
                  <span className="flex items-center gap-1.5">
                    <Heart className="w-4 h-4 fill-[#FF5A1F] text-[#FF5A1F]" />
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MessageCircle className="w-4 h-4 fill-white text-white" />
                    {post.comments}
                  </span>
                </div>

                <div className="absolute top-3 right-3 p-1.5 rounded-full bg-black/70 backdrop-blur-xs text-white border border-white/10">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </div>
              </div>

              {/* Caption Preview */}
              <div
                className="p-5 text-left flex-1 flex flex-col justify-between"
                style={{ backgroundColor: "#222222" }}
              >
                <p style={{ color: "#D1D1D1" }} className="text-xs line-clamp-2 leading-relaxed">
                  {post.caption}
                </p>
                <div
                  className="pt-3 border-t flex items-center justify-between text-[11px] font-bold uppercase tracking-wider"
                  style={{ borderColor: "#333333", color: "#FF5A1F" }}
                >
                  <span>View on Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Instagram CTA Button */}
        <div className="pt-4">
          <a
            href="https://www.instagram.com/rj.anshuman/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#FF5A1F] hover:bg-[#e04810] text-white font-bold text-xs tracking-widest uppercase transition-all shadow-lg shadow-[#FF5A1F]/30 transform hover:-translate-y-0.5"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            Follow @rj.anshuman on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
