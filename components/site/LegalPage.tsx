// Shared layout for the Privacy and Terms pages.
import ScrollReveal from "@/app/ScrollReveal";
import { SiteFooter, SiteNav } from "./Site";
import h from "@/app/home.module.css";
import l from "@/app/legal.module.css";

export const LAST_UPDATED = "18 December 2026";

export function LegalPage({ title, lead, children }: { title: string; lead: string; children: React.ReactNode }) {
  return (
    <div className={h.page}>
      <SiteNav />
      <main>
        <div className={`${h.container} ${l.hero}`}>
          <p className={l.eyebrow}>
            <i /> Legal
          </p>
          <h1 className={l.title}>{title}</h1>
          <p className={l.lead}>{lead}</p>
        </div>
        <div className={h.white}>
          <div className={`${h.container} ${l.body}`}>
            <div className={l.content}>{children}</div>
          </div>
        </div>
      </main>
      <ScrollReveal pendingClass={h.pending} shownClass={h.shown} />
      <SiteFooter />
    </div>
  );
}
