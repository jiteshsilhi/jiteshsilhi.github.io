"use client";

import { useEffect, useRef } from "react";

// A field of dots that wander continuously. Around the pointer the dots are pulled along
// with it and connect with hairlines — to the pointer, and to each other — which fade as
// dots drift apart and re-form with whichever dot comes into range next (usually the ones
// ahead of the direction of travel). Drawn on one canvas by a single rAF loop, no React state.
// Static dots only under reduced motion.
const TILE_REM = 3.5; // average spacing between dots
const SCROLL_Y = 0.14;
const SCROLL_X = 0.05;
const POINTER_SHIFT = 14;
const DOT_ALPHA = 0.05;
const DOT_ALPHA_HI = 0.45;
const LINK_ALPHA = 0.22;
const POINTER_LINK_ALPHA = 0.34;
const POINTER_LINKS = 7;
const EASE = 0.085;

type Rgb = [number, number, number];
type Dot = { x: number; y: number; a: number; s: number; f: number; ph: number; ox: number; oy: number };
type Near = { x: number; y: number; t: number };

function readColor(): Rgb {
  const hex = getComputedStyle(document.documentElement).getPropertyValue("--fg").trim();
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) return [128, 128, 128];
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const wrap = (v: number, size: number) => ((v % size) + size) % size;

export function BackgroundNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let tile = 56;
    let margin = 56;
    let worldW = 0;
    let worldH = 0;
    let dots: Dot[] = [];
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
    let pvx = 0;
    let pvy = 0;
    let strength = 0;
    let strengthT = 0;
    let last = 0;
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      tile = parseFloat(getComputedStyle(document.documentElement).fontSize) * TILE_REM;
      margin = tile;
      worldW = w + margin * 2;
      worldH = h + margin * 2;
      const count = Math.min(700, Math.round((worldW * worldH) / (tile * tile * 1.15)));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * worldW,
        y: Math.random() * worldH,
        a: Math.random() * Math.PI * 2,
        s: tile * (0.1 + Math.random() * 0.16), // wander speed, px/s
        f: 0.15 + Math.random() * 0.35, // how fast its heading meanders
        ph: Math.random() * Math.PI * 2,
        ox: 0,
        oy: 0,
      }));
    };

    const draw = (time: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);

      const sx = scrollC * SCROLL_X + (0.5 - pxC) * POINTER_SHIFT;
      const sy = scrollC * SCROLL_Y + (0.5 - pyC) * POINTER_SHIFT;
      const radius = Math.max(tile * 3.5, Math.min(Math.max(w, h) * 0.2, tile * 7));
      const link = tile * 1.7;
      const dotR = Math.max(1.1, tile / 44);
      const active = strength > 0.01;
      const damp = Math.pow(0.94, dt * 60);
      const pull = tile * 2.6;
      const cap = tile * 1.2;

      const near: Near[] = [];
      const toPointer: { x: number; y: number; d: number }[] = [];

      ctx.fillStyle = rgba(DOT_ALPHA);
      ctx.beginPath();
      for (const p of dots) {
        if (dt > 0) {
          p.a += Math.sin(time * 0.001 * p.f + p.ph) * 0.9 * dt;
          p.x = wrap(p.x + (Math.cos(p.a) * p.s + p.ox) * dt, worldW);
          p.y = wrap(p.y + (Math.sin(p.a) * p.s + p.oy) * dt, worldH);
          p.ox *= damp;
          p.oy *= damp;
        }
        const x = wrap(p.x - sx, worldW) - margin;
        const y = wrap(p.y - sy, worldH) - margin;
        if (x < -4 || x > w + 4 || y < -4 || y > h + 4) continue;

        if (active) {
          const dx = mxC - x;
          const dy = myC - y;
          const d = Math.hypot(dx, dy);
          if (d < radius) {
            const k = 1 - d / radius;
            const t = k * k * (3 - 2 * k) * strength;
            if (dt > 0 && d > 0.001) {
              // Pulled toward the pointer, carried along with its motion, but never piling onto it.
              const toward = d > tile * 0.8 ? 1 : -1;
              p.ox += ((dx / d) * pull * toward * t + pvx * 0.9 * t) * dt;
              p.oy += ((dy / d) * pull * toward * t + pvy * 0.9 * t) * dt;
              const sp = Math.hypot(p.ox, p.oy);
              if (sp > cap) {
                p.ox *= cap / sp;
                p.oy *= cap / sp;
              }
            }
            near.push({ x, y, t });
            toPointer.push({ x, y, d });
            continue;
          }
        }
        ctx.moveTo(x + dotR, y);
        ctx.arc(x, y, dotR, 0, Math.PI * 2);
      }
      ctx.fill();

      if (!near.length) return;

      ctx.lineWidth = 1;
      for (let a = 0; a < near.length; a++) {
        for (let b = a + 1; b < near.length; b++) {
          const d = Math.hypot(near[a].x - near[b].x, near[a].y - near[b].y);
          if (d > link) continue;
          const alpha = LINK_ALPHA * (1 - d / link) * Math.min(near[a].t, near[b].t);
          if (alpha < 0.004) continue;
          ctx.strokeStyle = rgba(alpha);
          ctx.beginPath();
          ctx.moveTo(near[a].x, near[a].y);
          ctx.lineTo(near[b].x, near[b].y);
          ctx.stroke();
        }
      }

      toPointer.sort((a, b) => a.d - b.d);
      for (const n of toPointer.slice(0, POINTER_LINKS)) {
        const alpha = POINTER_LINK_ALPHA * (1 - n.d / radius) * strength;
        if (alpha < 0.004) continue;
        ctx.strokeStyle = rgba(alpha);
        ctx.beginPath();
        ctx.moveTo(mxC, myC);
        ctx.lineTo(n.x, n.y);
        ctx.stroke();
      }

      for (const n of near) {
        ctx.fillStyle = rgba(DOT_ALPHA + (DOT_ALPHA_HI - DOT_ALPHA) * n.t);
        ctx.beginPath();
        ctx.arc(n.x, n.y, dotR * (1 + n.t * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }

      // The pointer itself is a node in the network
      ctx.fillStyle = rgba(0.5 * strength);
      ctx.beginPath();
      ctx.arc(mxC, myC, dotR * 1.5, 0, Math.PI * 2);
      ctx.fill();
    };

    const frame = (time: number) => {
      const dt = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      scrollC += (scrollT - scrollC) * EASE * 1.6;
      pxC += (px - pxC) * EASE;
      pyC += (py - pyC) * EASE;
      const pmx = mxC;
      const pmy = myC;
      mxC += (mx - mxC) * EASE * 2.5;
      myC += (my - myC) * EASE * 2.5;
      if (dt > 0 && strengthT > 0) {
        pvx += ((mxC - pmx) / dt - pvx) * 0.2;
        pvy += ((myC - pmy) / dt - pvy) * 0.2;
      } else {
        pvx *= 0.9;
        pvy *= 0.9;
      }
      strength += (strengthT - strength) * 0.08;
      draw(time, dt);
      raf = requestAnimationFrame(frame);
    };

    resize();
    const themeObserver = new MutationObserver(() => {
      rgb = readColor();
      if (reduced) draw(0, 0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const onResize = () => {
      resize();
      if (reduced) draw(0, 0);
    };
    window.addEventListener("resize", onResize);

    if (reduced) {
      draw(0, 0);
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
