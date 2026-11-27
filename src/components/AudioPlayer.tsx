"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Radio,
  Disc,
  SkipBack,
  SkipForward,
  ListMusic,
  Music,
  Info
} from "lucide-react";
import { audioTracks as defaultAudio } from "@/data/audioTracks";
import { api, AudioRecord, getLocalCollection } from "@/lib/api";

function resolveAudioSrc(track: AudioRecord): string {
  return track.src || track.audioFile?.url || track.audioUrl || "";
}

export default function AudioPlayer() {
  const [tracks, setTracks] = useState<AudioRecord[]>(defaultAudio);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showPlaylist, setShowPlaylist] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const tracksLengthRef = useRef<number>(tracks.length);
  const currentTrack: AudioRecord = tracks[currentTrackIndex] || tracks[0] || defaultAudio[0];

  useEffect(() => {
    tracksLengthRef.current = tracks.length;
  }, [tracks.length]);

  useEffect(() => {
    let isMounted = true;

    const syncAudio = async () => {
      await Promise.resolve();
      if (!isMounted) return;
      const local = getLocalCollection<AudioRecord>("audio", defaultAudio);
      if (local) {
        setTracks(local);
      }

      const res = await api.audio.getAll();
      if (isMounted && res.data && res.data.length > 0) {
        setTracks(res.data);
      }
    };

    void syncAudio();

    const handleDataUpdate = () => {
      void syncAudio();
    };
    window.addEventListener("rj_data_updated", handleDataUpdate);
    return () => {
      isMounted = false;
      window.removeEventListener("rj_data_updated", handleDataUpdate);
    };
  }, []);

  // Set up audio instance and listeners
  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 120);
    };
    const handleEnded = () => {
      setCurrentTrackIndex((prev) => (prev + 1) % (tracksLengthRef.current || 1));
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.pause();
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  // Update audio source when track changes
  useEffect(() => {
    if (!audioRef.current) return;
    const wasPlaying = isPlaying;
    audioRef.current.pause();
    audioRef.current.src = resolveAudioSrc(currentTrack);
    audioRef.current.volume = isMuted ? 0 : volume;
    audioRef.current.load();
    setCurrentTime(0);

    if (wasPlaying) {
      audioRef.current.play().catch((err) => {
        console.log("Audio playback notice (safe fallback):", err);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrackIndex]);

  // Handle volume changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => {
        console.log("Audio playback notification:", err);
      });
    }
  };

  const handleNextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % (tracks.length || 1));
  };

  const handlePrevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + (tracks.length || 1)) % (tracks.length || 1));
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (val > 0) setIsMuted(false);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!audioRef.current) return;
    const seekTime = parseFloat(e.target.value);
    audioRef.current.currentTime = seekTime;
    setCurrentTime(seekTime);
  };

  const formatTime = (time: number) => {
    if (isNaN(time) || time < 0) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
    <div className="bg-[#222222] rounded-3xl p-6 md:p-8 border border-white/10 shadow-2xl shadow-black/50 max-w-xl mx-auto relative overflow-hidden group">
      {/* Studio Ambient Glow */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#FF5A1F]/15 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header Row: Station & On Air Badge */}
      <div className="flex items-center justify-between pb-5 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <Radio className={`w-5 h-5 ${isPlaying ? "text-[#FF5A1F] animate-pulse" : "text-stone-500"}`} />
            {isPlaying && (
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5A1F] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF5A1F]"></span>
              </span>
            )}
          </div>
          <span className="text-xs tracking-widest font-black uppercase flex items-center gap-1.5">
            {isPlaying ? (
              <span className="text-[#FF5A1F] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#FF5A1F] live-pulse" />
                ON AIR • BROADCASTING
              </span>
            ) : (
              <span className="text-[#D1D1D1] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-stone-600" />
                STANDBY • STUDIO READY
              </span>
            )}
          </span>
        </div>

        <button
          onClick={() => setShowPlaylist(!showPlaylist)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${showPlaylist
            ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
            : "bg-[#171717] text-[#D1D1D1] hover:text-white border border-white/10 hover:border-white/20"
            }`}
          aria-label="Toggle Playlist View"
        >
          <ListMusic className="w-3.5 h-3.5" />
          <span>Playlist ({tracks.length})</span>
        </button>
      </div>

      {/* Track Information Card */}
      <div className="flex items-start gap-4 py-6 relative z-10">
        <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#FF5A1F] to-[#FF9F1C] flex items-center justify-center shadow-lg shadow-[#FF5A1F]/30 shrink-0">
          <Disc
            className={`w-9 h-9 text-white ${isPlaying ? "animate-spin" : ""}`}
            style={{ animationDuration: "5s" }}
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-[#FF5A1F]/20 text-[#FF9F1C] border border-[#FF5A1F]/30">
              {currentTrack.category}
            </span>
            <span className="text-[11px] font-bold text-stone-400">
              Track {currentTrackIndex + 1} of {tracks.length}
            </span>
          </div>
          <h4 className="text-base md:text-lg font-black text-white tracking-tight truncate">
            {currentTrack.title}
          </h4>
          <p className="text-xs text-[#D1D1D1] leading-relaxed mt-1 line-clamp-2">
            {currentTrack.description}
          </p>
        </div>
      </div>

      {/* Animated Waveform Equalizer (24 bars in radio orange) */}
      <div className="flex items-end justify-between h-10 sm:h-11 gap-0.5 sm:gap-1 px-1.5 sm:px-2 py-1.5 bg-[#171717] rounded-xl border border-white/5 mb-6 relative z-10 overflow-hidden">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24].map((num) => {
          const delay = (num * 0.04).toFixed(2);
          const duration = (0.6 + (num % 5) * 0.15).toFixed(2);
          return (
            <div
              key={num}
              style={{
                animationDelay: isPlaying ? `${delay}s` : "0s",
                animationDuration: isPlaying ? `${duration}s` : "0s",
                transform: isPlaying ? undefined : "scaleY(0.2)",
              }}
              className={`flex-1 min-w-[2px] h-full bg-gradient-to-t from-[#FF5A1F] via-[#FF5A1F] to-[#FF9F1C] rounded-full transition-transform ${isPlaying ? "eq-bar" : ""
                }`}
            />
          );
        })}
      </div>

      {/* Seek Progress Bar */}
      <div className="space-y-1 mb-6 relative z-10">
        <input
          type="range"
          min="0"
          max={duration || currentTrack.durationSeconds || 100}
          value={currentTime}
          onChange={handleSeek}
          className="w-full h-1.5 bg-[#171717] rounded-lg appearance-none cursor-pointer accent-[#FF5A1F] focus:outline-none"
          aria-label="Audio timeline slider"
        />
        <div className="flex justify-between text-[11px] font-mono text-[#D1D1D1] font-medium">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration || currentTrack.durationSeconds || 0)}</span>
        </div>
      </div>

      {/* Control Buttons & Volume */}
      <div className="flex items-center justify-between gap-3 sm:gap-4 relative z-10">
        {/* Playback Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={handlePrevTrack}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#171717] hover:bg-white/10 text-white flex items-center justify-center transition-colors border border-white/10"
            aria-label="Previous Track"
            title="Previous Track"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            onClick={togglePlay}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#FF5A1F] hover:bg-[#e04810] text-white flex items-center justify-center transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-[#FF5A1F]/40 shrink-0"
            aria-label={isPlaying ? "Pause Track" : "Play Track"}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-white stroke-none" />
            ) : (
              <Play className="w-5 h-5 fill-white stroke-none translate-x-0.5" />
            )}
          </button>

          <button
            onClick={handleNextTrack}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#171717] hover:bg-white/10 text-white flex items-center justify-center transition-colors border border-white/10"
            aria-label="Next Track"
            title="Next Track"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Volume & Mute */}
        <div className="flex items-center gap-2 w-24 sm:w-32 md:w-36 shrink-0">
          <button
            onClick={toggleMute}
            className="text-[#D1D1D1] hover:text-white transition-colors p-1"
            aria-label={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4 text-[#FF5A1F]" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="w-full h-1 bg-[#171717] rounded-lg appearance-none cursor-pointer accent-[#FF5A1F] focus:outline-none"
            aria-label="Volume slider"
          />
        </div>
      </div>

      {/* Expandable Playlist Drawer */}
      {showPlaylist && (
        <div className="mt-6 pt-5 border-t border-white/10 space-y-2 max-h-56 overflow-y-auto relative z-10">
          <div className="flex items-center justify-between text-xs font-bold text-[#FF9F1C] uppercase tracking-wider mb-2">
            <span>Select Voice Pack Track</span>
            <span className="text-[10px] text-stone-400">Sample Stream Demo</span>
          </div>
          {tracks.map((track, idx) => {
            const isSelected = idx === currentTrackIndex;
            return (
              <button
                key={track.id || track._id || `track-${idx}`}
                onClick={() => {
                  setCurrentTrackIndex(idx);
                }}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-all text-xs font-semibold ${isSelected
                  ? "bg-[#FF5A1F]/15 border border-[#FF5A1F]/40 text-white"
                  : "hover:bg-white/5 text-[#D1D1D1] border border-transparent"
                  }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <div className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${isSelected ? "bg-[#FF5A1F] text-white" : "bg-[#171717] text-stone-400 border border-white/5"
                    }`}>
                    {isSelected && isPlaying ? (
                      <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                    ) : (
                      <Music className="w-3 h-3" />
                    )}
                  </div>
                  <div className="truncate">
                    <p className="truncate font-bold text-white">{track.title}</p>
                    <p className="text-[10px] text-[#FF9F1C]">{track.category}</p>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-stone-400 ml-2 shrink-0">
                  {track.duration}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Note / Sample Info Footer */}
      <div className="mt-5 pt-3 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-[#D1D1D1] relative z-10">
        <Info className="w-3.5 h-3.5 text-[#FF5A1F] shrink-0" />
        <span>Live studio stems from 92.7 BIG FM. Additional voiceover reels connect dynamically.</span>
      </div>
    </div>
  );
}
