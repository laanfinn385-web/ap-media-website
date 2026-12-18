import type { Metadata } from "next";
import ScrollReveal from "../ScrollReveal";
import { ArrowIcon, SiteFooter, SiteNav } from "@/components/site/Site";
import h from "../home.module.css";
import p from "./partner.module.css";

export const metadata: Metadata = {
  title: "Partner program — A&P Media",
  description:
    "Earn €200 for every coach you refer. You know coaches who need more clients. We fill their calendar. You get paid when they join.",
};

// "Become a partner" and "Get in touch" open a WhatsApp chat with Finn.
const WHATSAPP = "https://wa.me/31857609723";

const steps = [
  { title: "You refer a coach", body: "An online fitness coach who wants more clients from Instagram. A name and handle is enough." },
  { title: "We do the rest", body: "We reach out, run their free 7-day intake sprint and handle the call. No selling on your side." },
  { title: "You get €200", body: "Paid by bank transfer after the coach’s first payment. No cap on how many you refer." },
];

const whoToSend = [
  "Online or hybrid fitness coaches",
  "With a real coaching offer, not a low-priced PDF",
  "Willing to film at least 5 videos a week",
  "Want more clients from Instagram, without spending all day in DMs",
];

const faqs = [
  {
    q: "When do I get my €200?",
    a: "As soon as the coach you referred makes their first payment, we send the €200 to you by bank transfer. Usually within 5 working days after they sign.",
  },
  {
    q: "What if the coach doesn’t sign up?",
    a: "Then there’s no commission for that coach. You only spend a little time, and there’s no minimum, no contract and no obligation to keep going.",
  },
  {
    q: "Who is the ideal coach to refer?",
    a: "An online or hybrid fitness coach with a real coaching offer, who is willing to film at least 5 videos a week and wants more clients from Instagram without spending all day in DMs.",
  },
  {
    q: "Do you refer coaches back to me?",
    a: "Yes. Coaches often ask us about things we don’t do, like supplements, gym equipment or accounting software. If that’s you, we send them your way.",
  },
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

function WhatsAppButton({ label }: { label: string }) {
  return (
    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={h.redBtn}>
      {label} <ArrowIcon size={18} />
    </a>
  );
}

export default function Partner() {
  return (
    <div className={h.page}>
      <SiteNav />

      <main>
        {/* Hero */}
        <div className={`${h.container} ${p.hero}`}>
          <p className={p.eyebrow}>
            <i /> Partner program
          </p>
          <h1 className={p.title}>
            Earn <span className={h.red}>€200</span> for every coach you refer.
          </h1>
          <p className={p.lead}>You know coaches who need more clients. We fill their calendar. You get paid when they join.</p>
          <div className={p.actions}>
            <WhatsAppButton label="Become a partner" />
            <a href="#how-it-works" className={p.ghostBtn}>
              How it works
            </a>
          </div>
          <ul className={p.pills}>
            <li>No monthly obligations</li>
            <li>Paid per closed deal</li>
            <li>We refer back to you</li>
          </ul>
        </div>

        {/* Steps */}
        <div className={`${h.white} ${p.anchor}`} id="how-it-works">
          <div className={`${h.container} ${p.stepsWrap}`}>
            <h2 className={`${h.h2} ${h.purple}`} data-reveal>
              Three steps. You only do the first.
            </h2>
            <ol className={p.steps}>
              {steps.map((s, i) => (
                <li key={s.title} className={i === steps.length - 1 ? p.stepLast : ""} data-reveal style={delay(i * 110)}>
                  <span className={p.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Who + refer back */}
        <div className={`${h.container} ${p.cards}`}>
          <div className={p.cardDark} data-reveal>
            <h3>Who to send our way</h3>
            <ul>
              {whoToSend.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
          <div className={p.cardLight} data-reveal style={delay(120)}>
            <h3>We refer coaches to you</h3>
            <p>
              Coaches often ask us about things we don’t do, like supplements, gym equipment or accounting software. If
              that’s you, we send them your way.
            </p>
          </div>
        </div>

        {/* FAQ */}
        <div className={h.white}>
          <div className={`${h.container} ${p.faqWrap}`}>
            <h2 className={`${h.h2} ${h.purple}`} data-reveal>
              Questions
            </h2>
            <div className={p.faq} data-reveal style={delay(100)}>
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
            Let’s work <span className={h.red}>together.</span>
          </h2>
          <p className={h.finalLead}>No obligations, no minimums. Just send a message.</p>
          <WhatsAppButton label="Get in touch" />
        </div>
      </main>

      <ScrollReveal pendingClass={h.pending} shownClass={h.shown} />
      <SiteFooter />
    </div>
  );
}
