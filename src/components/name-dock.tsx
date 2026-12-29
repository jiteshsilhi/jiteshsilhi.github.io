"use client";

import { useEffect, useRef } from "react";
import { site } from "@/data/site";

type Metrics = {
  // Hero element: document-space origin, size, tracking, leading.
  x0: number;
  y0: number;
  fs0: number;
  ls0: number;
  lh0: number;
  // Header element: viewport-space origin, size, tracking, leading.
  x1: number;
  y1: number;
  fs1: number;
  ls1: number;
  lh1: number;
};

type Pair = {
  src: HTMLElement;
  dst: HTMLElement;
  fixed: HTMLElement;
  m: Metrics | null;
};

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
// Mostly linear so the motion tracks the scroll wheel; a light ease softens the two ends.
const ease = (t: number) => 0.6 * t + 0.4 * (t * t * (3 - 2 * t));
// The name travels over this many times the raw distance to the header, so it moves slower than the page.
// Keep this low enough that the name stays above the tagline as the tagline scrolls up.
const TRAVEL = 1.6;
// The role label slides right between these points of the name's journey.
const ROLE_START = 0.35;
const ROLE_END = 0.8;
// Minimum clear space between the name's right edge and the role label.
const ROLE_GAP = 16;

function measure(src: HTMLElement, dst: HTMLElement): Metrics | null {
  const dr = dst.getBoundingClientRect();
  if (dr.width === 0) return null; // header element is not rendered at this breakpoint
  const ss = getComputedStyle(src);
  const ds = getComputedStyle(dst);
  const sr = src.getBoundingClientRect();
  const fs0 = parseFloat(ss.fontSize);
  const fs1 = parseFloat(ds.fontSize);
  const ratio = (v: string, fs: number, fallback: number) =>
    v === "normal" ? fallback : parseFloat(v) / fs;
  return {
    x0: sr.left + window.scrollX,
    y0: sr.top + window.scrollY,
    fs0,
    ls0: ratio(ss.letterSpacing, fs0, 0),
    lh0: ratio(ss.lineHeight, fs0, 1),
    x1: dr.left,
    y1: dr.top,
    fs1,
    ls1: ratio(ds.letterSpacing, fs1, 0),
    lh1: ratio(ds.lineHeight, fs1, 1),
  };
}

function show(pair: Pair, mode: "src" | "travel" | "dst") {
  pair.src.style.visibility = mode === "src" ? "visible" : "hidden";
  pair.fixed.style.visibility = mode === "travel" ? "visible" : "hidden";
  pair.dst.style.visibility = mode === "dst" ? "visible" : "hidden";
}

function place(pair: Pair, x: number, y: number, t: number) {
  const m = pair.m!;
  const f = pair.fixed.style;
  f.fontSize = `${lerp(m.fs0, m.fs1, t)}px`;
  f.letterSpacing = `${lerp(m.ls0, m.ls1, t)}em`;
  f.lineHeight = `${lerp(m.lh0, m.lh1, t)}`;
  f.transform = `translate3d(${x}px, ${y}px, 0)`;
}

/**
 * Carries the hero name and role label into the header as the page scrolls.
 * Fixed copies start exactly over the hero text. The name shrinks and glides to
 * the logo position; the role rides up with the page, parks in the header, then
 * slides right to make room as the name arrives. The real hero and header text
 * swap in and out at either end, so nothing is on screen twice.
 */
export function NameDock() {
  const nameRef = useRef<HTMLSpanElement>(null);
  const roleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const get = (attr: string, key: string) =>
      document.querySelector<HTMLElement>(`[${attr}="${key}"]`);
    const nameSrc = get("data-dock-src", "name");
    const nameDst = get("data-dock-dst", "name");
    const roleSrc = get("data-dock-src", "role");
    const roleDst = get("data-dock-dst", "role");

    if (!nameSrc || !nameDst || !roleSrc || !roleDst || !nameRef.current || !roleRef.current) {
      document.querySelectorAll<HTMLElement>("[data-dock-dst]").forEach((d) => {
        d.style.visibility = "visible";
      });
      return;
    }

    const name: Pair = { src: nameSrc, dst: nameDst, fixed: nameRef.current, m: null };
    const role: Pair = { src: roleSrc, dst: roleDst, fixed: roleRef.current, m: null };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!name.m) return;
      const s = window.scrollY;
      const distance = Math.max(1, name.m.y0 - name.m.y1);
      const p = clamp(s / (distance * TRAVEL));
      const mode = p <= 0 ? "src" : p >= 1 ? "dst" : "travel";

      if (reduce.matches) {
        // No travelling copies: the logo appears once the hero text has scrolled under the header.
        const docked = s >= distance;
        for (const pair of [name, role]) {
          pair.src.style.visibility = "visible";
          pair.fixed.style.visibility = "hidden";
          pair.dst.style.visibility = docked && pair.m ? "visible" : "hidden";
        }
        return;
      }

      show(name, mode);
      if (mode === "travel") {
        const e = ease(p);
        place(name, lerp(name.m.x0, name.m.x1, e), lerp(name.m.y0, name.m.y1, e), e);
      }

      if (!role.m) return; // too narrow for the header role: leave the hero label alone
      show(role, mode);
      if (mode === "travel") {
        const q = ease(clamp((p - ROLE_START) / (ROLE_END - ROLE_START)));
        const y = Math.max(role.m.y0 - s, role.m.y1);
        // The role's resting spot is the name's right edge plus a gap, so it stays ahead of the
        // shrinking name and settles at the header position exactly as the name lands.
        const nameRight = name.fixed.getBoundingClientRect().right;
        const rest = Math.max(role.m.x1, nameRight + ROLE_GAP);
        place(role, lerp(role.m.x0, rest, q), y, q);
      }
    };

    const compute = () => {
      name.m = measure(name.src, name.dst);
      role.m = measure(role.src, role.dst);
      if (!role.m) show(role, "src");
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
        ref={nameRef}
        className="invisible absolute left-0 top-0 block whitespace-nowrap font-medium text-fg will-change-transform"
      >
        {site.name}
        <span className="text-accent">.</span>
      </span>
      <span
        ref={roleRef}
        className="invisible absolute left-0 top-0 block whitespace-nowrap font-mono uppercase text-faint will-change-transform"
      >
        {site.title}
      </span>
    </div>
  );
}
