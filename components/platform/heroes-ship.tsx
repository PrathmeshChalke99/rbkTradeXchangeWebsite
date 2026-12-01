"use client";

import { useId, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Anchor, Check, Ship } from "lucide-react";
import { HeroCopy, heroPad } from "./hero-copy";
import {
  MAP_H,
  MAP_W,
  arc,
  landDots,
  px,
  py,
  type Port,
} from "./world-map";
import { cn } from "@/lib/utils";

const P: Record<string, Port> = {
  jnpt: { name: "Nhava Sheva", lon: 72.95, lat: 18.95 },
  rott: { name: "Rotterdam", lon: 4.1, lat: 51.95 },
  shang: { name: "Shanghai", lon: 121.8, lat: 31.2 },
  ham: { name: "Hamburg", lon: 9.97, lat: 53.5 },
  colombo: { name: "Colombo", lon: 79.85, lat: 6.95 },
  sing: { name: "Singapore", lon: 103.8, lat: 1.27 },
  ny: { name: "New York", lon: -74.05, lat: 40.67 },
  jebel: { name: "Jebel Ali", lon: 55.03, lat: 25 },
};

// lane, duration (s), start offset (s)
const LANES: [Port, Port, number, number][] = [
  [P.jnpt, P.rott, 16, 0],
  [P.shang, P.jnpt, 14, -6],
  [P.ham, P.colombo, 18, -9],
  [P.sing, P.jebel, 12, -3],
  [P.rott, P.ny, 15, -11],
];

