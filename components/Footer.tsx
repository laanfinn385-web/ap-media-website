"use client";

import Image from "next/image";
import { HAIR } from "./homepage-v2/tokens";

export default function Footer() {
  return (
    <footer className="footer-inner" style={{ background: "#141413", borderTop: `1px solid ${HAIR}`, padding: "60px 32px 34px" }}>
      <div style={{ maxWidth: "min(1500px,93vw)", margin: "0 auto" }}>
        <div className="footer-top" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24, marginBottom: 34 }}>
          <a href="/" style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}>
            <Image src="/assets/logo-reversed.png" alt="A&P Media" width={92} height={46} style={{ height: 46, width: "auto", display: "block", objectFit: "contain" }} />
          </a>

          <div style={{ display: "flex", gap: 26, fontSize: 14 }}>
            <a
              href="/partner"
              style={{ color: "rgba(243,240,238,0.72)", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#F3F0EE")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(243,240,238,0.72)")}
            >
              Become a partner
            </a>
            <a
              href="/privacy"
              style={{ color: "rgba(243,240,238,0.72)", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#F3F0EE")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(243,240,238,0.72)")}
            >
              Privacy
            </a>
            <a
              href="/algemene-voorwaarden"
              style={{ color: "rgba(243,240,238,0.72)", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#F3F0EE")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(243,240,238,0.72)")}
            >
              Terms &amp; conditions
            </a>
          </div>
        </div>
        <div style={{ paddingTop: 26, borderTop: "1px solid rgba(243,240,238,0.18)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, fontSize: 12, color: "rgba(243,240,238,0.5)" }}>
          <div>© 2026 A&amp;P Media — Articulate Words, Purposeful Impact.</div>
          <div>Made for online fitness coaches</div>
        </div>
      </div>
    </footer>
  );
}
