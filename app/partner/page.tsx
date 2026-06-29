"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Arrow from "@/components/shared/Arrow";
import Eyebrow from "@/components/shared/Eyebrow";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PURPLE = "#3B0F66";
const PURPLE_DEEP = "#2A0A4A";
const SPARK = "#F37338";
const INK = "#141413";
const CANVAS = "#F3F0EE";
const LIFTED = "#FCFBFA";

const faqItems = [
  {
    q: "Wanneer ontvang ik de €500?",
    a: "Zodra de coach die jij hebt doorgestuurd zijn eerste betaling heeft gedaan, maak ik de €500 aan jou over via bankoverschrijving. Gemiddeld binnen 5 werkdagen na het tekenen.",
  },
  {
    q: "Wat als de coach niet converteert?",
    a: "Dan ontvang je geen commissie voor die lead — dat is eerlijk en transparant. Je loopt verder geen enkel risico en investeert alleen je tijd. Er is geen minimum, geen contract en geen verplichting om door te gaan.",
  },
  {
    q: "Wie is de ideale lead?",
    a: "Een online fitness coach in Nederland die actief wil groeien via Instagram, maar moeite heeft met consistente content of het omzetten van volgers naar betalende klanten. Coaches die al wat volgers hebben maar nog geen systeem is een ideale match.",
  },
  {
    q: "Verwijzen jullie ook terug?",
    a: "Ja, actief. Als coaches mij vragen stellen over diensten die buiten mijn aanbod vallen — denk aan supplementen, gym-apparatuur of boekhoudsoftware — verwijs ik hen door naar mijn partners. Dat is hoe een goede samenwerking werkt.",
  },
];

