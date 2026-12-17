import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/homepage-v2/Reveal";
import { CAL } from "@/components/homepage-v2/tokens";
import s from "./sprint.module.css";

export const metadata: Metadata = {
  title: "A&P Media — Free 7-Day Intake Sprint",
  description:
    "For seven days, we message your Instagram followers for you. The ones who are ready land in your calendar as intake calls. Free.",
};

// Where the "Claim your free sprint" buttons go.
const CTA_URL = CAL;

const benefits = [
  {
    title: "Intakes in your calendar within 7 days",
    body: "Not “leads” or “engagement.” People who want to talk about working with you.",
  },
  {
    title: "Zero hours in your DMs",
    body: "We send every message and follow up. You get pinged when someone is ready to book.",
  },
  {
    title: "Conversations that sound like you",
    body: "Every follower gets a short personal video from you. No spammy scripts, no cold pitch.",
  },
  {
    title: "A clear view of your audience",
    body: "Every lead is tracked in your own client portal. You see exactly who is ready and who isn’t.",
  },
];

const steps = [
  { title: "Book a call", body: "We learn your niche and goals. Your sprint starts two to three days later." },
  { title: "Record one short video", body: "That’s your only task. We handle the rest." },
  { title: "Take your intake calls", body: "On day 7 we review every result together." },
];

const coaches = [
  { name: "Umit", photo: "/assets/sprint/umit.jpg", quote: "From zero clients to his first clients within weeks." },
  { name: "Melissa", photo: "/assets/sprint/melissa.jpg", quote: "From just starting out to new intakes every week." },
];

function ClaimButton({ large = false }: { large?: boolean }) {
  return (
    <a
      href={CTA_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${s.cta} ${large ? s.ctaLarge : ""}`}
    >
      Claim your free sprint <span aria-hidden="true">→</span>
    </a>
  );
}

export default function SprintPage() {
  return (
    <>
      <header className={s.header}>
        <Link href="/" aria-label="A&P Media home">
          <Image src="/assets/logo-web.png" alt="A&P Media" width={170} height={80} className={s.logo} priority />
        </Link>
      </header>

      <main>
        {/* Hero */}
        <section className={s.wrap}>
          <div className={s.video} role="img" aria-label="Video coming soon">
            <span className={s.play} aria-hidden="true">
              <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor">
                <path d="M15 7.27a2 2 0 0 1 0 3.46L3 17.66A2 2 0 0 1 0 15.93V2.07A2 2 0 0 1 3 .34z" />
              </svg>
            </span>
          </div>

          <div className={s.hero}>
            <h1 className={`${s.h1} rise`}>
              New intakes from your Instagram.
              <br />
              <span className={s.red}>For free.</span>
            </h1>
            <p className={`${s.lead} rise`} style={{ animationDelay: "100ms" }}>
              For seven days, we message your followers for you. The ones who are ready land in your calendar as
              intake calls. You just show up.
            </p>
            <div className="rise" style={{ animationDelay: "200ms" }}>
              <ClaimButton />
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className={s.panel}>
          <div className={s.panelInner}>
            <Reveal>
              <h2 className={s.h2}>Booked calls, not more views or clicks</h2>
              <p className={s.sub}>
                Your followers already know you and want your coaching, most of them have just never been asked. The
                sprint turns that quiet audience into real conversations and real intakes.
              </p>
            </Reveal>
            <div className={s.cards}>
              {benefits.map((b, i) => (
                <Reveal key={b.title} delay={i * 80} style={{ height: "100%" }}>
                  <div className={s.card}>
                    <div className={s.num}>{String(i + 1).padStart(2, "0")}</div>
                    <h3 className={s.cardTitle}>{b.title}</h3>
                    <p className={s.cardBody}>{b.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className={s.wrap}>
          <Reveal>
            <h2 className={s.h2}>Three steps. You record the video, I do the rest.</h2>
          </Reveal>
          <ol className={s.steps}>
            {steps.map((st, i) => (
              <li key={st.title}>
                <Reveal delay={i * 80} style={{ display: "flex", gap: 22 }}>
                  <span className={s.stepNum}>{i + 1}</span>
                  <div>
                    <h3 className={s.stepTitle}>{st.title}</h3>
                    <p className={s.stepBody}>{st.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        {/* Coaches */}
        <section className={s.wrap}>
          <Reveal>
            <h2 className={s.h2}>Real coaches I&apos;ve worked with</h2>
          </Reveal>
          <div className={s.coaches}>
            {coaches.map((c, i) => (
              <Reveal key={c.name} delay={i * 100} style={{ display: "flex", alignItems: "center", gap: 32 }}>
                <Image src={c.photo} alt={c.name} width={180} height={180} className={s.avatar} />
                <div>
                  <div className={s.coachName}>{c.name}</div>
                  <p className={s.coachQuote}>{c.quote}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className={s.wrap}>
          <Reveal>
            <div className={s.final}>
              <h2 className={s.finalTitle}>
                Your next clients already follow you.
                <br />
                <span className={s.red}>Let’s book them in.</span>
              </h2>
              <p className={s.finalSub}>Seven days. Free to start. You record one short video, I handle every DM.</p>
              <ClaimButton large />
            </div>
          </Reveal>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.footerInner}>
          <strong>A&amp;P Media</strong>
          <span>Client acquisition for online fitness coaches.</span>
        </div>
      </footer>
    </>
  );
}
