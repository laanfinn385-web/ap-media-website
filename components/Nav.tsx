"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Arrow from "./shared/Arrow";
import { INK, SPARK, HAIR, CAL } from "./homepage-v2/tokens";

export default function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: solid ? "18px 32px" : "0 32px",
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        transition: "padding 420ms cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "min(1560px,93vw)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: solid ? "10px 14px 10px 22px" : "18px 4px",
          borderRadius: solid ? 999 : 0,
          pointerEvents: "auto",
          background: solid ? "rgba(255,255,255,0.62)" : "transparent",
          border: `1px solid ${solid ? HAIR : "transparent"}`,
          backdropFilter: solid ? "blur(30px) saturate(1.6)" : "none",
          WebkitBackdropFilter: solid ? "blur(30px) saturate(1.6)" : "none",
          boxShadow: solid ? "0 8px 30px rgba(0,0,0,0.08)" : "none",
          transition: "all 420ms cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <a href="/" style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}>
          <Image
            src="/assets/logo-web.png"
            alt="A&P Media"
            width={113}
            height={53}
            style={{ height: solid ? 53 : 60, width: "auto", display: "block", objectFit: "contain", transition: "height 420ms cubic-bezier(0.16,1,0.3,1)" }}
            priority
          />
        </a>

        <a
          href={CAL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: INK,
            color: "#F3F0EE",
            border: `1.5px solid ${INK}`,
            borderRadius: 999,
            padding: "13px 26px",
            fontFamily: "inherit",
            fontWeight: 600,
            fontSize: 14,
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
            cursor: "pointer",
            textDecoration: "none",
            whiteSpace: "nowrap",
            transition: "background 240ms ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#2A2A28")}
          onMouseLeave={(e) => (e.currentTarget.style.background = INK)}
        >
          Book a call
          <Arrow size={15} color={SPARK} />
        </a>
      </div>
    </nav>
  );
}
