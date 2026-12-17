import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "../ScrollReveal";
import { ArrowIcon, SiteFooter, SiteNav, SprintButton } from "@/components/site/Site";
import h from "../home.module.css";
import a from "./about.module.css";

export const metadata: Metadata = {
  title: "About Finn — A&P Media",
  description:
    "I'm Finn. I started A&P Media at 15 to help fitness coaches get clients. Every coach whose calendar we fill brings that mission one step closer.",
};

// Where the "Contact me" button goes.
const CONTACT = "https://cal.com/finn-ap-media/sprint-call";

const journey = [
  { title: "Writing", body: "A tech blog, then writing for an American tech company.", photo: "/assets/about/journey-1.jpg" },
  { title: "Websites for trainers", body: "Sites and blogs for local personal trainers. A&P Media is born.", photo: "/assets/about/journey-2.jpg" },
  { title: "Websites and ads", body: "Including a four-location gym chain, Energize Gym.", photo: "/assets/about/journey-3.jpg" },
  { title: "Online fitness coaches", body: "I love fitness. Coaches needed clients. The full schedule method was the result.", photo: "/assets/about/journey-4.jpg" },
];

const rules = [
  { title: "Done for you", body: "I don’t coach you through it. I do the work." },
  { title: "Results or I keep going", body: "Miss the promise, and I keep working for free until you get there." },
  { title: "Your account comes first", body: "No bought followers, no fake testimonials, nothing that risks a block." },
  { title: "You show up too", body: "I only work with coaches who film at least 5 times a week." },
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function About() {
  return (
    <div className={h.page}>
      <SiteNav />

      <main>
        {/* Hero */}
        <div className={a.hero}>
          <Image src="/assets/about/hero-finn.jpg" alt="" fill priority sizes="100vw" className={a.heroBg} />
          <div className={a.heroShade} />
          <div className={`${h.container} ${a.heroInner}`}>
            <h1 className={a.heroTitle}>
              Building Europe’s <span className={h.red}>biggest</span> fitness marketing company.
            </h1>
            <p className={a.heroLead}>
              I’m Finn. I started A&amp;P Media at 15 to help fitness coaches get clients. Every coach whose calendar we
              fill brings that mission one step closer.
            </p>
            <div>
              <a href={CONTACT} target="_blank" rel="noopener noreferrer" className={h.redBtn}>
                Contact me <ArrowIcon size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Story */}
        <div className={`${h.container} ${a.story}`}>
          <h2 className={h.h2} data-reveal>
            Building the biggest fitness marketing company in Europe.
          </h2>
          <div className={a.storyText} data-reveal style={delay(120)}>
            <p>
              I started A&amp;P Media at 15, building websites for personal trainers in the Netherlands. After a year I
              pivoted to helping online fitness coaches.
            </p>
            <p>
              So I interviewed them to build my service, their answers were always the same. They didn’t know what to
              post, and DMing leads ate their whole day.
            </p>
            <p className={a.storyStrong}>
              So I built a system that runs all that for you. Content, DMs and most importantly, booked intakes and more
              clients.
            </p>
          </div>
        </div>

        {/* Journey */}
        <div className={h.white}>
          <div className={`${h.container} ${a.journey}`}>
            <h2 className={`${h.h2} ${h.purple}`} data-reveal>
              My entrepreneurial journey
            </h2>
            <ol className={a.steps}>
              {journey.map((j, i) => (
                <li key={j.title} className={i === journey.length - 1 ? a.stepNow : ""} data-reveal style={delay(i * 110)}>
                  <span className={a.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                  <Image src={j.photo} alt="" width={188} height={296} className={a.stepPhoto} />
                  <h3>{j.title}</h3>
                  <p>{j.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Rules */}
        <div className={a.rulesBand}>
          <div className={`${h.container} ${a.rulesWrap}`}>
            <div data-reveal>
              <p className={a.eyebrow}>
                <i /> What I stand for
              </p>
              <h2 className={`${h.h2} ${h.purple}`}>Four rules I don’t break.</h2>
            </div>
            <div className={a.rules}>
              {rules.map((r, i) => (
                <div key={r.title} className={`${a.rule} ${i === rules.length - 1 ? a.ruleDark : ""}`} data-reveal style={delay(i * 110)}>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className={`${h.container} ${h.final}`} data-reveal>
          <h2 className={h.finalTitle}>
            Let’s fill your <span className={h.red}>calendar.</span>
          </h2>
          <p className={h.finalLead}>Get your first intakes from followers you already have. Free, in 7 days.</p>
          <SprintButton />
        </div>
      </main>

      <ScrollReveal pendingClass={h.pending} shownClass={h.shown} />
      <SiteFooter />
    </div>
  );
}
