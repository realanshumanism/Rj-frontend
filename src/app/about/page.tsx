import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import AboutDynamicSections from "@/components/AboutDynamicSections";

export default function About() {
  const experienceHighlights = [
    'Hosting the popular morning radio show "Big Chai with Anshuman" (7 AM – 11 AM), creating engaging and relatable content for Udaipur audiences.',
    "Conceptualising, scripting, and producing radio content, special programming, promotional campaigns, and digital stories.",
    "Creating on-ground and digital content for Big FM's pan-India initiatives and campaigns.",
    "Hosting celebrity interactions, interviews, public engagements, and special radio features.",
    "Representing the station at major events, campaigns, and out-of-station assignments.",
  ];

  const radioJourney = [
    "Began my radio journey in 2016 with an Australian FM station.",
    "Joined 92.7 BIG FM in January 2019 and have since been associated with radio broadcasting, content creation, and audience engagement.",
  ];

  const skills = [
    "Radio Broadcasting & Show Hosting",
    "Event Anchoring & Live Presentation",
    "Digital Content Creation",
    "Scriptwriting & Creative Storytelling",
    "Celebrity Interviews & Public Engagement",
    "Campaign Conceptualisation & Execution",
    "Video Hosting & On-ground Reporting",
    "Audience Engagement & Communication",
  ];

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#171717] text-white">
        <section className="border-b border-[#2A2A2A] bg-[#171717] px-6 pb-12 pt-32 text-center sm:pb-16 sm:pt-40">
          <div className="mx-auto max-w-4xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF9F1C]">
              About
            </p>
            <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
              Anshuman Dwivedi
            </h1>
            <span className="mx-auto block h-1 w-12 rounded-full bg-[#FF5A1F]" />
          </div>
        </section>

        <section className="px-6 py-14 sm:py-20">
          <div className="mx-auto max-w-4xl space-y-6 text-base leading-8 text-[#D1D1D1] sm:text-lg sm:leading-9">
            <p>
              Popularly known as <strong className="text-white">RJ Anshuman</strong>, I am a Radio Jockey, Anchor, Host, Storyteller, Writer, Traveller, and a curious soul who believes that life is all about exploring, learning, and evolving.
            </p>

            <p>
              Originally from Gorakhpur, Uttar Pradesh, and currently based in the beautiful City of Lakes, Udaipur, Rajasthan, I have always been fascinated by people, places, stories, and the little things that make life interesting.
            </p>

            <p>
              Writing has been a part of my journey since 2011, with a special inclination towards poetry, ghazals, nazms, and storytelling. My passion for communication and connecting with people extends beyond the microphone to hosting events, anchoring occasions, engaging audiences, and bringing stories to life.
            </p>

            <p>
              Beyond my professional interests, I enjoy travelling, discovering new places, exploring technology and artificial intelligence, experimenting with creativity, and learning something new every day.
            </p>

            <p>
              I have a keen interest in journalism, communication, travel, technology, personal development, and the art of storytelling. I believe in sharing knowledge, exchanging perspectives, and inspiring people through meaningful conversations and experiences.
            </p>

            <p>
              For me, life is not about fitting into one identity. It&apos;s about embracing different passions, staying curious, and continuously discovering new versions of yourself.
            </p>

            <p className="border-l-4 border-[#FF5A1F] pl-5 font-bold text-white sm:pl-6">
              A communicator by profession, a storyteller by heart, an explorer by nature, and a learner for life.
            </p>
          </div>
        </section>

        <section className="border-y border-[#2A2A2A] bg-[#1F1F1F] px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <SectionHeading badge="Career" title="Professional Experience" />

            <div className="grid gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-[#333333] bg-[#222222] p-6 sm:p-8">
                <h3 className="text-xl font-black leading-snug text-white sm:text-2xl">
                  92.7 BIG FM | Radio Jockey &amp; Digital Content Creator
                </h3>
                <p className="mt-2 text-sm font-semibold text-[#FF9F1C]">
                  January 2019 – Present | Udaipur, Rajasthan
                </p>
                <ul className="mt-6 space-y-4 text-sm leading-7 text-[#D1D1D1]">
                  {experienceHighlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5A1F]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-2xl border border-[#333333] bg-[#222222] p-6 sm:p-8">
                <h3 className="text-xl font-black leading-snug text-white sm:text-2xl">
                  Radio Journey | 2016 – Present
                </h3>
                <ul className="mt-6 space-y-4 text-sm leading-7 text-[#D1D1D1]">
                  {radioJourney.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5A1F]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <AboutDynamicSections />

        <section className="px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <SectionHeading badge="Expertise" title="Core Skills" />
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-xl border border-[#333333] bg-[#222222] px-4 py-4 text-sm font-semibold leading-6 text-[#D1D1D1]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
