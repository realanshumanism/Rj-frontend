"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, X, ArrowUpRight, MapPin } from "lucide-react";

interface WorkItem {
  id: number;
  title: string;
  category: "RADIO" | "EVENTS" | "CELEBRITY" | "CONTENT" | "TRAVEL";
  description: string;
  image: string;
  details?: string;
  hasVideo?: boolean;
  location?: string;
}

export default function WorkGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [selectedItem, setSelectedItem] = useState<WorkItem | null>(null);

  const categories = ["ALL", "RADIO", "EVENTS", "CELEBRITY", "CONTENT", "TRAVEL"];

  const workItems: WorkItem[] = [
    {
      id: 1,
      title: "Big Chai Morning Broadcast on 92.7 BIG FM",
      category: "RADIO",
      description: "Hosting Udaipur's premier morning radio show, connecting daily with listeners through news, positivity, and conversation.",
      image: "/images/gallery/radio/rj-studio.jpg",
      location: "92.7 BIG FM Studio, Udaipur",
      details: "Our daily morning broadcast features local city updates, listener calls, celebrity interviews, and music curation. It focuses heavily on building Udaipur-centric storytelling that keeps the city engaged during morning hours.",
    },
    {
      id: 2,
      title: "Udaipur Lakeside Cultural Festival Stage Anchoring",
      category: "EVENTS",
      description: "Stage anchoring and crowd engagement for Udaipur's premier lakeside festival before thousands of attendees.",
      image: "/cultural.jpg",
      location: "Fateh Sagar, Udaipur",
      details: "Anchored the inaugural ceremony and multi-day stage proceedings of the festival in front of thousands of visitors. Handled live crowd interaction and coordinated transitions with guest artists and musicians.",
    },
    {
      id: 3,
      title: "Corporate Excellence Annual Gala & Awards",
      category: "EVENTS",
      description: "Stage hosting, leadership recognition, and awards ceremony orchestration for corporate summits.",
      image: "/images/gallery/emcee/emcee-corporate.jpg",
      location: "Radisson Blu, Udaipur",
      details: "Hosted the annual awards banquet for corporate leadership. Led stage transitions, VIP guest hosting, and audience entertainment segments to keep the evening polished and high-energy.",
    },
    {
      id: 4,
      title: "Vlog Series: Exploring Mewar & Kumbalgarh Fort",
      category: "TRAVEL",
      description: "Cinematic travel blogging uncovering heritage stories, majestic viewpoints, and folklore around southern Rajasthan.",
      image: "/Kumbalgarh.jpg",
      location: "Kumbalgarh, Rajasthan",
      details: "A travel stories project documenting hidden facts and majestic views of the forts in Mewar. Transformed the visual travelogue into blogs sharing rich historical anecdotes and photography.",
    },
    {
      id: 5,
      title: "Celebrity Interaction & Media Spotlight",
      category: "CELEBRITY",
      description: "Exclusive press and on-air interactions with Bollywood actors and filmmakers visiting Rajasthan.",
      image: "/celebrity.jpg",
      location: "Udaipur Promotional Tour",
      details: "Conducted high-profile media dialogues with stars touring Udaipur for cinema promotions. Focused on candid reflections, local Rajasthani food reactions, and audience banter.",
    },
    {
      id: 6,
      title: "Mewar Tourism & Lifestyle Digital Campaigns",
      category: "CONTENT",
      description: "Creative short-form reels and narrative voiceovers promoting Lake City heritage, local arts, and dining.",
      image: "/udaipur_first.jpg",
      location: "Udaipur, Rajasthan",
      hasVideo: true,
      details: "Created a series of engaging short-form video reels that gained notable local traction. The campaign highlighted traditional markets, lake views, and Rajasthani hospitality in Udaipur.",
    },
    {
      id: 7,
      title: "Lake City Live Concert & Countdown Energy",
      category: "EVENTS",
      description: "Electrifying crowd countdowns and dynamic musical artist introductions on open-air concert grounds.",
      image: "/cultural.jpg",
      location: "Amphitheatre, Udaipur",
      details: "Commanding the mic in front of a live audience, maintaining high adrenaline, and facilitating smooth technical handoffs during live music performances.",
    },
    {
      id: 8,
      title: "Studio Voice Reel & Commercial Audio Production",
      category: "RADIO",
      description: "Voiceover narration, dubbing, and commercial advertisements crafted for broadcast and digital media.",
      image: "/rj.jpg",
      location: "Broadcast Suite, Udaipur",
      details: "Voiceover production for regional brands, government civic campaigns, and commercial announcements with varied modulations and pacing.",
    },
  ];

  const filteredItems =
    activeCategory === "ALL"
      ? workItems
      : workItems.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-12">
      {/* Category Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 md:gap-3">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              style={{
                backgroundColor: isActive ? "#FF5A1F" : "#222222",
                color: isActive ? "#FFFFFF" : "#D1D1D1",
                borderColor: isActive ? "#FF5A1F" : "#333333",
              }}
              className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer border ${isActive
                ? "shadow-lg shadow-[#FF5A1F]/30"
                : "hover:text-white hover:border-[#FF5A1F]/50"
                }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {filteredItems.map((item) => (
          <div
            key={item.id}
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
                src={item.image}
                alt={item.title}
                fill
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
        ))}
      </div>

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
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                fill
                className="object-cover"
              />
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
                  href="/contact"
                  className="px-6 py-3 rounded-full bg-[#FF5A1F] hover:bg-[#e04810] text-white font-bold text-xs uppercase tracking-wider text-center transition-all shadow-md shadow-[#FF5A1F]/30"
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
