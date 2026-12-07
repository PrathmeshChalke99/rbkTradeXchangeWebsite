"use client";

/**
 * HeroFX: a premium animated backdrop for the first (hero) section of every page.
 * Mounted once in the site layout. It drops a canvas + light layers behind the hero content:
 *  - a constellation of slow drifting points that link up when close (coral and blue)
 *  - two soft light beams that sweep across
 * Pauses off-screen, is static for reduced motion, and never blocks clicks.
 */
import { useEffect } from "react";
import { usePathname } from "next/navigation";

type P = { x: number; y: number; vx: number; vy: number; r: number; c: number };

export function HeroFX() {
  const path = usePathname();

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("main#main section");
    if (!hero) return;
    if (hero.dataset.fx) return;
    hero.dataset.fx = "1";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const layer = document.createElement("div");
    layer.className = "hero-fx";
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML =
      '<canvas></canvas><i class="hero-fx-beam a"></i><i class="hero-fx-beam b"></i>';
    hero.insertBefore(layer, hero.firstChild);
    if (getComputedStyle(hero).position === "static") hero.style.position = "relative";

    const canvas = layer.querySelector("canvas") as HTMLCanvasElement;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let pts: P[] = [];
    let raf = 0;
    let visible = true;
    const mouse = { x: -999, y: -999 };
    const COLORS = ["250,127,99", "47,143,208"];

    const resize = () => {
      const r = hero.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(22, Math.min(58, Math.round((w * h) / 22000)));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: 1 + Math.random() * 1.6,
        c: Math.random() < 0.55 ? 0 : 1,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const LINK = 120;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        if (!reduce) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < -10) a.x = w + 10;
          if (a.x > w + 10) a.x = -10;
          if (a.y < -10) a.y = h + 10;
          if (a.y > h + 10) a.y = -10;
        }
        // gentle pull towards the pointer
        const mdx = mouse.x - a.x;
        const mdy = mouse.y - a.y;
        const md = Math.hypot(mdx, mdy);
        if (md < 160 && !reduce) {
          a.x += (mdx / md) * 0.35;
          a.y += (mdy / md) * 0.35;
        }
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(${COLORS[a.c]},${0.2 * (1 - d / LINK)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(${COLORS[a.c]},0.55)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      if (visible) draw();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -999;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(hero);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(hero);
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    if (reduce) draw();
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      layer.remove();
      delete hero.dataset.fx;
    };
  }, [path]);

  return null;
}
