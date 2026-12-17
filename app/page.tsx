import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import h from "./home.module.css";

export const metadata: Metadata = {
  title: "A&P Media — 8 intake calls in 8 weeks. Guaranteed.",
  description:
    "We turn your Instagram profile into booked intake calls, all done for you. Miss it, and we keep working for free. Start with a free 7-day intake sprint.",
};

// Where every "Start my free 7-day intake sprint" button goes.
const SPRINT = "/sprint";

const coaches = [
  { name: "Melissa", src: "/assets/home/melissa.jpg" },
  { name: "Umit", src: "/assets/home/umit.jpg" },
  { name: "Rob", src: "/assets/home/rob.jpg" },
];

// 7 columns x 8 rows (one row per week); the column of the red dot is the booked call.
const bookedPerWeek = [3, 1, 5, 1, 2, 4, 1, 5];

const stats = [
  { value: "8", label: "booked intakes in 8 weeks, guaranteed" },
  { value: "5×", label: "posts a week, done for you" },
  { value: "4", label: "lead sources, one system" },
  { value: "7", label: "days to set up your intake engine" },
];

const without = [
  "Posting when you have time",
  "Views, but no enquiries",
  "Starting from scratch every month",
  "Content gone after 24 hours",
];
const withUs = [
  "Posting 5 days a week, done for you",
  "Content built for enquiries, not likes",
  "4 lead sources feeding one system",
  "Every post, DM and intake tracked",
];

const included = [
  { title: "8 intake calls in 8 weeks", body: "Miss it, and we keep working for free until you get there." },
  { title: "The Intake Engine", body: "The full client acquisition system, from 4 lead sources to a 12-month client." },
  { title: "Done-for-you content", body: "Scripts written from your brain-dumps, then editing and posting, 5 days a week." },
  { title: "Your personal dashboard", body: "Every post, DM, intake and client in one place, in the A&P Studio." },
  { title: "A new landing page", body: "Built around your free roadmap offer." },
  { title: "Direct contact", body: "WhatsApp access to Finn." },
];

function ArrowIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function SprintButton({ className = "" }: { className?: string }) {
  return (
    <Link href={SPRINT} className={`${h.redBtn} ${className}`}>
      Start my free 7-day intake sprint <ArrowIcon size={18} />
    </Link>
  );
}

function Avatars({ big = false }: { big?: boolean }) {
  return (
    <div className={`${h.avatars} ${big ? h.avatarsBig : ""}`}>
      {coaches.map((c) => (
        <Image key={c.name} src={c.src} alt={c.name} width={150} height={150} className={h.avatar} />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className={h.page}>
      {/* Nav */}
      <header className={h.navWrap}>
        <nav className={h.nav}>
          <Link href="/" aria-label="A&P Media home" className={h.navLogo}>
            <Image src="/assets/home/logo-white.png" alt="A&P Media" width={568} height={159} priority />
          </Link>
          <Link href={SPRINT} className={h.navBtn}>
            <span className={h.navLong}>Start my free 7-day intake sprint</span>
            <span className={h.navShort}>Free intake sprint</span>
            <ArrowIcon size={15} />
          </Link>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <div className={`${h.container} ${h.hero}`}>
          <div className={h.heroCopy}>
            <h1 className={h.h1}>
              8 intake calls in <span className={h.nowrap}>8 weeks.</span>
              <br />
              <strong className={h.red}>Guaranteed.</strong>
            </h1>
            <p className={h.heroLead}>
              We turn your Instagram profile into booked intake calls — all done for you, with the full schedule
              method. Miss it, and we keep working for free.
            </p>
            <SprintButton />
            <div className={h.proof}>
              <Avatars />
              <p>Helped coaches go from zero to their first intakes.</p>
            </div>
          </div>

          <div className={h.gridCard} aria-hidden="true">
            <div className={h.gridHead}>
              <span>Your next 8 weeks</span>
              <span className={h.legend}>
                <i /> Intake call booked
              </span>
            </div>
            <div className={h.dots}>
              {bookedPerWeek.flatMap((col, row) =>
                Array.from({ length: 7 }, (_, c) => (
                  <span
                    key={`${row}-${c}`}
                    className={c === col ? h.dotOn : h.dot}
                    style={{ "--i": row * 7 + c, "--r": row } as React.CSSProperties}
                  />
                ))
              )}
            </div>
            <p className={h.gridFoot}>One booked call a week, for 8 weeks</p>
          </div>
        </div>

        {/* Stats */}
        <div className={h.statsBand}>
          <div className={`${h.container} ${h.stats}`}>
            {stats.map((s, i) => (
              <div key={s.label} className={h.stat} data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                <div className={h.statValue}>{s.value}</div>
                <div className={h.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Problem */}
        <div className={`${h.container} ${h.problem}`}>
          <div data-reveal>
            <h2 className={h.h2}>
              You’re a great coach. Your calendar just isn’t full.
            </h2>
            <p className={h.problemLead}>
              The gap isn’t your coaching. It’s content, follow-up and automation — and those take hours you don’t
              have.
            </p>
          </div>
          <div className={h.compare} data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
            <ul className={h.colWithout}>
              <li className={h.colHead}>Without a system</li>
              {without.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <ul className={h.colWith}>
              <li className={h.colHead}>With A&amp;P Media</li>
              {withUs.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* What's included */}
        <div className={h.white}>
          <div className={`${h.container} ${h.system}`}>
            <div data-reveal>
              <h2 className={`${h.h2} ${h.purple}`}>One managed system, all you do is film.</h2>
              <p className={h.systemLead}>
                For each topic, you brain-dump what only you know into the A&amp;P Studio, the same dashboard where
                you track your results. We turn it into scripts. Everything else between your phone and a booked call
                is ours.
              </p>
            </div>
            <ol className={h.list}>
              {included.map((it, i) => (
                <li key={it.title} data-reveal>
                  <span className={h.listNum}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{it.title}</h3>
                    <p>{it.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Proof + about */}
        <div className={`${h.container} ${h.about}`}>
          <div data-reveal>
            <h2 className={h.h3}>Helped coaches go from zero to their first intakes.</h2>
            <Avatars big />
          </div>
          <div className={h.aboutCard} data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
            <Image src="/assets/home/finn.jpg" alt="Finn" width={274} height={274} className={h.finn} />
            <div>
              <h3 className={h.aboutTitle}>Built by Finn, 17</h3>
              <p className={h.aboutBody}>
                Started at 15 with personal trainers in the Netherlands. You get WhatsApp access to me directly, and a
                guarantee that answers the age question.
              </p>
              <Link href="/about" className={h.whiteBtn}>
                About me <ArrowIcon size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className={`${h.container} ${h.final}`} data-reveal>
          <h2 className={h.finalTitle}>
            Ready for a <strong className={h.red}>full calendar?</strong>
          </h2>
          <p className={h.finalLead}>Get your first intakes from followers you already have. Free, in 7 days.</p>
          <SprintButton />
        </div>
      </main>

      <ScrollReveal pendingClass={h.pending} shownClass={h.shown} />

      <footer className={h.footer}>
        <div className={`${h.container} ${h.footerInner}`}>
          <p>© 2026 A&amp;P Media — Articulate words, purposeful impact.</p>
          <div className={h.footerLinks}>
            <Link href="/partner">Become a partner</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/algemene-voorwaarden">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
