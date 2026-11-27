"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Mic,
  Radio,
  Sparkles,
  ArrowRight,
  Headphones,
  Tv,
  Video,
  Map,
  Volume2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import AudioPlayer from "@/components/AudioPlayer";
import ServiceCard from "@/components/ServiceCard";
import VideoSection from "@/components/VideoSection";
import AchievementsSection from "@/components/AchievementsSection";
import MusicSection from "@/components/MusicSection";
import UpcomingEventsSection from "@/components/UpcomingEventsSection";
import LatestBlogsSection from "@/components/LatestBlogsSection";
import InstagramShowcase from "@/components/InstagramShowcase";

export default function Home() {
  const services = [
    {
      num: "01",
      title: "Radio Hosting",
      description:
        "Prime-time morning shows, listener call-in engagement, and authentic city banter on 92.7 BIG FM.",
      icon: <Mic className="w-6 h-6" />,
      bullets: [
        "Flagship 'Big Chai with Anshuman'",
        "Live Listener Call-Ins & Affirmations",
        "Celebrity & Local Artist Interviews",
        "Commercial Voiceover Narration",
      ],
      link: "/services#radio-hosting",
    },
    {
      num: "02",
      title: "Event Anchoring",
      description:
        "High-energy stage hosting for musical concerts, lakeside festivals, and large public cultural gatherings.",
      icon: <Tv className="w-6 h-6" />,
      bullets: [
        "Lakeside Cultural Festivals",
        "Live Musical Concerts & Gigs",
        "Royal Wedding Sangeet Ceremonies",
        "Crowd Countdown & Energy Flow",
      ],
      link: "/services#event-anchoring",
    },
    {
      num: "03",
      title: "Content Creation",
      description:
        "Short-form video reels, voiceover storytelling, and engaging campaigns across social media channels.",
      icon: <Video className="w-6 h-6" />,
      bullets: [
        "Instagram Video Reels & Shorts",
        "Voiceover Dubbing & Audio Ads",
        "Creative Concept Scriptwriting",
        "Local Brand Storytelling Campaigns",
      ],
      link: "/services#content-creation",
    },
    {
      num: "04",
      title: "Heritage Blogging",
      description:
        "Documenting Udaipur's lakes, Mewari architectural marvels, fortress folklore, and cultural write-ups.",
      icon: <Volume2 className="w-6 h-6" />,
      bullets: [
        "Fortress & Heritage Exploration Logs",
        "Photo Essays on Lake City Traditions",
        "Local Mewari Cuisine & Cafe Trails",
        "Regional Tourism Narratives",
      ],
      link: "/services#blogging-travel",
    },
    {
      num: "05",
      title: "Travel & Exploration",
      description:
        "Mapping scenic viewpoints, hidden mountain trails, and Rajasthan travel itineraries for explorers.",
      icon: <Map className="w-6 h-6" />,
      bullets: [
        "Kumbalgarh & Aravalli Trail Diaries",
        "Offbeat Destination Guides",
        "Hospitality Brand Collaborations",
        "Visual Travelogue Video Shorts",
      ],
      link: "/services#blogging-travel",
    },
  ];

  const featuredWork = [
    {
      title: "Big Chai Morning Show",
      desc: "Prime-time morning broadcast on 92.7 BIG FM connecting with thousands across Southern Rajasthan.",
      image: "/images/gallery/radio/rj-studio.jpg",
      tag: "Radio Broadcast",
    },
    {
      title: "Lakeside Cultural Festival",
      desc: "Stage anchoring and crowd engagement for Udaipur's flagship lakeside gathering at Fateh Sagar.",
      image: "/cultural.jpg",
      tag: "Live Anchoring",
    },
    {
      title: "Kumbalgarh Fort Travel Diary",
      desc: "Documentary exploration and photo essays celebrating the Great Wall of Mewar.",
      image: "/Kumbalgarh.jpg",
      tag: "Travel & Heritage",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* ================================================== */}
        {/* 1. HERO SECTION (Dark Charcoal & Radio Brand)     */}
        {/* ================================================== */}
        <section className="relative min-h-[85vh] md:min-h-[90vh] flex flex-col justify-center bg-[#171717] text-white pt-28 sm:pt-32 md:pt-36 pb-16 md:pb-24 overflow-hidden border-b border-white/10">
          {/* Subtle Studio Background Accents */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,90,31,0.12)_0%,transparent_50%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,159,28,0.08)_0%,transparent_50%)] pointer-events-none" />
          <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#FF5A1F]/5 rounded-full blur-3xl pointer-events-none" />

          {/* Subtle Grid Texture */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`,
              backgroundSize: "28px 28px",
            }}
          />

          <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center relative z-10 w-full">

            {/* Left Column: Heading, Radio Badge, Subtitle & CTAs */}
            <div className="lg:col-span-7 space-y-6">

              {/* On-Air Live Indicator & 92.7 BIG FM Badge */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#222222] border border-white/15 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A1F] animate-pulse" />
                  <span className="text-[#FF9F1C]">ON AIR</span>
                  <span className="text-stone-500">•</span>
                  <span>92.7 BIG FM</span>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-stone-300 text-xs font-medium">
                  <Mic className="w-3.5 h-3.5 text-[#FF5A1F]" />
                  <span>Udaipur, Rajasthan</span>
                </div>
              </div>

              {/* Main Heading: RJ ANSHUMAN */}
              <div className="space-y-2">
                <span className="text-xs md:text-sm font-black tracking-widest text-[#FF5A1F] uppercase block">
                  Radio Presenter • Anchor • Voice Artist
                </span>
                <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight uppercase leading-[1.05] sm:leading-[0.98]">
                  RJ <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-stone-200">ANSHUMAN</span>
                </h1>
                <div className="flex items-center gap-2 pt-1">
                  <span className="h-1 w-16 bg-[#FF5A1F] rounded-full" />
                  <span className="h-1 w-4 bg-[#FF9F1C] rounded-full" />
                  <span className="h-1 w-2 bg-white/40 rounded-full" />
                </div>
              </div>

              {/* Verified Subtitle: Required exact roles */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-stone-300">
                <span className="text-[#FF5A1F]">Radio Host</span>
                <span className="text-stone-600">•</span>
                <span className="text-white">Anchor</span>
                <span className="text-stone-600">•</span>
                <span className="text-[#FF9F1C]">Blogger</span>
                <span className="text-stone-600">•</span>
                <span className="text-white">Traveller</span>
                <span className="text-stone-600">•</span>
                <span className="text-[#FF5A1F]">Content Creator</span>
              </div>

              {/* Professional Introduction */}
              <p className="text-[#D1D1D1] text-base md:text-lg max-w-xl leading-relaxed font-normal">
                &ldquo;A voice behind the mic, an energy on stage, and a storyteller beyond the airwaves.&rdquo; Bringing morning smiles and civic energy across Southern Rajasthan.
              </p>

              {/* Dual Primary CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-3">
                <a
                  href="#audio-showcase"
                  className="w-full sm:w-auto px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#FF5A1F] hover:bg-[#e04810] text-white font-bold text-xs tracking-widest uppercase text-center shadow-lg shadow-[#FF5A1F]/30 transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
                >
                  <Headphones className="w-4 h-4" />
                  Listen to RJ Anshuman
                </a>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#222222] border border-white/15 hover:border-[#FF5A1F] hover:text-[#FF5A1F] text-white font-bold text-xs tracking-widest uppercase text-center shadow-md transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 min-h-[48px]"
                >
                  <Radio className="w-4 h-4 text-[#FF5A1F]" />
                  Book RJ for Event
                </Link>
              </div>

              {/* Micro Waveform & Live Stats Tag */}
              <div className="pt-4 flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 text-xs text-[#D1D1D1] font-medium border-t border-white/10 max-w-lg">
                <div className="flex items-center gap-2">
                  <div className="flex items-end gap-0.5 h-4">
                    <span className="w-1 bg-[#FF5A1F] h-2 animate-pulse" />
                    <span className="w-1 bg-[#FF5A1F] h-4 animate-pulse delay-75" />
                    <span className="w-1 bg-[#FF5A1F] h-3 animate-pulse delay-150" />
                    <span className="w-1 bg-[#FF5A1F] h-1 animate-pulse delay-100" />
                  </div>
                  <span className="font-bold text-white">Flagship Show: Big Chai</span>
                </div>
                <span className="text-stone-600 hidden sm:inline">•</span>
                <span>100+ Stage Events</span>
                <span className="text-stone-600 hidden sm:inline">•</span>
                <span>Udaipur, Rajasthan</span>
              </div>
            </div>

            {/* Right Column: RJ Anshuman Photograph Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Decorative Frame Glow */}
                <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#FF5A1F] to-[#FF9F1C] rounded-3xl opacity-30 blur-md" />

                {/* Main Card with High-Res Photo */}
                <div className="relative bg-[#222222] rounded-3xl overflow-hidden p-3 shadow-2xl border border-white/10">
                  <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-black">
                    <Image
                      src="/rj.jpg"
                      alt="RJ Anshuman hosting at 92.7 BIG FM radio studio"
                      fill
                      priority
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 450px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/90 via-transparent to-transparent" />

                    {/* Studio Badge on Photo */}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider border border-white/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] animate-pulse" />
                        In-Studio • 92.7 BIG FM
                      </span>
                    </div>

                    {/* Bottom Caption on Photo */}
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="text-xs uppercase tracking-widest text-[#FF9F1C] font-bold">
                        Radio Jockey & Host
                      </p>
                      <h3 className="text-xl font-black">
                        Anshuman Dwivedi
                      </h3>
                      <p className="text-xs text-[#D1D1D1] mt-0.5">
                        Live from Lake City Udaipur
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating On-Air Accent Badge */}
                <div className="absolute -bottom-3 right-0 sm:-right-2 md:-right-4 bg-[#222222] rounded-2xl p-3 sm:p-3.5 shadow-xl border border-white/15 hidden sm:flex items-center gap-2.5 sm:gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FF5A1F] text-white flex items-center justify-center shadow-lg shadow-[#FF5A1F]/30 shrink-0">
                    <Mic className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-[#FF9F1C] tracking-wider">Show Format</div>
                    <div className="text-xs font-black text-white">Big Chai Morning Drive</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ================================================== */}
        {/* 2. ABOUT PREVIEW SECTION (Deep Charcoal Theme)     */}
        {/* ================================================== */}
        <section className="py-24 bg-[#1F1F1F] text-white border-b border-[#2A2A2A]">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

              {/* Visual Photo Card */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-3xl overflow-hidden bg-[#222222] p-3 shadow-2xl border border-[#333333]">
                  <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden">
                    <Image
                      src="/first.jpg"
                      alt="RJ Anshuman on stage with a live audience"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 450px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <span className="text-[10px] font-bold text-[#FF9F1C] uppercase tracking-widest">
                        Live Stage Anchor
                      </span>
                      <h4 className="text-lg font-bold">Connecting with Udaipur</h4>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Column */}
              <div className="lg:col-span-7 space-y-6">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#222222] border border-[#333333] text-[#FF9F1C] text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF5A1F]" />
                  More Than Just A Voice
                </span>

                <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight uppercase">
                  Crafting Stories, Hosting Stages & Engaging Audiences
                </h2>

                <p className="text-[#D1D1D1] text-sm md:text-base leading-relaxed font-normal">
                  As a prominent Radio Jockey in Udaipur hosting <strong>&ldquo;Big Chai with Anshuman&rdquo;</strong> on <strong>92.7 BIG FM</strong>, Anshuman Dwivedi brings warm conversation, city updates, and morning energy to listeners across Southern Rajasthan.
                </p>

                <p className="text-[#D1D1D1] text-sm md:text-base leading-relaxed font-normal">
                  Beyond the studio, his presence spans high-energy concert anchorings, elegant corporate awards, royal wedding sangeets, and heritage travel blogging documenting Rajasthan&apos;s timeless history.
                </p>

                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF5A1F] hover:bg-[#e04810] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-[#FF5A1F]/30"
                  >
                    Discover Full Journey
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* 3. 92.7 BIG FM & AUDIO PLAYER (Charcoal Black)     */}
        {/* ================================================== */}
        <section id="audio-showcase" className="py-24 bg-[#171717] border-b border-white/10 text-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Show Highlights Info */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5A1F]/15 border border-[#FF5A1F]/30 text-[#FF9F1C] text-xs font-black uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#FF5A1F] animate-pulse" />
                92.7 BIG FM • UDAIPUR
              </div>

              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight uppercase">
                Big Chai With Anshuman
              </h2>

              <p className="text-[#D1D1D1] text-sm md:text-base leading-relaxed">
                Udaipur&apos;s favorite morning companion. Bringing conversational warmth, city news, civic discussions, listener call-in interactions, and curated music playlists every single morning.
              </p>

              {/* Station Details Grid */}
              <div className="space-y-4 pt-2">
                <div className="flex gap-4 p-4 rounded-2xl bg-[#222222] border border-white/10 shadow-lg">
                  <div className="w-10 h-10 rounded-xl bg-[#FF5A1F]/15 text-[#FF5A1F] flex items-center justify-center shrink-0 border border-[#FF5A1F]/30">
                    <Mic className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase">Broadcast Frequency</h4>
                    <p className="text-xs text-[#D1D1D1]">92.7 BIG FM Udaipur — Southern Rajasthan</p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-2xl bg-[#222222] border border-white/10 shadow-lg">
                  <div className="w-10 h-10 rounded-xl bg-[#FF5A1F]/15 text-[#FF5A1F] flex items-center justify-center shrink-0 border border-[#FF5A1F]/30">
                    <Radio className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase">Show Atmosphere</h4>
                    <p className="text-xs text-[#D1D1D1]">Udaipur special segment, local stories, music mix & celebrity chats</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Audio Player Component */}
            <div className="lg:col-span-6">
              <AudioPlayer />
            </div>

          </div>
        </section>

        {/* ================================================== */}
        {/* 4. SERVICES PREVIEW (Dark Studio Theme)            */}
        {/* ================================================== */}
        <section className="py-24 bg-[#171717] text-white border-b border-[#2A2A2A]">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <SectionHeading
              badge="What I Offer"
              title="Services & Specialties"
              subtitle="From behind the broadcast console to front and center on stage, delivering memorable experiences."
              theme="dark"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {services.map((svc) => (
                <ServiceCard
                  key={svc.num}
                  num={svc.num}
                  title={svc.title}
                  description={svc.description}
                  icon={svc.icon}
                  bullets={svc.bullets}
                  link={svc.link}
                />
              ))}
            </div>

            <div className="text-center pt-12">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#222222] border border-[#333333] hover:border-[#FF5A1F] hover:bg-[#FF5A1F] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
              >
                Explore Detailed Services & Packages
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* 5. FEATURED WORK / PORTFOLIO (Deep Charcoal)       */}
        {/* ================================================== */}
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
              {featuredWork.map((work, idx) => (
                <div
                  key={idx}
                  style={{ backgroundColor: "#222222", borderColor: "#333333" }}
                  className="rounded-3xl overflow-hidden border shadow-lg hover:shadow-2xl hover:border-[#FF5A1F]/50 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden" style={{ backgroundColor: "#171717" }}>
                    <Image
                      src={work.image}
                      alt={work.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#FF5A1F] text-white shadow-xs">
                        {work.tag}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-2" style={{ backgroundColor: "#222222" }}>
                    <h4 className="text-lg font-bold text-white group-hover:text-[#FF5A1F] transition-colors">
                      {work.title}
                    </h4>
                    <p className="text-xs text-[#D1D1D1] leading-relaxed">
                      {work.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* 6. VIDEO AND REELS SHOWCASE (Dark Charcoal)        */}
        {/* ================================================== */}
        <VideoSection />

        {/* ================================================== */}
        {/* 7. CAREER ACHIEVEMENTS (Dark Charcoal Band)        */}
        {/* ================================================== */}
        <AchievementsSection />

        {/* ================================================== */}
        {/* 8. FEATURED GALLERY (Deep Charcoal Section)        */}
        {/* ================================================== */}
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
              {[
                { img: "/images/gallery/radio/rj-studio.jpg", title: "92.7 BIG FM Studio", cat: "Radio" },
                { img: "/cultural.jpg", title: "Lakeside Cultural Night", cat: "Events" },
                { img: "/celebrity.jpg", title: "Star Interaction", cat: "Celebrity" },
                { img: "/Kumbalgarh.jpg", title: "Kumbalgarh Fort", cat: "Travel" },
              ].map((item, id) => (
                <Link
                  key={id}
                  href="/gallery"
                  style={{ backgroundColor: "#222222", borderColor: "#333333" }}
                  className="group relative aspect-square rounded-3xl overflow-hidden border shadow-md hover:shadow-xl hover:border-[#FF5A1F]/50 transition-all"
                >
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-white">
                    <span className="text-[10px] font-bold uppercase text-[#FF9F1C]">
                      {item.cat}
                    </span>
                    <h5 className="text-sm font-bold truncate">
                      {item.title}
                    </h5>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* 9. DEDICATED MUSIC SECTION (Deep Charcoal)         */}
        {/* ================================================== */}
        <MusicSection />

        {/* ================================================== */}
        {/* 10. LATEST BLOGS SECTION (Dark Charcoal Theme)     */}
        {/* ================================================== */}
        <LatestBlogsSection />

        {/* ================================================== */}
        {/* 11. UPCOMING EVENTS (Deep Charcoal Section)        */}
        {/* ================================================== */}
        <UpcomingEventsSection />

        {/* ================================================== */}
        {/* 12. INSTAGRAM SHOWCASE (Dark Studio Theme)         */}
        {/* ================================================== */}
        <InstagramShowcase />

        {/* ================================================== */}
        {/* 13. FINAL BOOKING CTA BANNER (Charcoal Black)      */}
        {/* ================================================== */}
        <section className="py-24 bg-[#171717] text-white text-center relative overflow-hidden border-t border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,90,31,0.1)_0%,transparent_70%)] pointer-events-none" />

          <div className="max-w-4xl mx-auto px-6 space-y-6 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FF5A1F]/15 border border-[#FF5A1F]/30 text-[#FF9F1C] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Let&apos;s Collaborate
            </span>

            <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
              Let&apos;s Create Something Memorable
            </h2>

            <p className="text-[#D1D1D1] text-base md:text-lg max-w-xl mx-auto leading-relaxed font-normal">
              &ldquo;Have an event, stage celebration, brand campaign, or story to share? Let&apos;s bring life, energy, and genuine connection to your audience.&rdquo;
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#FF5A1F] hover:bg-[#e04810] text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-[#FF5A1F]/30 transform hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              >
                Book RJ Anshuman Now
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
