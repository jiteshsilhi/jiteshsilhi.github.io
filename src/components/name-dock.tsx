"use client";

import { useEffect, useRef } from "react";
import { site } from "@/data/site";

type Metrics = {
  // Hero name: document-space origin, size, tracking, leading.
  x0: number;
  y0: number;
  fs0: number;
  ls0: number;
  lh0: number;
  // Header logo: viewport-space origin, size, tracking, leading.
  x1: number;
  y1: number;
  fs1: number;
  ls1: number;
  lh1: number;
};

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
// Mostly linear so the motion tracks the scroll wheel; a light ease softens the two ends.
const ease = (t: number) => 0.6 * t + 0.4 * (t * t * (3 - 2 * t));
// The name travels over this many times the raw distance to the header, so it moves slower than the page.
// Keep this low enough that the name stays above the tagline as the tagline scrolls up.
const TRAVEL = 1.6;

function measure(src: HTMLElement, dst: HTMLElement): Metrics {
  const hs = getComputedStyle(src.parentElement as HTMLElement);
  const ds = getComputedStyle(dst);
  const sr = src.getBoundingClientRect();
  const dr = dst.getBoundingClientRect();
  const fs0 = parseFloat(hs.fontSize);
  const fs1 = parseFloat(ds.fontSize);
  const ratio = (v: string, fs: number, fallback: number) =>
    v === "normal" ? fallback : parseFloat(v) / fs;
  return {
    x0: sr.left + window.scrollX,
    y0: sr.top + window.scrollY,
    fs0,
    ls0: ratio(hs.letterSpacing, fs0, 0),
    lh0: ratio(hs.lineHeight, fs0, 1),
    x1: dr.left,
    y1: dr.top,
    fs1,
    ls1: ratio(ds.letterSpacing, fs1, 0),
    lh1: ratio(ds.lineHeight, fs1, 1),
  };
}

/**
 * Carries the hero name into the header logo as the page scrolls. A fixed copy
 * of the name starts exactly over the hero text, then shrinks and glides to the
 * logo position. The real hero and header text swap in and out at either end,
 * so the name is never on screen twice.
 */
export function NameDock() {
  const word = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const src = document.querySelector<HTMLElement>("[data-dock-src]");
    const dst = document.querySelector<HTMLElement>("[data-dock-dst]");
    const fixed = word.current;
    if (!src || !dst || !fixed) {
      if (dst) dst.style.visibility = "visible";
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let m: Metrics | null = null;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!m) return;
      const s = window.scrollY;
      const distance = Math.max(1, m.y0 - m.y1);
      const progress = clamp(s / (distance * TRAVEL));

      if (reduce.matches) {
        // No travelling copy: the logo appears once the hero name has scrolled under the header.
        src.style.visibility = "visible";
        fixed.style.visibility = "hidden";
        dst.style.visibility = s >= distance ? "visible" : "hidden";
        return;
      }

      const traveling = progress > 0 && progress < 1;
      src.style.visibility = progress > 0 ? "hidden" : "visible";
      dst.style.visibility = progress >= 1 ? "visible" : "hidden";
      fixed.style.visibility = traveling ? "visible" : "hidden";
      if (!traveling) return;

      const e = ease(progress);
      fixed.style.fontSize = `${lerp(m.fs0, m.fs1, e)}px`;
      fixed.style.letterSpacing = `${lerp(m.ls0, m.ls1, e)}em`;
      fixed.style.lineHeight = `${lerp(m.lh0, m.lh1, e)}`;
      fixed.style.transform = `translate3d(${lerp(m.x0, m.x1, e)}px, ${lerp(m.y0, m.y1, e)}px, 0)`;
    };

    const compute = () => {
      m = measure(src, dst);
      update();
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    compute();
    document.fonts?.ready.then(compute);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", compute);
    reduce.addEventListener("change", compute);
    const ro = new ResizeObserver(compute);
    ro.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", compute);
      reduce.removeEventListener("change", compute);
      ro.disconnect();
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[60]">
      <span
        ref={word}
        className="invisible absolute left-0 top-0 block whitespace-nowrap font-medium text-fg will-change-transform"
      >
        {site.name}
        <span className="text-accent">.</span>
      </span>
    </div>
  );
}
