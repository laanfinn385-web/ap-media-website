import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import { ArrowIcon, SiteFooter, SiteNav, SprintButton } from "@/components/site/Site";
import h from "./home.module.css";

export const metadata: Metadata = {
  title: "A&P Media | Instagram Marketing for Online Fitness Coaches",
  description:
    "Marketing for online fitness coaches. We've helped coaches go from zero to their first real intakes and clients from Instagram with the Full Schedule Method.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "A&P Media | Instagram Marketing for Online Fitness Coaches",
    description:
      "Marketing for online fitness coaches. We've helped coaches go from zero to their first real intakes and clients from Instagram with the Full Schedule Method.",
    url: "/",
    siteName: "A&P Media",
    type: "website",
  },
};


const coaches = [
  { name: "Melissa", src: "/assets/home/melissa.jpg" },
  { name: "Umit", src: "/assets/home/umit.jpg" },
  { name: "Rob", src: "/assets/home/rob.jpg" },
];

// 8 weeks from Mon 21 Dec 2026; the weekday (0 = Mon) of each week's booked intake call.
const bookedPerWeek = [3, 1, 5, 1, 2, 4, 1, 5];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const calendarDays = Array.from({ length: 56 }, (_, i) => {
  const d = new Date(2026, 11, 21 + i);
  const day = d.getDate();
  return day === 1 ? `${MONTHS[d.getMonth()]} 1` : String(day);
});

