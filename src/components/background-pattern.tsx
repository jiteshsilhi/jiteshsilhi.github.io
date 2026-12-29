"use client";

import { useEffect, useRef } from "react";

// A faint crosshair lattice that drifts with scroll and leans away from the pointer.
// A brighter copy is revealed only around the cursor. Motion is written straight to
// the DOM from one rAF loop (no React state) and the loop sleeps once everything settles.
const TILE_REM = 3.5;
const SCROLL_SPEED = 0.14;
const SCROLL_DRIFT_X = 0.05;
const POINTER_SHIFT = 14;
const EASE = 0.085;

export function BackgroundPattern() {
  const rootRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const lightInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const base = baseRef.current;
    const light = lightRef.current;
    const lightInner = lightInnerRef.current;
    if (!root || !base || !light || !lightInner) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    let tile = 56;
    const measure = () => {
      tile = parseFloat(getComputedStyle(document.documentElement).fontSize) * TILE_REM;
    };
    measure();

    // Targets and eased current values
    let scrollT = window.scrollY;
    let scrollC = scrollT;
    let px = 0.5; // pointer position, 0..1
    let py = 0.5;
    let pxC = 0.5;
    let pyC = 0.5;
    let mx = -9999; // pointer position in px, for the spotlight
    let my = -9999;
    let mxC = mx;
    let myC = my;
    let raf = 0;
    let revealed = false;

    const wrap = (v: number) => ((v % tile) + tile) % tile;

    const frame = () => {
      raf = 0;
      scrollC += (scrollT - scrollC) * EASE * 1.6;
      pxC += (px - pxC) * EASE;
      pyC += (py - pyC) * EASE;
      mxC += (mx - mxC) * EASE * 2;
      myC += (my - myC) * EASE * 2;

      const x = -wrap(scrollC * SCROLL_DRIFT_X) - (pxC - 0.5) * POINTER_SHIFT;
      const y = -wrap(scrollC * SCROLL_SPEED) - (pyC - 0.5) * POINTER_SHIFT;
      const t = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      base.style.transform = t;
      lightInner.style.transform = t;
      light.style.setProperty("--mx", `${mxC.toFixed(1)}px`);
      light.style.setProperty("--my", `${myC.toFixed(1)}px`);

      const settled =
        Math.abs(scrollT - scrollC) < 0.1 &&
        Math.abs(px - pxC) < 0.0005 &&
        Math.abs(py - pyC) < 0.0005 &&
        Math.abs(mx - mxC) < 0.2 &&
        Math.abs(my - myC) < 0.2;
      if (!settled) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onScroll = () => {
      scrollT = window.scrollY;
      kick();
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      px = e.clientX / window.innerWidth;
      py = e.clientY / window.innerHeight;
      mx = e.clientX;
      my = e.clientY;
      if (!revealed) {
        revealed = true;
        mxC = mx;
        myC = my;
        light.style.opacity = "1";
      }
      kick();
    };
    const onLeave = () => {
      revealed = false;
      light.style.opacity = "0";
    };
    const onResize = () => {
      measure();
      kick();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);
    kick();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="bg-pattern">
      <div ref={baseRef} className="bg-pattern__layer bg-pattern__layer--base" />
      <div ref={lightRef} className="bg-pattern__light">
        <div ref={lightInnerRef} className="bg-pattern__layer bg-pattern__layer--hi" />
      </div>
    </div>
  );
}
