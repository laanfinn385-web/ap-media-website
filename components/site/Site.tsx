// Shared pieces of the purple site design (homepage + about page).
import Image from "next/image";
import Link from "next/link";
import h from "@/app/home.module.css";

// Where every "Start my free 7-day intake sprint" button goes.
export const SPRINT = "/sprint";

export function ArrowIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function SprintButton() {
  return (
    <Link href={SPRINT} className={h.redBtn}>
      Start my free 7-day intake sprint <ArrowIcon size={18} />
    </Link>
  );
}

export function SiteNav() {
  return (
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
  );
}

export function SiteFooter() {
  return (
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
  );
}