function NightMap() {
  const uid = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const dots = useMemo(landDots, []);
  const lanes = useMemo(
    () => LANES.map(([a, b, dur, off]) => ({ a, b, dur, off, ...arc(a, b, 0.3) })),
    [],
  );
  const ports = useMemo(() => {
    const m = new Map<string, Port>();
    LANES.forEach(([a, b]) => {
      m.set(a.name, a);
      m.set(b.name, b);
    });
    return Array.from(m.values());
  }, []);

  return (
    <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="h-auto w-full" role="img" aria-label="Ships moving between ports on a world map">
      <defs>
        <filter id={`g${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {lanes.map((l, i) => (
          <path key={i} id={`l${uid}${i}`} d={l.d} />
        ))}
      </defs>

      <g fill="#3a6bb3">
        {dots.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.35" opacity={0.55 + ((i * 37) % 10) / 25} />
        ))}
      </g>

      {lanes.map((l, i) => (
        <g key={i}>
          <path d={l.d} fill="none" stroke="#5f89cc" strokeOpacity="0.55" strokeWidth="1.4" className="flow-dash" />
          {/* comet trail that travels with the ship */}
          {!reduce && (
            <path
              d={l.d}
              pathLength={100}
              fill="none"
              stroke="#FA7F63"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeDasharray="9 91"
              filter={`url(#g${uid})`}
            >
              <animate attributeName="stroke-dashoffset" values="9;-91" dur={`${l.dur}s`} begin={`${l.off}s`} repeatCount="indefinite" />
            </path>
          )}
          {!reduce && (
            <g>
              <animateMotion dur={`${l.dur}s`} begin={`${l.off}s`} repeatCount="indefinite" rotate="auto">
                <mpath href={`#l${uid}${i}`} />
              </animateMotion>
              <circle r="12" fill="#FA7F63" opacity="0.2">
                <animate attributeName="r" values="5;18;5" dur="2s" repeatCount="indefinite" />
              </circle>
              <path d="M-8,-3.2 L6,-3.2 L10,0 L6,3.2 L-8,3.2 Z" fill="#fff" stroke="#022350" strokeWidth="1.2" strokeLinejoin="round" />
              <rect x="-4.5" y="-1.8" width="2.8" height="3.6" rx="0.7" fill="#FA7F63" />
              <rect x="-0.8" y="-1.8" width="2.8" height="3.6" rx="0.7" fill="#2f8fd0" />
            </g>
          )}
        </g>
      ))}

      {ports.map((p) => (
        <g key={p.name}>
          <circle cx={px(p.lon)} cy={py(p.lat)} r="8" fill="#7fd3ff" opacity="0.25">
            <animate attributeName="r" values="3;14;3" dur="3s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.45;0;0.45" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx={px(p.lon)} cy={py(p.lat)} r="3.4" fill="#0b2a5c" stroke="#7fd3ff" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

const EVENTS = [
  "Booking confirmed",
  "Container picked up",
  "Gate-in at origin port",
  "Loaded on vessel",
  "Vessel departed",
  "Arrived at destination port",
  "Discharged",
  "Out for delivery",
];

function Ticker() {
  const items = [...EVENTS, ...EVENTS];
  return (
    <div className="relative mt-10 overflow-hidden border-y border-white/10 py-3 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <motion.div
        className="flex w-max gap-10"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      >
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-2.5 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
            <i className="h-1.5 w-1.5 rounded-full bg-[#FA7F63]" />
            {t}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function Glass({
  className,
  delay = 0,
  children,
}: {
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.5 + delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn("absolute z-10 hidden sm:block", className)}
    >
      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 5 + delay * 2, repeat: Infinity, ease: "easeInOut" }}
        className="rounded-2xl border border-white/15 bg-white/10 p-3.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function ShipHero() {
  return (
    <section className="hero-night relative overflow-hidden text-white">
      <div className="dot-grid-light absolute inset-0 opacity-30" aria-hidden />
      <div className="aurora-blob -right-24 top-0 h-[28rem] w-[28rem] bg-brand-sky/25" aria-hidden />
      <div className="aurora-blob -left-24 bottom-0 h-80 w-80 bg-[#FA7F63]/15" aria-hidden />

      <div
        className={cn(
          "relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8",
          heroPad,
        )}
      >
        <HeroCopy
          dark
          eyebrow="Shipment Tracking"
          title={
            <>
              Know where every container{" "}
              <span className="gradient-text-light">is, right now.</span>
            </>
          }
          text="Track by container, bill of lading or booking number. See the route, the vessel and every milestone to delivery."
          primary={{ label: "Track a shipment", href: "#track" }}
          secondary={{ label: "Open the Trade Portal", href: "/trade-management" }}
        />

        <div className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#06193d]/70 p-3 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)] backdrop-blur sm:p-5">
            <NightMap />
            {/* sweeping scan bar */}
            <motion.span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-[#7fd3ff]/15 to-transparent"
              initial={{ left: "-15%" }}
              animate={{ left: ["-15%", "105%"] }}
              transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/30 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/80">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Live view
            </div>
          </div>

          <Glass className="-left-6 top-[14%]" delay={0}>
            <p className="font-mono text-[9.5px] uppercase tracking-widest text-white/60">Container · sample</p>
            <p className="mt-0.5 text-sm font-semibold text-white">MSKU 4562178</p>
            <div className="mt-2 h-1.5 w-44 overflow-hidden rounded-full bg-white/15">
              <motion.span
                className="block h-full rounded-full bg-gradient-to-r from-[#FA7F63] to-[#ffb199]"
                animate={{ width: ["10%", "78%", "78%", "10%"] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-white/75">
              <Ship className="h-3 w-3 text-[#FA7F63]" /> In transit
            </p>
          </Glass>

          <Glass className="-right-4 top-[40%]" delay={0.3}>
            <p className="font-mono text-[9.5px] uppercase tracking-widest text-white/60">B/L · sample</p>
            <p className="mt-0.5 text-sm font-semibold text-white">RBKIN24001234</p>
            <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300">
              <Check className="h-3.5 w-3.5" /> Discharged
            </p>
          </Glass>

          <Glass className="bottom-[6%] left-[6%]" delay={0.6}>
            <p className="font-mono text-[9.5px] uppercase tracking-widest text-white/60">Booking · sample</p>
            <p className="mt-0.5 text-sm font-semibold text-white">7745123890</p>
            <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-white/75">
              <Anchor className="h-3 w-3 text-[#7fd3ff]" />
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7fd3ff] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7fd3ff]" />
              </span>
              Loaded on vessel
            </p>
          </Glass>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <Ticker />
      </div>
    </section>
  );
}
