export type GalleryCategory =
  | "All"
  | "Radio Studio"
  | "Events"
  | "Celebrity Moments"
  | "Content Creation"
  | "Travel"
  | "Behind The Scenes (BTS)";

export interface GalleryItem {
  id: number;
  image: string;
  category: GalleryCategory;
  title: string;
  description?: string;
  location?: string;
  date?: string;
  featured?: boolean;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    image: "/images/gallery/radio/rj-studio.jpg",
    category: "Radio Studio",
    title: "92.7 BIG FM Morning Broadcast",
    description: "RJ Anshuman hosting the flagship show 'Big Chai with Anshuman' live in the 92.7 BIG FM studio, connecting with listeners across Udaipur.",
    location: "BIG FM Studio, Udaipur",
    date: "2026-08-15",
    featured: true,
  },
  {
    id: 2,
    image: "/images/gallery/events/cultural-festival.jpg",
    category: "Events",
    title: "Lakeside Cultural Festival",
    description: "Hosting the inaugural evening of Udaipur's premier lakeside heritage festival, facilitating artist transitions and crowd engagement.",
    location: "Fateh Sagar Lake, Udaipur",
    date: "2026-05-12",
    featured: true,
  },
  {
    id: 3,
    image: "/images/gallery/celebrity/celebrity-01.jpg",
    category: "Celebrity Moments",
    title: "Star Interaction & Media Interview",
    description: "RJ Anshuman interviewing visiting bollywood celebrities and stars during a promotional event in Udaipur.",
    location: "Celebrity Meetup, Udaipur",
    date: "2026-07-22",
    featured: true,
  },
  {
    id: 4,
    image: "/images/gallery/emcee/emcee-corporate.jpg",
    category: "Events",
    title: "Corporate Gala Hosting",
    description: "Stage hosting, audience interaction, and award facilitation for a high-profile corporate annual meetup.",
    location: "Radisson Blu, Udaipur",
    date: "2026-06-05",
    featured: false,
  },
  {
    id: 5,
    image: "/Kumbalgarh.jpg",
    category: "Travel",
    title: "Kumbalgarh Fort Exploration",
    description: "Documenting hidden stories, historical insights, and majesty of Kumbalgarh Fort for the heritage vlog series.",
    location: "Kumbalgarh, Rajasthan",
    date: "2026-06-18",
    featured: true,
  },
  {
    id: 6,
    image: "/udaipur_first.jpg",
    category: "Travel",
    title: "Udaipur Heritage Blogging",
    description: "Exploring and writing about the rich culture, cuisine, and local arts of the Lake City.",
    location: "Udaipur, Rajasthan",
    date: "2026-03-25",
    featured: false,
  },
  {
    id: 7,
    image: "/images/gallery/bts/first-event.jpg",
    category: "Behind The Scenes (BTS)",
    title: "Pre-Show Stage Prep",
    description: "Behind the scenes look as RJ Anshuman reviews notes and coordinates with the technical team before going live on stage.",
    location: "Backstage, Udaipur",
    date: "2026-04-10",
    featured: false,
  },
  {
    id: 8,
    image: "/rj.jpg",
    category: "Content Creation",
    title: "Digital Audio & Story Reel Shoot",
    description: "Behind the lens shooting short-form reels and narrative voiceover clips for online campaigns and followers.",
    location: "Studio Creative Suite, Udaipur",
    date: "2026-08-01",
    featured: true,
  },
  {
    id: 9,
    image: "/first.jpg",
    category: "Events",
    title: "Live Concert Energy & Crowd Countdown",
    description: "Taking center stage with the microphone, orchestrating live cheers and introducing musical guests to thousands.",
    location: "Lake City Amphitheatre, Udaipur",
    date: "2026-05-18",
    featured: false,
  },
  {
    id: 10,
    image: "/cultural.jpg",
    category: "Events",
    title: "Royal Heritage Evening Anchor",
    description: "Guiding guests through an evening of classical performances and celebratory addresses in Udaipur.",
    location: "Heritage Courtyard, Udaipur",
    date: "2026-06-25",
    featured: false,
  },
];
