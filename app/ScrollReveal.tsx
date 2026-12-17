"use client";

import { useEffect } from "react";

// Fades elements marked with data-reveal up as they scroll into view.
// Only elements that start BELOW the screen are hidden first, and those are
// out of sight anyway, so nothing visible ever blinks or jumps.
export default function ScrollReveal({ pendingClass, shownClass }: { pendingClass: string; shownClass: string }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const below = els.filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    below.forEach((el) => el.classList.add(pendingClass));

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add(shownClass);
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    below.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pendingClass, shownClass]);

  return null;
}
