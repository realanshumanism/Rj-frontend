import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Mic,
  Tv,
  Video,
  Radio as RadioIcon,
  Map,
  Check,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Services() {
  const serviceList = [
    {
      num: "01",
      id: "radio-hosting",
      title: "Radio Hosting",
      icon: <Mic className="w-8 h-8 text-[#FF5A1F]" />,
      tagline: "Prime morning shows, listener call-ins & voiceover narration",
      desc: "Delivering professional radio hosting, audience engagement, and conversational storytelling. Bringing energy to Udaipur's mornings on 92.7 BIG FM with 'Big Chai', conducting celebrity interviews, and curating listener call-in segments.",
      deliverables: [
        "Morning Drive Show Hosting ('Big Chai')",
        "Local Civic & Community Storytelling",
        "Celebrity & Regional Guest Interviews",
        "Commercial Voiceover Narration",
      ],
      image: "/images/gallery/radio/rj-studio.jpg",
    },
    {
      num: "02",
      id: "event-anchoring",
      title: "Event Anchoring",
      icon: <Tv className="w-8 h-8 text-[#FF5A1F]" />,
      tagline: "High-octane stage hosting for public and private celebrations",
      desc: "Providing lively, structured anchoring for festivals, musical concerts, wedding sangeets, and public celebrations in Udaipur and across Rajasthan. Ensuring seamless transitions and guest engagement.",
      deliverables: [
        "Wedding Sangeet & Reception Hosting",
        "Lakeside Cultural Festivals & Concerts",
        "Fashion Shows & Public Gatherings",
        "Celebrity Stage Introductions",
      ],
      image: "/cultural.jpg",
    },
    {
      num: "03",
      id: "content-creation",
      title: "Content Creation",
      icon: <Video className="w-8 h-8 text-[#FF5A1F]" />,
      tagline: "Engaging video reels, storytelling shorts & creative campaigns",
      desc: "Developing viral reels, storytelling videos, and social media media campaigns. Crafting copy and visual scripts that connect naturally with regional and online audiences.",
      deliverables: [
        "Instagram Video Reels & Shorts",
        "Voiceover Narration & Audio Dubbing",
        "Scriptwriting & Story Concepting",
        "Audio Ads & Campaign Promos",
      ],
      image: "/rj.jpg",
    },
    {
      num: "04",
      id: "blogging-travel",
      title: "Blogging & Heritage Travel",
      icon: <Map className="w-8 h-8 text-[#FF5A1F]" />,
      tagline: "Heritage travel stories, fortress exploration & regional guides",
      desc: "Publishing destination-focused travel blogs, heritage exploration logs, and cultural writeups. Showcasing Rajasthan's monumental forts, local folklore, and culinary heritage.",
      deliverables: [
        "Fortress & Heritage Site Exploration Vlogs",
        "Destination Itineraries & Photo Essays",
        "Culinary & Lake City Cafe Reviews",
        "Regional Tourism Storytelling",
      ],
      image: "/Kumbalgarh.jpg",
    },
    {
      num: "05",
      id: "brand-collaborations",
      title: "Brand Collaborations",
      icon: <RadioIcon className="w-8 h-8 text-[#FF5A1F]" />,
      tagline: "Authentic promotions and local business integration campaigns",
      desc: "Creating promotional content and brand-focused collaborations. Integrating product highlights and store launch announcements naturally into radio and digital conversations.",
      deliverables: [
        "In-Store Launch Hosting & Activations",
        "Sponsored Social Media Video Campaigns",
        "Radio Endorsements & On-Air Mentions",
        "Hospitality & Tourism Collaborations",
      ],
      image: "/udaipur_first.jpg",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#171717] text-white">
        {/* ================================================== */}
        {/* SERVICES HERO (DARK CHARCOAL)                      */}
        {/* ================================================== */}
        <section className="bg-[#171717] text-white pt-28 sm:pt-36 pb-14 sm:pb-20 border-b border-[#2A2A2A] relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
            <div className="w-[800px] h-[300px] bg-[radial-gradient(ellipse_at_center,_#FF5A1F_0%,_transparent_70%)]" />
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-4 relative z-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#222222] border border-[#333333] text-[#FF5A1F] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#FF9F1C]" />
              Professional Broadcast & Stage Services
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight">
              What I Do
            </h1>
            <p className="text-[#D1D1D1] text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
              &ldquo;From the airwaves of 92.7 BIG FM to live stages across Rajasthan, creating memorable experiences and lasting impressions.&rdquo;
            </p>
            <div className="flex items-center justify-center gap-1.5 pt-2">
              <span className="w-8 h-1 bg-[#FF5A1F] rounded-full" />
              <span className="w-3 h-1 bg-[#FF9F1C] rounded-full" />
              <span className="w-1.5 h-1 bg-white/40 rounded-full" />
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* SERVICE DETAIL SECTIONS (DEEP CHARCOAL CARDS)      */}
        {/* ================================================== */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 space-y-16">
          {serviceList.map((svc, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={svc.num}
                id={svc.id}
                className="bg-[#222222] rounded-3xl p-8 md:p-12 border border-[#333333] shadow-xl hover:shadow-2xl hover:border-[#FF5A1F]/50 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                {/* Visual Image container */}
                <div
                  className={`lg:col-span-5 relative h-72 md:h-96 rounded-2xl overflow-hidden shadow-md border border-[#333333] bg-[#171717] ${isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                >
                  <Image
                    src={svc.image}
                    alt={svc.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 450px"
                  />
                  <div className="absolute inset-0 bg-[#171717]/30" />
                  <div className="absolute top-4 left-4 bg-[#171717]/90 backdrop-blur-xs px-3 py-1.5 text-[10px] text-[#FF5A1F] font-mono font-bold tracking-widest uppercase border border-[#333333] rounded-lg">
                    Service {svc.num}
                  </div>
                </div>

                {/* Content Block */}
                <div
                  className={`lg:col-span-7 space-y-6 ${isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#171717] text-[#FF5A1F] border border-[#333333] flex items-center justify-center shrink-0 shadow-md">
                      {svc.icon}
                    </div>
                    <div>
                      <span className="text-xs font-bold tracking-wider text-[#FF9F1C] uppercase">
                        {svc.tagline}
                      </span>
                      <h3 className="text-2xl md:text-3.5xl font-black text-white tracking-tight uppercase">
                        {svc.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-[#D1D1D1] text-sm md:text-base leading-relaxed">
                    {svc.desc}
                  </p>

                  <div className="space-y-3 pt-2">
                    <h5 className="text-xs uppercase tracking-widest text-[#FF9F1C] font-bold">
                      Key Deliverables & Formats
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {svc.deliverables.map((item, id) => (
                        <div key={id} className="flex items-center gap-2 text-xs text-[#B5B5B5] font-medium">
                          <Check className="w-4 h-4 text-[#FF5A1F] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4">
                    <Link
                      href={`/contact?ref=${svc.id}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF5A1F] hover:bg-[#e04a13] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-[#FF5A1F]/30"
                    >
                      <span>Inquire About {svc.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* ================================================== */}
        {/* BOTTOM BOOKING CTA (DEEP CHARCOAL)                 */}
        {/* ================================================== */}
        <section className="py-24 bg-[#1F1F1F] text-white border-t border-[#2A2A2A]">
          <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF9F1C]">
              Get In Touch
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">
              Ready to Book RJ Anshuman?
            </h2>
            <p className="text-[#D1D1D1] text-sm md:text-base max-w-md mx-auto leading-relaxed">
              Lock in your dates for stage anchoring, live events, or radio campaign collaborations in Udaipur and across Rajasthan.
            </p>
            <div className="pt-4">
              <Link
                href="/contact#booking-form"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#FF5A1F] hover:bg-[#e04a13] text-white font-bold text-xs uppercase tracking-widest shadow-xl shadow-[#FF5A1F]/30 transition-all hover:scale-105"
              >
                Go to Booking Form
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
