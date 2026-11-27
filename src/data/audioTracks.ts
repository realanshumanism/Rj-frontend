export interface AudioTrack {
  id: string;
  title: string;
  category: "RJ Intro" | "Morning Show Promo" | "Radio Highlights" | "Voice Pack" | "Event Hosting Highlights";
  duration: string;
  durationSeconds: number;
  description: string;
  src: string;
  station?: string;
  badge?: string;
  isSample?: boolean;
}

export const audioTracks: AudioTrack[] = [
  {
    id: "track-1",
    title: "Big Chai with Anshuman - Morning Show Promo",
    category: "Morning Show Promo",
    duration: "2:14",
    durationSeconds: 134,
    description: "The official morning signature broadcast promo on 92.7 BIG FM Udaipur, setting an energizing tone for the city.",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    station: "92.7 BIG FM",
    badge: "Flagship Show",
    isSample: true,
  },
  {
    id: "track-2",
    title: "Signature Radio Intro & Listener Call-in",
    category: "RJ Intro",
    duration: "1:48",
    durationSeconds: 108,
    description: "Classic on-air greeting, witty morning banter, and spontaneous listener interaction live from the studio booth.",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    station: "92.7 BIG FM",
    badge: "Live Radio",
    isSample: true,
  },
  {
    id: "track-3",
    title: "Commercial & Corporate Voice Reel",
    category: "Voice Pack",
    duration: "1:32",
    durationSeconds: 92,
    description: "Versatile vocal modulation demonstrating warm commercial narration, energetic punchlines, and promo deliveries.",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    station: "Studio Voice Pack",
    badge: "Voice Pack",
    isSample: true,
  },
  {
    id: "track-4",
    title: "Lake City Cultural Festival - Live Stage Anchor",
    category: "Event Hosting Highlights",
    duration: "2:05",
    durationSeconds: 125,
    description: "Electrifying crowd countdown, artist introductions, and high-energy stage presence at the Udaipur Lakeside Cultural Fest.",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    station: "Live Concert Stage",
    badge: "Stage Hosting",
    isSample: true,
  },
  {
    id: "track-5",
    title: "Udaipur Heritage & Monsoons Storytelling",
    category: "Radio Highlights",
    duration: "2:30",
    durationSeconds: 150,
    description: "An evocative audio diary celebrating Lake Pichola, Rajasthani heritage, and the charm of Mewar.",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    station: "Radio Feature",
    badge: "Storytelling",
    isSample: true,
  },
];

