"use client";

import { useEffect } from "react";

// Elements that fade up as they scroll into view.
const REVEAL_SELECTOR = [
  "section .kicker",
  "section h2",
  "section .intro",
  ".feature",
  ".card",
  ".person",
  ".acc",
  ".acc-count",
  ".cp-card:not(.cp-quick-card)",
  ".cta",
  ".stat",
  ".gh",
  ".gallery figure",
  ".notice",
  ".welcome > *",
  "form.reg",
  "dl.info",
  ".social",
].join(",");

/**
 * Adds scroll-reveal and header-shadow behaviour. Runs only in the browser, so
 * without JavaScript every element simply stays visible.
 */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;

    const onScroll = () => root.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      return () => window.removeEventListener("scroll", onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const viewportBottom = window.innerHeight;
    document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((el) => {
      // Leave anything already on screen alone so it doesn't blink on load.
      if (el.getBoundingClientRect().top < viewportBottom) return;
      // Stagger siblings (cards in a grid, photos in a gallery) slightly.
      const index = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty("--reveal-delay", `${Math.min(index, 5) * 70}ms`);
      el.classList.add("reveal");
      observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return null;
}
