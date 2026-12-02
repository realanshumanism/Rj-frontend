export interface WorkItem {
  id: number | string;
  title: string;
  category: "RADIO" | "EVENTS" | "CELEBRITY" | "CONTENT" | "TRAVEL";
  description: string;
  image: string;
  details?: string;
  hasVideo?: boolean;
  location?: string;
}

export const workItemsData: WorkItem[] = [
  {
    id: 1,
    title: "Big Chai Morning Broadcast on 92.7 BIG FM",
    category: "RADIO",
    description:
      "Hosting Udaipur's premier morning radio show, connecting daily with listeners through news, positivity, and conversation.",
    image: "/images/gallery/radio/rj-studio.jpg",
    location: "92.7 BIG FM Studio, Udaipur",
    details:
      "Our daily morning broadcast features local city updates, listener calls, celebrity interviews, and music curation. It focuses heavily on building Udaipur-centric storytelling that keeps the city engaged during morning hours.",
  },
  {
    id: 2,
    title: "Udaipur Lakeside Cultural Festival Stage Anchoring",
    category: "EVENTS",
    description:
      "Stage anchoring and crowd engagement for Udaipur's premier lakeside festival before thousands of attendees.",
    image: "/cultural.jpg",
    location: "Fateh Sagar, Udaipur",
    details:
      "Anchored the inaugural ceremony and multi-day stage proceedings of the festival in front of thousands of visitors. Handled live crowd interaction and coordinated transitions with guest artists and musicians.",
    hasVideo: true,
  },
  {
    id: 3,
    title: "Corporate Excellence Annual Gala & Awards",
    category: "EVENTS",
    description:
      "Stage hosting, leadership recognition, and awards ceremony orchestration for corporate summits.",
    image: "/images/gallery/emcee/emcee-corporate.jpg",
    location: "Radisson Blu, Udaipur",
    details:
      "Hosted the annual awards banquet for corporate leadership. Led stage transitions, VIP guest hosting, and audience entertainment segments to keep the evening polished and high-energy.",
  },
  {
    id: 4,
    title: "Vlog Series: Exploring Mewar & Kumbalgarh Fort",
    category: "TRAVEL",
    description:
      "Cinematic travel blogging uncovering heritage stories, majestic viewpoints, and folklore around southern Rajasthan.",
    image: "/Kumbalgarh.jpg",
    location: "Kumbalgarh, Rajasthan",
    details:
      "A travel stories project documenting hidden facts and majestic views of the forts in Mewar. Transformed the visual travelogue into blogs sharing rich historical anecdotes and photography.",
  },
  {
    id: 5,
    title: "Celebrity Interaction & Media Spotlight",
    category: "CELEBRITY",
    description:
      "Exclusive press and on-air interactions with Bollywood actors and filmmakers visiting Rajasthan.",
    image: "/celebrity.jpg",
    location: "Udaipur Promotional Tour",
    details:
      "Conducted high-profile media dialogues with stars touring Udaipur for cinema promotions. Focused on candid reflections, local Rajasthani food reactions, and audience banter.",
  },
  {
    id: 6,
    title: "Mewar Tourism & Lifestyle Digital Campaigns",
    category: "CONTENT",
    description:
      "Creative short-form reels and narrative voiceovers promoting Lake City heritage, local arts, and dining.",
    image: "/udaipur_first.jpg",
    location: "Udaipur, Rajasthan",
    hasVideo: true,
    details:
      "Created a series of engaging short-form video reels that gained notable local traction. The campaign highlighted traditional markets, lake views, and Rajasthani hospitality in Udaipur.",
  },
  {
    id: 7,
    title: "Lake City Live Concert & Countdown Energy",
    category: "EVENTS",
    description:
      "Electrifying crowd countdowns and dynamic musical artist introductions on open-air concert grounds.",
    image: "/cultural.jpg",
    location: "Amphitheatre, Udaipur",
    details:
      "Commanding the mic in front of a live audience, maintaining high adrenaline, and facilitating smooth technical handoffs during live music performances.",
  },
  {
    id: 8,
    title: "Studio Voice Reel & Commercial Audio Production",
    category: "RADIO",
    description:
      "Voiceover narration, dubbing, and commercial advertisements crafted for broadcast and digital media.",
    image: "/rj.jpg",
    location: "Broadcast Suite, Udaipur",
    details:
      "Voiceover production for regional brands, government civic campaigns, and commercial announcements with varied modulations and pacing.",
  },
];
