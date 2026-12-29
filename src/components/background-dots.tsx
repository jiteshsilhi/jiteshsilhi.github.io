"use client";

import { useEffect, useRef } from "react";

// A lattice of faint dots that drift gently, lean with scroll and pointer, and — only
// around the pointer — light up and link to their neighbours with hairlines.
// Drawn on one canvas by a single rAF loop; no React state. Static under reduced motion.
const TILE_REM = 3.5;
const SCROLL_Y = 0.14;
const SCROLL_X = 0.05;
const POINTER_SHIFT = 14;
const DOT_ALPHA = 0.05;
const DOT_ALPHA_HI = 0.4;
const LINE_ALPHA = 0.2;
const EASE = 0.085;

type Rgb = [number, number, number];

function readColor(): Rgb {
  const hex = getComputedStyle(document.documentElement).getPropertyValue("--fg").trim();
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) return [128, 128, 128];
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function BackgroundDots() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let tile = 56;
    let rgb = readColor();
    const rgba = (a: number) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})`;

    let scrollT = window.scrollY;
    let scrollC = scrollT;
    let px = 0.5;
    let py = 0.5;
    let pxC = 0.5;
    let pyC = 0.5;
    let mx = -9999;
    let my = -9999;
    let mxC = mx;
    let myC = my;
    let strength = 0;
    let strengthT = 0;
    let raf = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      tile = parseFloat(getComputedStyle(document.documentElement).fontSize) * TILE_REM;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);

      const sx = scrollC * SCROLL_X;
      const sy = scrollC * SCROLL_Y;
      const ci = Math.floor(sx / tile);
      const cj = Math.floor(sy / tile);
      const ox = -(sx - ci * tile) - (pxC - 0.5) * POINTER_SHIFT;
      const oy = -(sy - cj * tile) - (pyC - 0.5) * POINTER_SHIFT;

      const cols = Math.ceil(w / tile) + 3;
      const rows = Math.ceil(h / tile) + 3;
      const amp = reduced ? 0 : tile * 0.2;
      const radius = Math.max(tile * 3.5, Math.min(Math.max(w, h) * 0.2, tile * 7));
      const link = tile * 1.6;
      const dotR = Math.max(1.1, tile / 44);

      const near: { x: number; y: number; t: number }[] = [];

      ctx.fillStyle = rgba(DOT_ALPHA);
      ctx.beginPath();
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          // Phase follows the lattice cell (not the screen slot) so dots never jump when the grid wraps.
          const gi = i + ci;
          const gj = j + cj;
          let x = (i - 1) * tile + ox;
          let y = (j - 1) * tile + oy;
          if (amp) {
            x += Math.sin(time * 0.00042 + gi * 1.7 + gj * 0.9) * amp;
            y += Math.cos(time * 0.00036 + gj * 1.3 - gi * 0.7) * amp;
          }
          if (x < -tile || x > w + tile || y < -tile || y > h + tile) continue;

          if (strength > 0.01) {
            const dx = mxC - x;
            const dy = myC - y;
            const d = Math.hypot(dx, dy);
            if (d < radius) {
              const k = 1 - d / radius;
              const t = k * k * (3 - 2 * k) * strength;
              // A gentle pull toward the pointer
              near.push({ x: x + dx * t * 0.1, y: y + dy * t * 0.1, t });
              continue;
            }
          }
          ctx.moveTo(x + dotR, y);
          ctx.arc(x, y, dotR, 0, Math.PI * 2);
        }
      }
      ctx.fill();

      if (!near.length) return;

      for (let a = 0; a < near.length; a++) {
        for (let b = a + 1; b < near.length; b++) {
          const d = Math.hypot(near[a].x - near[b].x, near[a].y - near[b].y);
          if (d > link) continue;
          const alpha = LINE_ALPHA * (1 - d / link) * Math.min(near[a].t, near[b].t);
          if (alpha < 0.004) continue;
          ctx.strokeStyle = rgba(alpha);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(near[a].x, near[a].y);
          ctx.lineTo(near[b].x, near[b].y);
          ctx.stroke();
        }
      }
      for (const n of near) {
        ctx.fillStyle = rgba(DOT_ALPHA + (DOT_ALPHA_HI - DOT_ALPHA) * n.t);
        ctx.beginPath();
        ctx.arc(n.x, n.y, dotR * (1 + n.t * 0.45), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const frame = (time: number) => {
      scrollC += (scrollT - scrollC) * EASE * 1.6;
      pxC += (px - pxC) * EASE;
      pyC += (py - pyC) * EASE;
      mxC += (mx - mxC) * EASE * 2;
      myC += (my - myC) * EASE * 2;
      strength += (strengthT - strength) * 0.08;
      draw(time);
      raf = requestAnimationFrame(frame);
    };

    resize();
    const themeObserver = new MutationObserver(() => {
      rgb = readColor();
      if (reduced) draw(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const onResize = () => {
      resize();
      if (reduced) draw(0);
    };
    window.addEventListener("resize", onResize);

    if (reduced) {
      draw(0);
      return () => {
        themeObserver.disconnect();
        window.removeEventListener("resize", onResize);
      };
    }

    const onScroll = () => {
      scrollT = window.scrollY;
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      px = e.clientX / w;
      py = e.clientY / h;
      mx = e.clientX;
      my = e.clientY;
      if (strengthT === 0) {
        mxC = mx;
        myC = my;
      }
      strengthT = 1;
    };
    const onLeave = () => {
      strengthT = 0;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="bg-pattern" />;
}
