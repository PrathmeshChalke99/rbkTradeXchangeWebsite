"use client";

/**
 * Animated sections for the Shipment Tracking page:
 *  - HowSteps: three steps that light up in sequence, each with its own mini animation.
 *  - ControlTower: an auto-updating list of shipments you can filter (illustrative data).
 *  - AlertStack: milestone notifications that arrive one after another (illustrative).
 */
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { Anchor, Bell, Check, Map as MapIcon, Radar, Search, Ship } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* How it works                                                         */
/* ------------------------------------------------------------------ */

function TypeDemo() {
  const full = "MSKU 4562178";
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN((v) => (v >= full.length + 8 ? 0 : v + 1)), 140);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="flex h-24 items-center justify-center">
      <div className="flex w-full max-w-[210px] items-center gap-2 rounded-xl border border-brand-line bg-white px-3 py-2.5 shadow-soft">
        <Search className="h-4 w-4 text-brand-slate" />
        <span className="font-mono text-sm font-semibold text-brand-ink">
          {full.slice(0, Math.min(n, full.length))}
          <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-[#FA7F63]" />
        </span>
      </div>
    </div>
  );
}

function RadarDemo() {
  return (
    <div className="relative mx-auto h-24 w-24">
      {[0, 1, 2].map((k) => (
        <motion.span
          key={k}
          className="absolute inset-0 rounded-full border-2 border-[#2f8fd0]"
          initial={{ scale: 0.2, opacity: 0.8 }}
          animate={{ scale: 1.15, opacity: 0 }}
          transition={{ duration: 2, repeat: Infinity, delay: k * 0.66, ease: "easeOut" }}
        />
      ))}
      <motion.span
        className="absolute inset-2 rounded-full"
        style={{ background: "conic-gradient(from 0deg, rgba(250,127,99,0), rgba(250,127,99,0.6))" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
      />
      <span className="absolute inset-[34%] flex items-center justify-center rounded-full bg-[#022350] text-white">
        <Radar className="h-4 w-4" />
      </span>
    </div>
  );
}

function RouteDemo() {
  return (
    <div className="flex h-24 items-center justify-center">
      <svg viewBox="0 0 220 90" className="w-full max-w-[220px]">
        <path id="how-route" d="M20,70 Q110,-14 200,60" fill="none" stroke="#9db3d3" strokeWidth="2" strokeDasharray="3 5" className="flow-dash" />
        <circle cx="20" cy="70" r="5" fill="#fff" stroke="#022350" strokeWidth="2.5" />
        <circle cx="200" cy="60" r="5" fill="#fff" stroke="#1d5fd6" strokeWidth="2.5" />
        <g>
          <animateMotion dur="4s" repeatCount="indefinite" rotate="auto">
            <mpath href="#how-route" />
          </animateMotion>
          <path d="M-8,-3 L6,-3 L10,0 L6,3 L-8,3 Z" fill="#022350" stroke="#fff" strokeWidth="1.2" />
          <rect x="-4" y="-1.8" width="2.6" height="3.6" rx="0.7" fill="#FA7F63" />
        </g>
      </svg>
    </div>
  );
}

export function HowSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();
  const [on, setOn] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) return setOn(3);
    const ids = [0, 1, 2].map((i) => setTimeout(() => setOn(i + 1), 500 + i * 900));
    return () => ids.forEach(clearTimeout);
  }, [inView, reduce]);

  const steps = [
    { t: "Enter a number", d: "Container, B/L or booking number.", v: <TypeDemo />, icon: Search },
    { t: "We match it", d: "The shipment is found and its events are read.", v: <RadarDemo />, icon: Radar },
    { t: "Follow the journey", d: "Route, vessel and every milestone on one screen.", v: <RouteDemo />, icon: MapIcon },
  ];

  return (
    <div ref={ref} className="relative">
      {/* connector line */}
      <div className="absolute left-[16.6%] right-[16.6%] top-[34px] hidden h-0.5 rounded-full bg-brand-line lg:block" aria-hidden>
        <motion.span
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#FA7F63] to-[#022350]"
          initial={{ width: 0 }}
          animate={{ width: on >= 3 ? "100%" : on === 2 ? "50%" : "0%" }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        />
      </div>
      <ol className="grid gap-5 lg:grid-cols-3">
        {steps.map((s, i) => {
          const lit = on > i;
          return (
            <motion.li
              key={s.t}
              initial={false}
              animate={lit ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0.45, y: 14, scale: 0.97 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "relative rounded-3xl border bg-white p-6 text-center transition-shadow",
                lit ? "border-[#FA7F63]/40 shadow-lift" : "border-brand-line shadow-soft",
              )}
            >
              <span
                className={cn(
                  "relative z-10 mx-auto flex h-[68px] w-[68px] items-center justify-center rounded-2xl text-white transition-colors duration-500",
                  lit ? "bg-gradient-to-br from-[#022350] to-[#1d5fd6]" : "bg-brand-slate/40",
                )}
              >
                <s.icon className="h-7 w-7" />
                {lit && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ring-white"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </motion.span>
                )}
              </span>
              <p className="mt-3 font-mono text-[10.5px] uppercase tracking-widest text-brand-accent-dark">Step {i + 1}</p>
              <h3 className="mt-1 font-heading text-lg font-semibold text-brand-ink">{s.t}</h3>
              <p className="mt-1 text-sm text-brand-slate">{s.d}</p>
              <div className="mt-4 rounded-2xl bg-brand-paper px-3 py-2">{s.v}</div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Control tower                                                        */
/* ------------------------------------------------------------------ */

type Row = { id: string; kind: string; route: string; p: number };

const ROWS: Row[] = [
  { id: "MSKU 4562178", kind: "Container", route: "Nhava Sheva → Rotterdam", p: 54 },
  { id: "RBKIN24001234", kind: "B/L", route: "Shanghai → Nhava Sheva", p: 78 },
  { id: "7745123890", kind: "Booking", route: "Mundra → Jebel Ali", p: 18 },
  { id: "TGHU 9087341", kind: "Container", route: "Chennai → Singapore", p: 92 },
  { id: "RBKIN24000877", kind: "B/L", route: "Hamburg → Colombo", p: 33 },
];

function statusOf(p: number) {
  if (p >= 100) return { t: "Delivered", c: "bg-emerald-400/15 text-emerald-300", g: "done" };
  if (p >= 85) return { t: "Arrived", c: "bg-sky-400/15 text-sky-300", g: "arrived" };
  if (p >= 25) return { t: "In transit", c: "bg-[#FA7F63]/15 text-[#ffb199]", g: "transit" };
  return { t: "Loaded", c: "bg-white/10 text-white/70", g: "loaded" };
}

export function ControlTower() {
  const reduce = useReducedMotion();
  const [rows, setRows] = useState(ROWS);
  const [filter, setFilter] = useState<"all" | "transit" | "arrived">("all");

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setRows((rs) =>
        rs.map((r, i) => {
          const step = 2 + ((i * 3) % 4);
          const n = r.p + step;
          return { ...r, p: n > 104 ? 6 : Math.min(100, n) };
        }),
      );
    }, 1300);
    return () => clearInterval(id);
  }, [reduce]);

  const shown = rows.filter((r) => {
    const g = statusOf(r.p).g;
    if (filter === "all") return true;
    if (filter === "transit") return g === "transit" || g === "loaded";
    return g === "arrived" || g === "done";
  });

  const tabs: ["all" | "transit" | "arrived", string][] = [
    ["all", "All"],
    ["transit", "In transit"],
    ["arrived", "Arrived"],
  ];

  return (
    <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FA7F63]/20 text-[#FA7F63]">
            <Ship className="h-4 w-4" />
          </span>
          <div>
            <p className="font-heading text-sm font-semibold text-white">All shipments</p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">Illustrative data</p>
          </div>
        </div>
        <div role="tablist" aria-label="Filter shipments" className="relative inline-flex rounded-full bg-white/10 p-1">
          {tabs.map(([id, l]) => (
            <button
              key={id}
              role="tab"
              aria-selected={filter === id}
              onClick={() => setFilter(id)}
              className={cn(
                "relative z-10 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
                filter === id ? "text-[#022350]" : "text-white/70 hover:text-white",
              )}
            >
              {filter === id && (
                <motion.span layoutId="tower-tab" className="absolute inset-0 -z-10 rounded-full bg-white" transition={{ type: "spring", stiffness: 420, damping: 32 }} />
              )}
              {l}
            </button>
          ))}
        </div>
      </div>

      <ul className="divide-y divide-white/10">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((r) => {
            const s = statusOf(r.p);
            return (
              <motion.li
                key={r.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-5 py-3.5 sm:grid-cols-[1.1fr_1.2fr_1fr_auto]"
              >
                <div className="min-w-0">
                  <p className="truncate font-mono text-sm font-semibold text-white">{r.id}</p>
                  <p className="text-[11px] text-white/50">{r.kind}</p>
                </div>
                <p className="hidden truncate text-xs text-white/70 sm:block">{r.route}</p>
                <div className="col-span-2 sm:col-span-1">
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/15">
                    <motion.span
                      className="block h-full rounded-full bg-gradient-to-r from-[#FA7F63] to-[#ffb199]"
                      animate={{ width: `${r.p}%` }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    />
                  </div>
                </div>
                <motion.span
                  key={s.t}
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={cn("row-start-1 justify-self-end rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide sm:row-start-auto", s.c)}
                >
                  {s.t}
                </motion.span>
              </motion.li>
            );
          })}
        </AnimatePresence>
        {shown.length === 0 && <li className="px-5 py-10 text-center text-sm text-white/50">Nothing here right now.</li>}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Alerts                                                               */
/* ------------------------------------------------------------------ */

const ALERTS = [
  { icon: Anchor, t: "Gate-in at Nhava Sheva", s: "Container MSKU 4562178" },
  { icon: Ship, t: "Vessel departed", s: "MV Horizon Star · 592W" },
  { icon: Bell, t: "ETA updated", s: "Arrival moved by one day" },
  { icon: Anchor, t: "Arrived at Rotterdam", s: "B/L RBKIN24001234" },
  { icon: Check, t: "Discharged", s: "Ready for delivery" },
];

export function AlertStack() {
  const reduce = useReducedMotion();
  const [n, setN] = useState(3);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setN((v) => v + 1), 2600);
    return () => clearInterval(id);
  }, [reduce]);

  const items = [0, 1, 2].map((k) => {
    const idx = n - k;
    return { key: idx, a: ALERTS[((idx % ALERTS.length) + ALERTS.length) % ALERTS.length], k };
  });

  return (
    <div className="relative">
      <div className="mb-3 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FA7F63]/20 text-[#FA7F63]">
          <Bell className="h-4 w-4" />
        </span>
        <div>
          <p className="font-heading text-sm font-semibold text-white">Milestone alerts</p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">Example</p>
        </div>
      </div>
      <div className="relative h-[250px]">
        <AnimatePresence initial={false}>
          {items.map(({ key, a, k }) => (
            <motion.div
              key={key}
              layout
              initial={{ opacity: 0, y: -40, scale: 0.92 }}
              animate={{ opacity: 1 - k * 0.28, y: k * 78, scale: 1 - k * 0.04 }}
              exit={{ opacity: 0, y: 260, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              className="absolute inset-x-0 top-0 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur"
              style={{ zIndex: 10 - k }}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#022350]">
                <a.icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">{a.t}</p>
                <p className="truncate text-xs text-white/60">{a.s}</p>
              </div>
              <span className="font-mono text-[10px] text-white/45">{k === 0 ? "now" : `${k * 3}m`}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
