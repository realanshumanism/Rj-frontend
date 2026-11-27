"use client";

import React, { useState } from "react";
import { Music, Play, Pause, Headphones, Radio } from "lucide-react";

interface MusicTrack {
  id: string;
  title: string;
  curatorNote: string;
  genre: string;
  tempo: string;
  vibe: string;
}

export default function MusicSection() {
  const [activePreview, setActivePreview] = useState<string | null>(null);

  const curatedPlaylists: MusicTrack[] = [
    {
      id: "pl-1",
      title: "Morning Drive Udaipur Chai Mix",
      curatorNote: "The signature acoustic-fusion playlist that sets a breezy, cheerful mood for morning listeners heading around Fatehsagar.",
      genre: "Acoustic & Fusion Folk",
      tempo: "Upbeat • 110 BPM",
      vibe: "Fresh & Uplifting",
    },
    {
      id: "pl-2",
      title: "Mewari Heritage Chill Beats",
      curatorNote: "Subtle traditional sarangi and flute melodies backed with modern downtempo percussion. Designed for relaxed travel reflection.",
      genre: "Indie Ambient Folk",
      tempo: "Mellow • 85 BPM",
      vibe: "Warm & Nostalgic",
    },
    {
      id: "pl-3",
      title: "Stage Anchor Walk-In & Event Anthems",
      curatorNote: "High-octane celebratory instrumentals used for stage walk-ins, award fanfares, and wedding sangeet opening energy.",
      genre: "Electro-Dhol & Brass",
      tempo: "High Energy • 128 BPM",
      vibe: "Triumphant & Grand",
    },
  ];

  return (
    <section className="py-24 bg-[#222222] border-b border-white/10 text-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="bg-[#171717] rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            {/* Left Description Column */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5A1F]/15 border border-[#FF5A1F]/30 text-[#FF9F1C] text-xs font-bold uppercase tracking-wider">
                <Music className="w-3.5 h-3.5" />
                Radio Music Curation
              </div>

              <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                Sounds of Lake City Airwaves
              </h3>

              <p className="text-[#D1D1D1] text-sm md:text-base leading-relaxed">
                Music is the lifeblood of prime morning radio. As host of <strong>&ldquo;Big Chai with Anshuman&rdquo;</strong>, RJ Anshuman curates soundscapes that blend contemporary Indian hits, acoustic regional folk, and energizing beats to keep listeners inspired.
              </p>

              <div className="flex items-center gap-4 text-xs font-bold text-[#D1D1D1] uppercase tracking-wider pt-2">
                <span className="flex items-center gap-1.5">
                  <Headphones className="w-4 h-4 text-[#FF5A1F]" /> Curated Stems
                </span>
                <span className="text-stone-600">•</span>
                <span className="flex items-center gap-1.5">
                  <Radio className="w-4 h-4 text-[#FF5A1F]" /> Radio Jingle Beds
                </span>
              </div>
            </div>

            {/* Right Playlist Previews */}
            <div className="lg:col-span-7 space-y-4">
              {curatedPlaylists.map((track) => {
                const isSelected = activePreview === track.id;
                return (
                  <div
                    key={track.id}
                    className={`p-5 rounded-2xl border transition-all duration-200 ${isSelected
                        ? "bg-[#222222] border-[#FF5A1F] shadow-lg shadow-[#FF5A1F]/10"
                        : "bg-[#222222]/60 border-white/10 hover:border-white/20"
                      }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-[#171717] text-[#FF9F1C] border border-white/10">
                            {track.genre}
                          </span>
                          <span className="text-[11px] font-medium text-[#FF5A1F]">
                            {track.tempo}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-white pt-1">
                          {track.title}
                        </h4>
                        <p className="text-xs text-[#D1D1D1] leading-relaxed">
                          {track.curatorNote}
                        </p>
                      </div>

                      <button
                        onClick={() => setActivePreview(isSelected ? null : track.id)}
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${isSelected
                            ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
                            : "bg-[#171717] text-white hover:bg-[#FF5A1F] border border-white/10"
                          }`}
                        aria-label={isSelected ? "Stop preview" : "Play preview"}
                      >
                        {isSelected ? (
                          <Pause className="w-4 h-4 fill-white stroke-none" />
                        ) : (
                          <Play className="w-4 h-4 fill-current stroke-none translate-x-0.5" />
                        )}
                      </button>
                    </div>

                    {isSelected && (
                      <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#FF9F1C] font-medium animate-fade-in">
                        <span className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[#FF5A1F] animate-pulse" />
                          Simulated Curation Preview Active
                        </span>
                        <span className="font-mono text-[11px] text-[#D1D1D1]">
                          {track.vibe}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
