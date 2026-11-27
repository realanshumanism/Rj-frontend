export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  date: string;
  readTime: string;
  category: "Radio Stories" | "Travel" | "Events" | "Lifestyle" | "Behind The Scenes";
  coverImage: string;
  tags: string[];
  author: string;
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    slug: "behind-the-mic-92-7-big-fm-morning-show",
    title: "Behind the Mic: What Happens Before the 'On Air' Light Glows at 92.7 BIG FM",
    excerpt: "From 6:00 AM coffee and city headlines to fine-tuning voice modulations, explore the early morning routine that shapes 'Big Chai with Anshuman'.",
    content: [
      "Every morning at 6:15 AM, while Udaipur is still wrapped in quiet mist rising off Lake Pichola, the studio door clicks shut, the audio console hums to life, and the red 'ON AIR' indicator enters standby mode.",
      "Hosting a flagship morning broadcast like 'Big Chai with Anshuman' is not merely about playing popular tracks or reading daily headlines. It is about emotional tuning. The listeners tuning in on their car radios, in kitchen corners, or through smart speakers are looking for positivity to power their day.",
      "Our pre-show routine starts with scanning local developments across southern Rajasthan, curating listener voice notes, and identifying one central thought or conversational spark for the day. Whether it's discussing a newly opened heritage viewpoint or addressing a civic initiative, authenticity is the golden rule.",
      "When that microphone slider pushes up and the clock strikes 7:00 AM, the goal is simple: make every listener feel like they are having a warm cup of morning chai with their trusted friend.",
    ],
    date: "2026-08-10",
    readTime: "4 min read",
    category: "Radio Stories",
    coverImage: "/rj.jpg",
    tags: ["Radio", "92.7 BIG FM", "Morning Show", "Udaipur", "Broadcasting"],
    author: "RJ Anshuman",
    featured: true,
  },
  {
    id: "blog-2",
    slug: "kumbalgarh-fort-walking-the-great-wall-of-mewar",
    title: "Kumbalgarh Fort: Walking the World's Second-Longest Wall Through A Storyteller's Eyes",
    excerpt: "Hidden bastions, Rajput architecture, and misty mountain winds — why Kumbalgarh remains one of the most cinematic travel experiences in Rajasthan.",
    content: [
      "Standing on the ramparts of Kumbalgarh Fort as the morning clouds sweep over the Aravalli hills, you realize why Mewar's history was forged with unyielding resilience.",
      "Extending over 36 kilometers, this monumental stone wall is the second longest continuous wall in the world after the Great Wall of China. As a travel blogger and documentarian, walking these ancient cobblestone tracks offers more than scenic vistas — it tells tales of Maharana Kumbha's architectural genius.",
      "During our documentary shoot, we focused on lesser-known bastions and the Badal Mahal (Palace of Clouds) perched at the pinnacle. The panoramic 360-degree viewpoint lets you overlook the rugged Thar desert fringes on one side and the lush green valleys of Mewar on the other.",
      "If you're visiting, plan your timing for the golden hour just before sunset, when the light and sound show brings stone arches to life with royal ballads.",
    ],
    date: "2026-07-28",
    readTime: "5 min read",
    category: "Travel",
    coverImage: "/Kumbalgarh.jpg",
    tags: ["Travel", "Kumbalgarh", "Rajasthan Heritage", "Vlogging", "Culture"],
    author: "RJ Anshuman",
    featured: true,
  },
  {
    id: "blog-3",
    slug: "mastering-live-stage-anchoring-energy-flow-and-crowd-connection",
    title: "From the Booth to the Stage: How Live Anchoring Demands Instant Improvisation",
    excerpt: "In a studio, you speak to an unseen friend. On stage in front of 5,000 spectators, every second is live, dynamic, and charged with unpredictability.",
    content: [
      "One question I am frequently asked during events in Udaipur is: 'What is more challenging — morning radio hosting or anchoring a massive live event?'",
      "The truth is they tap into completely complementary faculties. In the radio studio, your intimacy and tone carry the entire emotional weight because listeners have no visual cues. On stage, your body language, eye contact, and pacing become fifty percent of the performance.",
      "At the Lakeside Cultural Festival, an unexpected technical glitch delayed the headline musical performance by seven minutes. A silent stage can kill an evening's momentum within twenty seconds. By stepping in, interacting with front-row families, launching an impromptu Udaipur trivia contest, and rallying applause for the sound technicians, we turned a nerve-wracking pause into one of the most memorable segments of the night.",
      "Great stage hosting is never about following a static script — it is about reading the room's energy and guiding it upward.",
    ],
    date: "2026-06-20",
    readTime: "4 min read",
    category: "Events",
    coverImage: "/first.jpg",
    tags: ["Anchoring", "Stage Host", "Live Events", "Public Speaking"],
    author: "RJ Anshuman",
    featured: true,
  },
  {
    id: "blog-4",
    slug: "secrets-of-udaipur-heritage-lakeside-diaries",
    title: "Secrets of Udaipur: Historic Ghats, Local Chai Stalls & Lake City Nuances",
    excerpt: "Beyond the luxury palaces lie the beating heart and timeless lanes of Udaipur. A cultural guide to exploring the City of Lakes like a resident.",
    content: [
      "There is the Udaipur of postcard brochures — sparkling Lake Palace reflections, marble cupolas, and luxury boats. And then there is the living, breathing Udaipur that wakes up along Ambrai Ghat and Gangaur Ghat at dawn.",
      "Whenever listeners ask for my recommendations on where to experience authentic Lake City vibes, I always point them away from congested tourist corridors toward the quiet steps near Hanuman Ghat. Here, morning swimmers greet each other in classic Mewari dialect while vendors brew fragrant ginger and cardamom chai in copper kettles.",
      "Exploring Udaipur as a resident means appreciating the balance between centuries-old Rajput tradition and contemporary cafe culture. It's an atmosphere that continually feeds my storytelling.",
    ],
    date: "2026-05-15",
    readTime: "3 min read",
    category: "Lifestyle",
    coverImage: "/udaipur_first.jpg",
    tags: ["Udaipur", "City of Lakes", "Rajasthan", "Lifestyle", "Local Culture"],
    author: "RJ Anshuman",
  },
  {
    id: "blog-5",
    slug: "celebrity-interviews-finding-the-human-behind-the-stardom",
    title: "Behind the Scenes of Celebrity Interviews: Uncovering Real Conversations",
    excerpt: "How to move past rehearsed PR statements and create authentic, engaging dialogue with Bollywood stars and cultural icons.",
    content: [
      "When notable personalities and cinema stars visit Udaipur for shoots or promotional press runs, the interview environment is often fast-paced and tightly managed.",
      "The easiest pitfall for an interviewer is asking standard, repetitive questions that have already been answered twenty times that week. My approach on 92.7 BIG FM has always been rooted in finding the human behind the spotlight.",
      "Ask them about their first reaction to Rajasthani dal baati churma, their favorite song when they're driving alone, or a childhood memory they haven't thought about in years. When the interviewee smiles and lets their guard down, that's when genuine magic happens on air.",
    ],
    date: "2026-04-12",
    readTime: "4 min read",
    category: "Behind The Scenes",
    coverImage: "/celebrity.jpg",
    tags: ["Celebrity", "Interview", "Radio Host", "BTS", "Media"],
    author: "RJ Anshuman",
  },
  {
    id: "blog-6",
    slug: "voice-health-and-daily-habits-for-creative-creators",
    title: "Vocal Longevity: How Professional Radio Hosts Care for Their Primary Instrument",
    excerpt: "Daily hydration rituals, vocal warmups, and wellness habits that keep your voice crisp and energetic day after day.",
    content: [
      "Your voice is a physical muscle. Broadcasters, anchors, and content creators often underestimate vocal fatigue until a sore throat hits right before an important three-day wedding anchoring gig or a four-hour morning show.",
      "Over years behind the microphone, I have developed a few non-negotiable rules: lukewarm water with honey and tulsi every morning, avoiding icy beverages right before broadcasts, and doing gentle lip trills and tongue twisters for five minutes before entering the booth.",
      "Pair that with regular cardio fitness, and your lung capacity and breath control on stage will double.",
    ],
    date: "2026-03-02",
    readTime: "3 min read",
    category: "Radio Stories",
    coverImage: "/cultural.jpg",
    tags: ["Voice Training", "Broadcasting", "Wellness", "Creator Tips"],
    author: "RJ Anshuman",
  },
];