// ── Commission Calculator ─────────────────────────────────────────────────────
function Calculator() {
  const [coaches, setCoaches] = useState(5);
  const [convPct, setConvPct] = useState(30);

  const monthly = Math.round(coaches * (convPct / 100)) * 500;

  return (
    <section style={{ padding: "40px 32px 80px" }}>
      <div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          background: LIFTED,
          borderRadius: 40,
          padding: "64px 56px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
        }}
      >
        <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 56px" }}>
          <Eyebrow center color={PURPLE} dot={SPARK}>Commissie calculator</Eyebrow>
          <h2 style={{ fontSize: "clamp(30px, 4vw, 48px)", lineHeight: 1.08, letterSpacing: "-0.025em", fontWeight: 500, color: INK, margin: "20px 0 16px" }}>
            Wat kun jij verdienen?
          </h2>
          <p style={{ fontSize: 17, color: "#555", margin: 0, lineHeight: 1.55 }}>
            Schuif de knoppen en zie direct wat jouw netwerk waard is.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
          {/* Sliders */}
          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            {/* Slider 1 */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16 }}>
                <label style={{ fontSize: 14, fontWeight: 700, color: "#696969", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                  Coaches per maand
                </label>
                <span style={{ fontSize: 28, fontWeight: 500, color: PURPLE, letterSpacing: "-0.02em" }}>{coaches}</span>
              </div>
              <input
                type="range"
                min={1}
                max={20}
                value={coaches}
                onChange={(e) => setCoaches(Number(e.target.value))}
                style={{ width: "100%", accentColor: PURPLE, height: 4, cursor: "pointer" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#999", marginTop: 8 }}>
                <span>1</span><span>20</span>
              </div>
            </div>

            {/* Slider 2 */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16 }}>
                <label style={{ fontSize: 14, fontWeight: 700, color: "#696969", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                  Geschatte conversie
                </label>
                <span style={{ fontSize: 28, fontWeight: 500, color: PURPLE, letterSpacing: "-0.02em" }}>{convPct}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={70}
                step={5}
                value={convPct}
                onChange={(e) => setConvPct(Number(e.target.value))}
                style={{ width: "100%", accentColor: PURPLE, height: 4, cursor: "pointer" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#999", marginTop: 8 }}>
                <span>10%</span><span>70%</span>
              </div>
            </div>
          </div>

          {/* Output */}
          <div
            style={{
              background: `linear-gradient(135deg, ${PURPLE} 0%, ${PURPLE_DEEP} 100%)`,
              borderRadius: 28,
              padding: "48px 40px",
              textAlign: "center",
              color: CANVAS,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: 240,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(243,240,238,0.7)", marginBottom: 16 }}>
              Maandelijkse inkomsten
            </div>
            <div style={{ fontSize: "clamp(52px, 7vw, 80px)", fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1, color: "#fff" }}>
              €{monthly.toLocaleString("nl-NL")}
            </div>
            <div style={{ fontSize: 14, color: "rgba(243,240,238,0.6)", marginTop: 16, lineHeight: 1.5 }}>
              {Math.round(coaches * (convPct / 100))} klant{Math.round(coaches * (convPct / 100)) !== 1 ? "en" : ""} × €500 commissie
            </div>
            <div style={{ marginTop: 28, padding: "10px 18px", borderRadius: 999, background: "rgba(243,240,238,0.1)", border: "1px solid rgba(243,240,238,0.18)", fontSize: 13, color: "rgba(243,240,238,0.8)" }}>
              Uitbetaald per coach die klant wordt
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── FAQ ───────────────────────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".faq-header", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current!, start: "top 80%", toggleActions: "play none none none" } });
      gsap.from(".faq-item", { y: 24, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: sectionRef.current!, start: "top 72%", toggleActions: "play none none none" } });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} style={{ padding: "40px 32px 80px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <div className="faq-header" style={{ textAlign: "center", marginBottom: 48 }}>
          <Eyebrow center color={PURPLE} dot={SPARK}>Veelgestelde vragen</Eyebrow>
          <h2 style={{ fontSize: "clamp(28px, 3.8vw, 44px)", lineHeight: 1.08, letterSpacing: "-0.025em", fontWeight: 500, color: INK, margin: "20px 0 0" }}>
            Alles wat je wil weten.
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {faqItems.map((item, i) => (
            <div
              key={i}
              className="faq-item"
              style={{ background: LIFTED, borderRadius: 20, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 20,
                  padding: "24px 28px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  textAlign: "left",
                }}
              >
                <span style={{ fontSize: 17, fontWeight: 500, color: INK, lineHeight: 1.3 }}>{item.q}</span>
                <span
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: open === i ? PURPLE : "#EEE8DF",
                    color: open === i ? "#fff" : "#555",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    transition: "background 200ms, transform 200ms",
                    transform: open === i ? "rotate(45deg)" : "none",
                    fontSize: 20,
                    fontWeight: 300,
                    lineHeight: 1,
                  }}
                >
                  +
                </span>
              </button>
              {open === i && (
                <div style={{ padding: "0 28px 28px" }}>
                  <p style={{ fontSize: 15, lineHeight: 1.65, color: "#555", margin: 0, fontWeight: 450 }}>{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function PartnerPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const reviewsRef = useRef<HTMLElement>(null);
  const guaranteeRef = useRef<HTMLElement>(null);
  const referralRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".hero-eyebrow", { y: -16, opacity: 0, duration: 0.6, ease: "power3.out" });
      gsap.from(".hero-h1", { y: 32, opacity: 0, duration: 0.9, ease: "power3.out", delay: 0.15 });
      gsap.from(".hero-sub", { y: 24, opacity: 0, duration: 0.8, ease: "power3.out", delay: 0.3 });
      gsap.from(".hero-cta", { y: 20, opacity: 0, duration: 0.7, ease: "power3.out", delay: 0.45 });
      gsap.from(".hero-pills", { y: 16, opacity: 0, duration: 0.6, ease: "power3.out", delay: 0.55 });
    },
    { scope: heroRef }
  );

  useGSAP(
    () => {
      const st = { trigger: stepsRef.current!, start: "top 75%", toggleActions: "play none none none" };
      gsap.from(".step-header", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: st });
      gsap.from(".step-connector", { scaleX: 0, transformOrigin: "left center", duration: 1.2, ease: "power2.out", scrollTrigger: { ...st, start: "top 65%" } });
      gsap.from(".step-card", { y: 40, opacity: 0, scale: 0.96, duration: 0.7, ease: "power3.out", stagger: 0.15, scrollTrigger: { ...st, start: "top 65%" } });
    },
    { scope: stepsRef }
  );

  useGSAP(
    () => {
      const st = { trigger: aboutRef.current!, start: "top 75%", toggleActions: "play none none none" };
      gsap.from(".about-portrait", { x: -50, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: st });
      gsap.from(".about-text", { x: 50, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: st });
      gsap.from(".about-stat", { y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power2.out", scrollTrigger: { ...st, start: "top 65%" } });
    },
    { scope: aboutRef }
  );

  useGSAP(
    () => {
      gsap.from(".review-header", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: reviewsRef.current!, start: "top 80%", toggleActions: "play none none none" } });
      gsap.from(".review-card", { y: 50, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.2, scrollTrigger: { trigger: reviewsRef.current!, start: "top 70%", toggleActions: "play none none none" } });
    },
    { scope: reviewsRef }
  );

  useGSAP(
    () => {
      const st = { trigger: guaranteeRef.current!, start: "top 75%", toggleActions: "play none none none" };
      gsap.from(".guarantee-card", { scale: 0.95, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: st });
      gsap.from(".guarantee-headline", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { ...st, start: "top 65%" } });
    },
    { scope: guaranteeRef }
  );

  useGSAP(
    () => {
      gsap.from(".referral-card", { y: 24, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: referralRef.current!, start: "top 82%", toggleActions: "play none none none" } });
    },
    { scope: referralRef }
  );

  useGSAP(
    () => {
      const st = { trigger: ctaRef.current!, start: "top 75%", toggleActions: "play none none none" };
      gsap.from(".cta-card", { scale: 0.95, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: st });
      gsap.from(".cta-content", { y: 40, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { ...st, start: "top 65%" } });
    },
    { scope: ctaRef }
  );

  return (
    <div style={{ background: CANVAS, minHeight: "100vh", fontFamily: "inherit" }}>
      <Nav />

      {/* ── Hero ── */}
      <div ref={heroRef} style={{ background: CANVAS, position: "relative", overflow: "hidden" }}>
        {/* ambient glows */}
        <div aria-hidden style={{ position: "absolute", top: -180, right: -140, width: 600, height: 600, borderRadius: "50%", background: `radial-gradient(circle, ${PURPLE}18 0%, transparent 70%)`, pointerEvents: "none" }} />
        <div aria-hidden style={{ position: "absolute", bottom: -200, left: -100, width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${SPARK}0e 0%, transparent 70%)`, pointerEvents: "none" }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "160px 32px 120px", position: "relative", zIndex: 1, textAlign: "center" }}>
          <div className="hero-eyebrow">
            <Eyebrow center color={PURPLE} dot={SPARK}>Partnerprogramma</Eyebrow>
          </div>

          <h1
            className="hero-h1"
            style={{ fontSize: "clamp(44px, 7vw, 96px)", lineHeight: 0.96, letterSpacing: "-0.04em", fontWeight: 500, color: INK, margin: "24px 0 28px" }}
          >
            Verdien{" "}
            <span style={{ color: PURPLE }}>€500</span>
            <br />
            per doorgestuurde coach.
          </h1>

          <p
            className="hero-sub"
            style={{ fontSize: 20, lineHeight: 1.55, fontWeight: 450, color: "#555", margin: "0 auto 44px", maxWidth: 640 }}
          >
            A&amp;P Media helpt online fitness coaches in Nederland een volle agenda opbouwen via Instagram — zonder koude acquisitie. Ken jij coaches die dat ook willen? Stuur ze door en ontvang €500 voor elke coach die klant wordt.
          </p>

          <div className="hero-cta" style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap", marginBottom: 48 }}>
            <a
              href="https://cal.com/finn-ap-media/groeigesprek"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: PURPLE,
                color: CANVAS,
                border: `1.5px solid ${PURPLE}`,
                borderRadius: 20,
                padding: "16px 32px",
                fontFamily: "inherit",
                fontWeight: 500,
                fontSize: 16,
                letterSpacing: "-0.01em",
                textDecoration: "none",
                transition: "background 240ms",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = PURPLE_DEEP; e.currentTarget.style.borderColor = PURPLE_DEEP; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = PURPLE; e.currentTarget.style.borderColor = PURPLE; }}
            >
              Neem contact op <Arrow size={15} />
            </a>
          </div>

          <div className="hero-pills" style={{ display: "inline-flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
            {["Geen maandelijkse verplichtingen", "Uitbetaald per gesloten deal", "Wederzijdse verwijzingen"].map((t) => (
              <span key={t} style={{ fontSize: 13, fontWeight: 500, color: "#888", padding: "8px 16px", borderRadius: 999, border: "1px solid rgba(20,20,19,0.15)" }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Hoe het werkt ── */}
      <section ref={stepsRef} style={{ padding: "120px 32px 80px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div className="step-header" style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 64px" }}>
            <Eyebrow center color={PURPLE} dot={SPARK}>Hoe het werkt</Eyebrow>
            <h2 style={{ fontSize: "clamp(30px, 4vw, 48px)", lineHeight: 1.08, letterSpacing: "-0.025em", fontWeight: 500, color: INK, margin: "20px 0 16px" }}>
              Drie stappen. Dat is alles.
            </h2>
            <p style={{ fontSize: 17, color: "#555", margin: 0, lineHeight: 1.55 }}>
              Jij stuurt een naam door — ik doe de rest, en jij ontvangt €500.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, position: "relative" }}>
            <div className="step-connector" style={{ position: "absolute", left: "16%", right: "16%", top: 56, height: 2, background: `repeating-linear-gradient(to right, ${PURPLE}55 0, ${PURPLE}55 8px, transparent 8px, transparent 16px)`, zIndex: 0 }} />

            {[
              { n: "01", h: "Jij stuurt een lead door", body: "Ken jij een online fitness coach die wil groeien via Instagram? Stuur mij een berichtje met hun contactgegevens. Meer hoef je niet te doen.", tag: "STAP 1" },
              { n: "02", h: "Ik plan het gesprek", body: "Ik neem contact op met de coach, plan een gratis groeigesprek en sluit de deal. Jij bent verder nergens voor nodig.", tag: "STAP 2" },
              { n: "03", h: "Jij ontvangt €500", body: "Zodra de coach zijn eerste betaling doet, ontvang jij €500 via bankoverschrijving. Snel, transparant en zonder gedoe.", tag: "STAP 3" },
            ].map((s, i) => (
              <article key={i} className="step-card" style={{ background: LIFTED, borderRadius: 24, padding: "32px 28px", position: "relative", zIndex: 1, boxShadow: "0 4px 24px rgba(0,0,0,0.04)", minHeight: 280 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                  <span style={{ width: 56, height: 56, borderRadius: "50%", background: PURPLE, color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 600, letterSpacing: "-0.01em" }}>
                    {s.n}
                  </span>
                  <span style={{ padding: "6px 12px", borderRadius: 999, background: "#EEE8DF", color: "#9A3A0A", fontSize: 11, fontWeight: 700, letterSpacing: "0.06em" }}>
                    {s.tag}
                  </span>
                </div>
                <h3 style={{ fontSize: 22, lineHeight: 1.15, letterSpacing: "-0.02em", fontWeight: 500, color: INK, margin: "0 0 12px" }}>{s.h}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.55, fontWeight: 450, color: "#555", margin: 0 }}>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Calculator ── */}
      <Calculator />

      {/* ── Over A&P Media ── */}
      <section ref={aboutRef} style={{ padding: "40px 32px 80px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", background: LIFTED, borderRadius: 40, boxShadow: "0 4px 24px rgba(0,0,0,0.04)", overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr" }}>
            {/* Portrait */}
            <div
              className="about-portrait"
              style={{ position: "relative", padding: 32, display: "flex", alignItems: "center", justifyContent: "center", background: `linear-gradient(180deg, ${PURPLE}08 0%, ${PURPLE}1a 100%)`, minHeight: 320 }}
            >
              <Image
                src="/assets/finn-portrait.jpg"
                alt="Finn — A&P Media"
                width={400}
                height={480}
                style={{ maxWidth: "100%", maxHeight: 480, height: "auto", width: "auto", borderRadius: 24, display: "block", boxShadow: "0 24px 48px rgba(0,0,0,0.18)", objectFit: "cover" }}
              />
              <div style={{ position: "absolute", left: 48, bottom: 48, padding: "10px 16px", borderRadius: 999, background: "rgba(252,251,250,0.96)", fontSize: 13, fontWeight: 500, color: INK, display: "inline-flex", alignItems: "center", gap: 10, boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: SPARK, display: "inline-block" }} />
                Finn — oprichter A&amp;P Media
              </div>
            </div>

            {/* Copy */}
            <div className="about-text" style={{ padding: "64px 56px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <Eyebrow color={PURPLE} dot={SPARK}>Over A&amp;P Media</Eyebrow>
              <h2 style={{ fontSize: "clamp(28px, 3.8vw, 44px)", lineHeight: 1.06, letterSpacing: "-0.025em", fontWeight: 500, color: INK, margin: "20px 0 20px" }}>
                Bewezen resultaten.<br /><span style={{ color: PURPLE }}>Echte coaches.</span>
              </h2>
              <p style={{ fontSize: 17, lineHeight: 1.6, fontWeight: 450, color: "#262627", margin: "0 0 16px" }}>
                Ik bouw content-systemen voor online fitness coaches in Nederland. Ik regel alles: scriptuur, editing, posting en de strategie erachter. Coaches hoeven alleen nog te filmen.
              </p>
              <p style={{ fontSize: 17, lineHeight: 1.6, fontWeight: 450, color: "#262627", margin: "0 0 24px" }}>
                Mijn samenwerking met Energize Gym toont wat er mogelijk is: Ben Veldhuis — eigenaar — schreef mij: <em style={{ color: INK, fontStyle: "normal", fontWeight: 500 }}>"Met zijn snelle en kundige handelen heeft hij een mooi resultaat weten neer te zetten."</em> Een van mijn coaches ging van 0 posts op zijn profiel naar zijn eerste betalende klanten in de eerste weken.
              </p>

              <div style={{ display: "flex", gap: 32, paddingTop: 24, borderTop: "1px solid #EEE8DF" }}>
                {[
                  { v: "60 dgn", l: "van 0 naar eerste klanten" },
                  { v: "100%", l: "NL fitness coaches" },
                ].map((s, i) => (
                  <div key={i} className="about-stat">
                    <div style={{ fontSize: 26, fontWeight: 500, letterSpacing: "-0.02em", color: PURPLE, lineHeight: 1 }}>{s.v}</div>
                    <div style={{ fontSize: 12, color: "#696969", marginTop: 6, letterSpacing: "0.04em", textTransform: "uppercase" }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Reviews ── */}
      <section ref={reviewsRef} style={{ padding: "40px 32px 80px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div className="review-header" style={{ textAlign: "center", maxWidth: 720, margin: "0 auto 56px" }}>
            <Eyebrow center color={PURPLE} dot={SPARK}>Wat coaches zeggen</Eyebrow>
            <h2 style={{ fontSize: "clamp(30px, 4vw, 48px)", lineHeight: 1.05, letterSpacing: "-0.025em", fontWeight: 500, color: INK, margin: "20px 0 0" }}>
              Resultaten van <span style={{ color: PURPLE }}>echte coaches.</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {[
              { quote: "Met zijn snelle en kundige handelen heeft hij een mooi resultaat weten neer te zetten. Dankjewel Finn.", name: "Ben Veldhuis", role: "Eigenaar Energize Gym", initials: "BV" },
              { quote: "Ik ervaar de samenwerking met Finn Laan als zeer prettig. Finn is een proactieve marketeer die initiatief neemt en verantwoordelijkheid pakt. Daarnaast toont hij veel geduld, denkt hij goed mee en komt hij afspraken altijd netjes na. Daardoor verloopt de samenwerking soepel en betrouwbaar.", name: "Mischa Geman", role: "Eigenaar Podcast Pilots", initials: "MG" },
              { quote: "Ik heb de samenwerking met Finn Laan heel prettig gevonden. Hij leverde altijd op tijd en kwam altijd zijn afspraken na. Daarnaast hadden we altijd duidelijke communicatie wat ik altijd heel prettig vond.", name: "Esther Riley", role: "Eigenaar Confident English", initials: "ER" },
            ].map((r, i) => (
              <article key={i} className="review-card" style={{ background: LIFTED, borderRadius: 24, padding: 32, display: "flex", flexDirection: "column", gap: 24, boxShadow: "0 4px 24px rgba(0,0,0,0.04)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ fontSize: 56, lineHeight: 0.7, color: PURPLE, fontFamily: "Georgia, serif", fontWeight: 700 }}>&ldquo;</div>
                  <span style={{ display: "inline-flex", gap: 2 }}>
                    {[0, 1, 2, 3, 4].map((s) => (
                      <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill={SPARK}>
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
                      </svg>
                    ))}
                  </span>
                </div>
                <p style={{ fontSize: 16, lineHeight: 1.55, color: "#262627", margin: 0, flex: 1, fontWeight: 450 }}>{r.quote}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 14, paddingTop: 20, borderTop: "1px solid #EEE8DF" }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: `${PURPLE}11`, color: PURPLE, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, letterSpacing: "0.04em", flexShrink: 0 }}>
                    {r.initials}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: INK }}>{r.name}</div>
                    <div style={{ fontSize: 12, color: "#696969" }}>{r.role}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Garantie ── */}
      <section ref={guaranteeRef} style={{ padding: "40px 32px 80px" }}>
        <div
          className="guarantee-card"
          style={{ maxWidth: 1100, margin: "0 auto", background: INK, color: CANVAS, borderRadius: 40, padding: "88px 48px", position: "relative", overflow: "hidden", textAlign: "center" }}
        >
          {/* watermark */}
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", fontSize: "clamp(200px, 28vw, 360px)", fontWeight: 500, letterSpacing: "-0.05em", color: `${SPARK}09`, lineHeight: 0.9, pointerEvents: "none", userSelect: "none" }}>
            60
          </div>

          {/* Seal */}
          <div style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 32 }}>
            <div style={{ position: "absolute", inset: -8, borderRadius: "50%", background: `${SPARK}22`, width: "calc(100% + 16px)", height: "calc(100% + 16px)", top: -8, left: -8 }} />
            <div style={{ position: "relative", width: 96, height: 96, borderRadius: "50%", background: SPARK, color: INK, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, letterSpacing: "0.04em", textAlign: "center", lineHeight: 1.1, padding: 12 }}>
              GARANTIE OF GRATIS
            </div>
          </div>

          <Eyebrow center color={CANVAS} dot={SPARK}>De garantie</Eyebrow>

          <h2
            className="guarantee-headline"
            style={{ fontSize: "clamp(36px, 5.5vw, 72px)", lineHeight: 0.97, letterSpacing: "-0.035em", fontWeight: 500, color: CANVAS, margin: "24px 0 24px", position: "relative" }}
          >
            10 gekwalificeerde intakes
            <br />
            in <span style={{ color: SPARK }}>60 dagen.</span>
          </h2>

          <p style={{ fontSize: 20, lineHeight: 1.4, fontWeight: 500, color: CANVAS, margin: "0 auto 16px", maxWidth: 720, position: "relative" }}>
            Gegarandeerd — of ik werk gratis door totdat ze er zijn.
          </p>

          <p style={{ fontSize: 17, lineHeight: 1.55, fontWeight: 450, color: "rgba(243,240,238,0.7)", margin: "0 auto 40px", maxWidth: 620, position: "relative" }}>
            Voor jou als partner betekent dit: de coaches die jij doorstuurt zijn altijd in goede handen. Als ik de garantie niet haal, werk ik gratis door — jouw reputatie staat altijd op het spel en ik respecteer dat.
          </p>

          <div style={{ display: "inline-flex", gap: 12, flexWrap: "wrap", justifyContent: "center", position: "relative" }}>
            {["Geen verborgen kosten", "Geen lange contracten", "Volledig op resultaat"].map((t) => (
              <span key={t} style={{ padding: "10px 18px", borderRadius: 999, background: "rgba(243,240,238,0.08)", color: CANVAS, fontSize: 13, fontWeight: 500, border: "1px solid rgba(243,240,238,0.15)" }}>
                ✓ {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Wederzijdse verwijzingen ── */}
      <section ref={referralRef} style={{ padding: "0 32px 80px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            className="referral-card"
            style={{ background: `${PURPLE}0d`, border: `1px solid ${PURPLE}20`, borderRadius: 28, padding: "40px 48px", display: "flex", alignItems: "center", gap: 32 }}
          >
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: PURPLE, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 1l4 4-4 4" />
                <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                <path d="M7 23l-4-4 4-4" />
                <path d="M21 13v2a4 4 0 0 1-4 4H3" />
              </svg>
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: PURPLE, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 8 }}>Wederzijdse verwijzingen</div>
              <p style={{ fontSize: 16, lineHeight: 1.55, color: "#262627", margin: 0, fontWeight: 450 }}>
                Samenwerking werkt twee kanten op. Wanneer coaches mij vragen stellen over diensten buiten mijn aanbod — supplementen, gym-apparatuur, boekhoudsoftware — verwijs ik actief terug naar mijn partners. Zo bouwen jij en ik samen een netwerk dat voor iedereen werkt.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <FAQ />

      {/* ── Bottom CTA ── */}
      <section ref={ctaRef} style={{ padding: "40px 32px 120px" }}>
        <div
          className="cta-card"
          style={{ maxWidth: 1100, margin: "0 auto", background: `linear-gradient(135deg, ${PURPLE} 0%, ${PURPLE_DEEP} 100%)`, color: CANVAS, borderRadius: 40, padding: "96px 48px", position: "relative", overflow: "hidden", textAlign: "center" }}
        >
          {/* arc decorations */}
          <svg width="900" height="900" viewBox="0 0 900 900" style={{ position: "absolute", left: "50%", top: "120%", transform: "translate(-50%, -50%)", opacity: 0.18, pointerEvents: "none" }}>
            <path d="M 50 450 A 400 400 0 1 1 850 450" stroke={SPARK} strokeWidth="2" fill="none" strokeDasharray="1300" />
            <path d="M 150 450 A 300 300 0 1 1 750 450" stroke={SPARK} strokeWidth="1.5" fill="none" opacity="0.7" strokeDasharray="1000" />
            <path d="M 250 450 A 200 200 0 1 1 650 450" stroke={SPARK} strokeWidth="1" fill="none" opacity="0.4" strokeDasharray="700" />
          </svg>

          <div className="cta-content" style={{ position: "relative" }}>
            <Eyebrow center color={CANVAS} dot={SPARK}>Start de samenwerking</Eyebrow>
            <h2 style={{ fontSize: "clamp(36px, 5.5vw, 72px)", lineHeight: 0.98, letterSpacing: "-0.035em", fontWeight: 500, color: CANVAS, margin: "24px auto 24px", maxWidth: 820 }}>
              Neem contact op om de
              <br />
              samenwerking te bespreken.
            </h2>
            <p style={{ fontSize: 19, lineHeight: 1.5, fontWeight: 450, color: "rgba(243,240,238,0.8)", margin: "0 auto 44px", maxWidth: 560 }}>
              Geen verplichtingen. Geen verkooppraatje. Ik kijk samen met jou of het een match is — en wat jij kunt verdienen.
            </p>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}>
              <a
                href="https://cal.com/finn-ap-media/groeigesprek"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 14, padding: "20px 44px", background: SPARK, color: INK, border: 0, borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 18, fontWeight: 600, letterSpacing: "-0.01em", boxShadow: "0 24px 48px rgba(0,0,0,0.28)", textDecoration: "none", transition: "transform 200ms" }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-3px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
              >
                Neem contact op <Arrow size={18} />
              </a>
            </div>
            <div style={{ display: "inline-flex", gap: 24, flexWrap: "wrap", justifyContent: "center", fontSize: 13, color: "rgba(243,240,238,0.65)" }}>
              <span>✓ Directe uitbetaling per deal</span>
              <span>✓ Geen minimums of verplichtingen</span>
              <span>✓ Wederzijdse verwijzingen</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Mobile responsive overrides */}
      <style>{`
        @media (max-width: 900px) {
          .partner-steps { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          [style*="grid-template-columns: repeat(3, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
          [style*="grid-template-columns: 1fr 1.25fr"] {
            grid-template-columns: 1fr !important;
          }
          [style*="grid-template-columns: repeat(2, 1fr)"],
          [style*="grid-template-columns: repeat(3, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
          [style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
          [style*="padding: 64px 56px"] {
            padding: 40px 28px !important;
          }
          [style*="padding: 88px 48px"] {
            padding: 64px 28px !important;
          }
          [style*="padding: 96px 48px"] {
            padding: 64px 28px !important;
          }
          [style*="padding: 40px 48px"] {
            padding: 28px 24px !important;
            flex-direction: column !important;
          }
        }
      `}</style>
    </div>
  );
}