function PhoneCalendar() {
  return (
    <div className={h.phoneWrap} aria-hidden="true">
      <div className={h.rings}>
        <i />
        <i />
        <i />
      </div>
      <div className={`${h.float} ${h.floatMsg}`}>
        <div className={h.msgHead}>
          <span className={h.igIcon}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <strong>New message</strong>
          <span className={h.msgTime}>2m</span>
        </div>
        <p className={h.msgBubble}>Saw your reel. How do I start working with you?</p>
      </div>
      <div className={`${h.float} ${h.floatBooked}`}>
        <span className={h.bookedIcon}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="16" rx="2.5" />
            <path d="M3 10h18M8 3v4M16 3v4M9 15.5l2 2 4-4" />
          </svg>
        </span>
        <span>
          <strong>Intake call booked</strong>
          <small>From an Instagram DM · now</small>
        </span>
      </div>
      <div className={`${h.float} ${h.floatViews}`}>
        <span className={h.viewsIcon}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />
          </svg>
        </span>
        <span>
          <strong>150K+ views</strong>
          <small>in the first 2 months</small>
        </span>
      </div>
      <div className={h.phone}>
        <div className={h.screen}>
          <div className={h.status}>
            <span>9:41</span>
            <i className={h.island} />
            <span className={h.statusIcons}>
              <svg width="18" height="11" viewBox="0 0 18 11" fill="currentColor">
                <rect x="0" y="7" width="3" height="4" rx="1" />
                <rect x="5" y="5" width="3" height="6" rx="1" />
                <rect x="10" y="2.5" width="3" height="8.5" rx="1" />
                <rect x="15" y="0" width="3" height="11" rx="1" />
              </svg>
              4G
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M1.5 4.2a9.5 9.5 0 0 1 13 0M4.2 7a5.6 5.6 0 0 1 7.6 0" />
                <circle cx="8" cy="10" r="1" fill="currentColor" stroke="none" />
              </svg>
              <span className={h.battery}><i /></span>
            </span>
          </div>
          <div className={h.calBar}>
            <span className={h.calBtn}>Today</span>
            <span className={h.calArrows}>
              <svg width="8" height="12" viewBox="0 0 8 12" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6.5 1 1.5 6l5 5" /></svg>
              <svg width="8" height="12" viewBox="0 0 8 12" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m1.5 1 5 5-5 5" /></svg>
            </span>
            <span className={h.calTitle}>Dec 2026 — Feb 2027</span>
            <span className={h.calBtn}>
              Month
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m1 1 4 4 4-4" /></svg>
            </span>
          </div>
          <div className={h.cal}>
            {WEEKDAYS.map((w) => (
              <span key={w} className={h.calHead}>{w}</span>
            ))}
            {calendarDays.map((label, i) => {
              const row = Math.floor(i / 7);
              const col = i % 7;
              return (
                <span key={i} className={`${h.calCell} ${col > 4 ? h.calWeekend : ""}`}>
                  <span className={i === 0 ? h.calToday : undefined}>{label}</span>
                  {bookedPerWeek[row] === col && (
                    <span className={h.calEvent} style={{ "--r": row } as React.CSSProperties}>
                      Intake call
                    </span>
                  )}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

const stats = [
  { value: "150K+", label: "views generated" },
  { value: "20K+", label: "profile visits" },
  { value: "50+", label: "conversations started" },
  { value: "~20 hrs", label: "saved per week" },
];

const keeps = [
  { tag: "Clients", title: "8 booked intakes in 8 weeks", body: "Miss it, and I keep working for free.", dark: true },
  { tag: "Audience", title: "~150K views per coach", note: "*In the first 2 months", body: "People who now know you, and keep watching." },
  { tag: "Time", title: "~20 hours a week back", body: "Scripting, editing, posting and DMs are all handled." },
  { tag: "System", title: "Yours to keep", body: "The Intake Engine, your landing page and dashboard. You keep all of it." },
];

const steps = [
  { title: "Free 7-day intake sprint", body: "We DM your existing followers and book intakes. Then a review call on day 7." },
  { title: "Live in 7 days", body: "Your Intake Engine, landing page and content plan, built in a week." },
  { title: "8 weeks to 8 intakes", body: "We post, follow up and track every intake. You coach." },
];

const results = [
  {
    name: "Melissa",
    photo: "/assets/home/melissa.jpg",
    about: "Busy-mum coach · 0 intakes from IG before",
    numbers: [["220K", "views"], ["3800", "profile visits"], ["50", "conversations"], ["9", "intakes"]],
  },
  {
    name: "Umit",
    photo: "/assets/home/umit.jpg",
    about: "Busy-adults coach · never posted on IG before",
    numbers: [["50K", "views"], ["1000", "profile visits"], ["40", "conversations"], ["8", "intakes"]],
  },
];

// [what you need, hire it yourself, highlight the A&P tick in red]
const hireRows: [string, string, boolean][] = [
  ["Reel editor (20 a month)", "~$1,000/month", false],
  ["DM setter", "~$800–1,200/month", false],
  ["Strategy, scripting, landing page, automations", "Extra", false],
  ["Managing all of them", "Your time", false],
  ["Intake guarantee", "×", true],
];

const faqs = [
  {
    q: "How much do I have to film?",
    a: "At least 5 videos a week. For each topic you brain-dump what you know in the A&P Studio, we write the scripts, and we handle the editing, posting and DMs.",
  },
  {
    q: "What if I don’t get 8 intakes?",
    a: "Then we keep working for free until you reach 8. The guarantee is extra work, not a refund, and it applies as long as you keep your side of the deal, like filming 5 videos a week.",
  },
  {
    q: "Do I need a big following?",
    a: "No. Umit had never posted on Instagram before he started. The sprint starts with the followers you already have, and the content brings in new ones.",
  },
  {
    q: "Is my account safe?",
    a: "Yes. We only use your account for the agreed work. We never buy followers or fake testimonials, and never do anything that knowingly risks a block.",
  },
  {
    q: "What do I keep if I stop?",
    a: "Your Intake Engine, your landing page and your dashboard, plus all the content we made for you once it’s paid for.",
  },
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

function Check({ red = false }: { red?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={red ? "#ff3131" : "#430074"} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-label="Included">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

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

function Avatars() {
  return (
    <div className={h.avatars}>
      {coaches.map((c) => (
        <Image key={c.name} src={c.src} alt={c.name} width={150} height={150} className={h.avatar} />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className={h.page}>
      <SiteNav />

      <main>
        {/* Hero */}
        <div className={`${h.container} ${h.hero}`}>
          <div className={h.heroCopy}>
            <h1 className={h.h1}>
              8 intake calls in <span className={h.nowrap}>8 weeks.</span>
              <br />
              <strong className={`${h.red} ${h.underlined}`}>
                Guaranteed.
                <svg className={h.swoosh} viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M3 15 C 70 6, 170 3, 297 9" pathLength={1} />
                </svg>
              </strong>
            </h1>
            <p className={h.heroLead}>
              Plus the audience, the system and the 20 hours a week that come with it. All done for you. You just
              film.
            </p>
            <SprintButton />
            <div className={h.proof}>
              <Avatars />
              <p>Helped coaches go from zero to their first intakes.</p>
            </div>
          </div>

          <PhoneCalendar />
        </div>

        {/* Results after 2 months */}
        <div className={h.statsBand}>
          <div className={h.container}>
            <h2 className={h.statsTitle} data-reveal>
              What every client gets after <span className={h.red}>just 2 months.</span>
            </h2>
            <div className={h.stats}>
              {stats.map((s, i) => (
                <div key={s.label} className={h.stat} data-reveal style={delay(i * 90)}>
                  <div className={h.statValue}>{s.value}</div>
                  <div className={h.statLabel}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Problem */}
        <div className={`${h.container} ${h.problem}`}>
          <div data-reveal>
            <h2 className={h.h2}>
              You’re a great coach. Your calendar just isn’t full.
            </h2>
            <p className={h.problemLead}>
              The gap isn’t your coaching. It’s content, follow-up and automation, and those take hours you don’t
              have.
            </p>
          </div>
          <div className={h.compare} data-reveal style={delay(120)}>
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

        {/* Four things you keep */}
        <div className={h.white}>
          <div className={`${h.container} ${h.keepWrap}`}>
            <h2 className={`${h.h2} ${h.purple} ${h.narrowTitle}`} data-reveal>
              More than <em>just</em> calls. Four things you keep.
            </h2>
            <div className={h.keeps}>
              {keeps.map((k, i) => (
                <div key={k.tag} className={`${h.keep} ${k.dark ? h.keepDark : ""}`} data-reveal style={delay(i * 100)}>
                  <p className={h.keepTag}>{k.tag}</p>
                  <h3>{k.title}</h3>
                  {k.note && <p className={h.keepNote}>{k.note}</p>}
                  <p>{k.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 22 hours to 1.5 */}
        <div className={h.lavender}>
          <div className={`${h.container} ${h.hours}`}>
            <div data-reveal>
              <h2 className={`${h.h2} ${h.purple}`}>From 22 hours to 1.5.</h2>
              <p className={h.hoursLead}>
                Scripting, editing, posting and chasing DMs, gone from your week. You keep the part only you can do:
                filming.
              </p>
            </div>
            <div className={h.hoursCard} data-reveal style={delay(120)}>
              <div className={h.barRow}>
                <span>Doing it alone</span>
                <strong>~22 h</strong>
              </div>
              <div className={h.barTrack}>
                <div className={h.barAlone} />
              </div>
              <div className={h.barRow}>
                <span>With A&amp;P Media</span>
                <strong className={h.red}>~1.5 h</strong>
              </div>
              <div className={h.barTrack}>
                <div className={h.barUs} />
              </div>
              <p className={h.barNote}>Plus filming</p>
              <div className={h.axis}>
                <span>0 h</span>
                <span>11 h</span>
                <span>22 h a week</span>
              </div>
              <p className={h.hoursTotal}>
                <strong>160+ hours</strong> back over the 8 weeks. That’s about 4 full work weeks.
              </p>
            </div>
          </div>
        </div>

        {/* How it works */}
        <div className={`${h.whitePlain} ${h.anchor}`} id="how-it-works">
          <div className={`${h.container} ${h.stepsWrap}`}>
            <div data-reveal>
              <p className={h.eyebrow}>
                <i /> How it works
              </p>
              <h2 className={`${h.h2} ${h.purple}`}>Three steps to a full calendar.</h2>
            </div>
            <ol className={h.steps}>
              {steps.map((s, i) => (
                <li key={s.title} className={i === steps.length - 1 ? h.stepLast : ""} data-reveal style={delay(i * 110)}>
                  <span className={h.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Coach results */}
        <div className={`${h.container} ${h.resultsWrap}`}>
          <h2 className={h.h2} data-reveal>
            Coaches who went from zero to intakes.
          </h2>
          <div className={h.results}>
            {results.map((r, i) => (
              <div key={r.name} className={h.result} data-reveal style={delay(i * 120)}>
                <div className={h.resultHead}>
                  <Image src={r.photo} alt={r.name} width={150} height={150} className={h.resultPhoto} />
                  <div>
                    <h3>{r.name}</h3>
                    <p>{r.about}</p>
                  </div>
                </div>
                <dl className={h.resultNums}>
                  {r.numbers.map(([value, label]) => (
                    <div key={label}>
                      <dt className={label === "intakes" ? h.red : ""}>{value}</dt>
                      <dd>{label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>

        {/* Hire it yourself + system */}
        <div className={h.white}>
          <div className={`${h.container} ${h.hireWrap}`}>
            <div data-reveal>
              <p className={h.eyebrow}>
                <i /> Or hire it yourself
              </p>
              <h2 className={`${h.h2} ${h.purple} ${h.narrowTitle}`}>
                One person, one system, for about what an editor alone costs.
              </h2>
            </div>
            <div className={h.tableCard} data-reveal style={delay(120)}>
              <table className={h.table}>
                <thead>
                  <tr>
                    <th>What you need</th>
                    <th>Hire it yourself</th>
                    <th className={h.red}>A&amp;P Media</th>
                  </tr>
                </thead>
                <tbody>
                  {hireRows.map(([need, cost, red]) => (
                    <tr key={need}>
                      <td>{need}</td>
                      <td>{cost}</td>
                      <td>
                        <Check red={red} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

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

        {/* Built by Finn */}
        <div className={`${h.container} ${h.finnWrap}`}>
          <div className={h.aboutCard} data-reveal>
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

        {/* FAQ */}
        <div className={h.white}>
          <div className={`${h.container} ${h.faqWrap}`}>
            <div data-reveal>
              <p className={h.eyebrow}>
                <i /> FAQ
              </p>
              <h2 className={`${h.h2} ${h.purple}`}>Questions before the call.</h2>
            </div>
            <div className={h.faq} data-reveal style={delay(100)}>
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>
                    {f.q}
                    <span aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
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

      <SiteFooter />
    </div>
  );
}
