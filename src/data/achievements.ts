export interface Achievement {
  id: string;
  year: string;
  title: string;
  organization: string;
  category: "Award" | "Radio Milestone" | "Stage Host" | "Brand Collaboration";
  description: string;
  badge: string;
}

export const achievementsData: Achievement[] = [
  {
    id: "ach-1",
    year: "2024 - Present",
    title: "Host of Flagship Morning Show 'Big Chai with Anshuman'",
    organization: "92.7 BIG FM Udaipur",
    category: "Radio Milestone",
    description: "Spearheading Udaipur's beloved prime morning drive radio slot, establishing deep daily listener engagement across Southern Rajasthan.",
    badge: "Prime Morning Slot",
  },
  {
    id: "ach-2",
    year: "2025",
    title: "Lead Anchor - Udaipur Lakeside Cultural Festival",
    organization: "Department of Tourism & Cultural Affairs",
    category: "Stage Host",
    description: "Anchored the inaugural ceremonies and main concert evenings before thousands of attendees at Fateh Sagar, receiving widespread acclaim.",
    badge: "5,000+ Audience",
  },
  {
    id: "ach-3",
    year: "2025",
    title: "Regional Voice & Media Impact Recognition",
    organization: "Rajasthan Radio & Media Honors",
    category: "Award",
    description: "Recognized for innovative community storytelling, civic awareness segments, and listener engagement during morning broadcasts.",
    badge: "Broadcast Excellence",
  },
  {
    id: "ach-4",
    year: "2024 - 2026",
    title: "Celebrity Media Host for Rajasthan Film Promotions",
    organization: "Entertainment & Film PR Partnerships",
    category: "Radio Milestone",
    description: "Conducted exclusive on-air and video interviews with prominent Bollywood actors, filmmakers, and folk artists touring Udaipur.",
    badge: "Celebrity Interaction",
  },
  {
    id: "ach-5",
    year: "2024 - 2026",
    title: "Over 100+ Live Stage & Corporate Gala Events Hosted",
    organization: "Corporate & Private Event Organizers",
    category: "Stage Host",
    description: "Delivering polished stage presence across wedding sangeets, corporate summits, product launches, and annual conventions in Rajasthan.",
    badge: "100+ Live Events",
  },
  {
    id: "ach-6",
    year: "2025 - 2026",
    title: "Brand Ambassador & Digital Campaign Collaborations",
    organization: "Regional Hospitality & Lifestyle Brands",
    category: "Brand Collaboration",
    description: "Partnered with hospitality chains, retail landmarks, and regional tourism campaigns to deliver authentic voiceover and social reel stories.",
    badge: "Brand Impact",
  },
];

