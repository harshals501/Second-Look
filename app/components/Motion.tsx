"use client";

import { useEffect } from "react";

/*
 * The motion layer, matched to harshalsonar.in: blocks fade and lift in as
 * they scroll into view, cards glow under the pointer, the hero picture tilts
 * toward the pointer, and a thin bar under the header fills as the page
 * scrolls. It only adds data attributes and CSS variables, so the page reads
 * the same without JavaScript, and it does nothing when the visitor asked
 * their system for less motion.
 */

const REVEAL = [
  ".section-head",
  ".steps > li",
  ".loads > li",
  ".audiences > li",
  ".layers > li",
  ".story-why > p",
  ".sample-side",
  ".sample-stack",
  ".maker",
  ".story-card",
  ".faq",
  ".honest",
].join(",");

const SPOT = ".step, .load, .audience, .review-card, .sample-card, .story-why p, .notice, .finding";

export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const cleanups: Array<() => void> = [];

    // Header: a shadow once the page moves, and the scroll progress bar.
    const header = document.querySelector<HTMLElement>(".site-header");
    const bar = document.querySelector<HTMLElement>(".scroll-progress i");
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        header?.setAttribute("data-scrolled", window.scrollY > 8 ? "true" : "false");
        if (bar) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
          bar.style.transform = `scaleX(${p})`;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    });

    // Pointer glow on cards (CSS reads --mx and --my).
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element | null)?.closest?.(SPOT) as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onPointer, { passive: true });
    cleanups.push(() => document.removeEventListener("pointermove", onPointer));

    if (!reduced) {
      // Small 3D tilt on the hero picture.
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const move = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = `perspective(1100px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)`;
        };
        const leave = () => {
          el.style.transform = "";
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });

      // Scroll reveal, only for blocks that start below the fold, staggered among siblings.
      if (typeof IntersectionObserver !== "undefined") {
        const io = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                const el = entry.target as HTMLElement;
                el.setAttribute("data-rv", "1");
                io.unobserve(el);
                // Once it has landed, hand the element back to its own hover transitions.
                const delay = parseInt(el.style.getPropertyValue("--d") || "0", 10) || 0;
                window.setTimeout(() => {
                  el.removeAttribute("data-rv");
                  el.style.removeProperty("--d");
                }, 760 + delay);
              }
            }
          },
          { rootMargin: "0px 0px -10% 0px" },
        );
        document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
          const index = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
          el.style.setProperty("--d", `${Math.min(index, 5) * 80}ms`);
          el.setAttribute("data-rv", "0");
          io.observe(el);
        });
        cleanups.push(() => io.disconnect());
      }
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
