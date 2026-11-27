export interface VideoItem {
  id: string;
  title: string;
  category: "Radio Shows" | "Event Hosting" | "Celebrity Interactions" | "Behind The Scenes" | "Travel Videos";
  duration: string;
  thumbnail: string;
  description: string;
  videoUrl?: string; // sample mp4 or youtube embed
  views?: string;
  date: string;
  location: string;
  badge?: string;
}

export const videoItems: VideoItem[] = [
  {
    id: "vid-1",
    title: "Big Chai Live Broadcast: Morning Special on 92.7 BIG FM",
    category: "Radio Shows",
    duration: "1:45",
    thumbnail: "/images/gallery/radio/rj-studio.jpg",
    description: "RJ Anshuman behind the studio microphone during a high-energy morning broadcast, addressing listener call-ins and sharing Udaipur news.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    views: "18.4K",
    date: "Aug 2026",
    location: "BIG FM Studio, Udaipur",
    badge: "Radio Special",
  },
  {
    id: "vid-2",
    title: "Lakeside Cultural Night 2026: Grand Stage Opening Act",
    category: "Event Hosting",
    duration: "2:10",
    thumbnail: "/cultural.jpg",
    description: "High-octane stage anchoring, engaging an energetic crowd of thousands by the scenic shores of Fateh Sagar Lake in Udaipur.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    views: "34.2K",
    date: "May 2026",
    location: "Fateh Sagar, Udaipur",
    badge: "Live Stage",
  },
  {
    id: "vid-3",
    title: "Star Interaction: Candid Moments with Visiting Bollywood Guests",
    category: "Celebrity Interactions",
    duration: "1:30",
    thumbnail: "/celebrity.jpg",
    description: "Engaging conversations and witty impromptu banter with Bollywood stars visiting Rajasthan for a film promotional tour.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    views: "42.8K",
    date: "Jul 2026",
    location: "Udaipur",
    badge: "Celebrity",
  },
  {
    id: "vid-4",
    title: "Kumbalgarh Fort Heritage Expedition: Cinematic Travel Vlog",
    category: "Travel Videos",
    duration: "3:15",
    thumbnail: "/Kumbalgarh.jpg",
    description: "Walking the monumental 36-km defensive perimeter wall of Kumbalgarh Fort, capturing misty mountain ridges and folklore.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    views: "29.1K",
    date: "Jun 2026",
    location: "Kumbalgarh, Rajasthan",
    badge: "Travel Documentary",
  },
  {
    id: "vid-5",
    title: "Backstage Prep: Soundcheck & Script Run-Through",
    category: "Behind The Scenes",
    duration: "1:15",
    thumbnail: "/first.jpg",
    description: "A candid peek behind the curtains as RJ Anshuman reviews host cues, synchronizes with the sound engineer, and warms up.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    views: "15.6K",
    date: "Apr 2026",
    location: "Event Backstage, Udaipur",
    badge: "Behind The Scenes",
  },
  {
    id: "vid-6",
    title: "Corporate Excellence Gala: Awards & Stage Hosting",
    category: "Event Hosting",
    duration: "2:00",
    thumbnail: "/images/gallery/emcee/emcee-corporate.jpg",
    description: "Refined corporate stage hosting for an annual corporate summit, honoring top achievers with stage fanfare.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4",
    views: "12.3K",
    date: "Jun 2026",
    location: "Radisson Blu, Udaipur",
    badge: "Corporate Gala",
  },
];

