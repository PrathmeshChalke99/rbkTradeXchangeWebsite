"use client";

/**
 * Shipment tracker (preview).
 * Choose Container / B/L / Booking number, enter it and track. A radar search plays, then an animated
 * route map and milestone timeline are shown. The data here is a SAMPLE generated from the number
 * entered, clearly labelled as such: live carrier tracking runs inside the Trade Portal.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, animate, motion } from "framer-motion";
import {
  ArrowRight,
  Anchor,
  Box,
  CalendarClock,
  Check,
  FileText,
  Hash,
  Loader2,
  Search,
  Ship,
  X,
} from "lucide-react";
import { WorldMap, type Port } from "./world-map";
import { LOGIN_URL } from "@/lib/platform-assets";
import { cn } from "@/lib/utils";

type Kind = "container" | "bl" | "booking";

const KINDS: {
  id: Kind;
  label: string;
  short: string;
  icon: typeof Box;
  placeholder: string;
  hint: string;
  sample: string;
  test: (v: string) => boolean;
}[] = [
  {
    id: "container",
    label: "Container No.",
    short: "Container",
    icon: Box,
    placeholder: "e.g. MSKU 4562178",
    hint: "4 letters followed by 7 digits",
    sample: "MSKU 4562178",
    test: (v) => /^[A-Z]{4}\d{7}$/.test(v),
  },
  {
    id: "bl",
    label: "B/L No.",
    short: "Bill of Lading",
    icon: FileText,
    placeholder: "e.g. RBKIN24001234",
    hint: "8 to 20 letters or digits",
    sample: "RBKIN24001234",
    test: (v) => /^[A-Z0-9]{8,20}$/.test(v),
  },
  {
    id: "booking",
    label: "Booking No.",
    short: "Booking",
    icon: Hash,
    placeholder: "e.g. 7745123890",
    hint: "6 to 20 letters or digits",
    sample: "7745123890",
    test: (v) => /^[A-Z0-9]{6,20}$/.test(v),
  },
];

const PORTS: Record<string, Port> = {
  jnpt: { name: "Nhava Sheva", lon: 72.95, lat: 18.95 },
  mundra: { name: "Mundra", lon: 69.7, lat: 22.8 },
  chennai: { name: "Chennai", lon: 80.3, lat: 13.1 },
  jebel: { name: "Jebel Ali", lon: 55.03, lat: 25.0 },
  sing: { name: "Singapore", lon: 103.8, lat: 1.27 },
  rott: { name: "Rotterdam", lon: 4.1, lat: 51.95 },
  ham: { name: "Hamburg", lon: 9.97, lat: 53.5 },
  shang: { name: "Shanghai", lon: 121.8, lat: 31.2 },
  ny: { name: "New York", lon: -74.05, lat: 40.67 },
  colombo: { name: "Colombo", lon: 79.85, lat: 6.95 },
};
const LANES: [string, string][] = [
  ["jnpt", "rott"],
  ["mundra", "jebel"],
  ["shang", "jnpt"],
  ["chennai", "sing"],
  ["jnpt", "ny"],
  ["ham", "colombo"],
];
const VESSELS = ["MV Horizon Star", "MV Blue Meridian", "MV Coral Voyager", "MV Northern Light", "MV Pacific Dawn"];

const STEPS = [
  { t: "Booking confirmed", icon: FileText },
  { t: "Container picked up", icon: Box },
  { t: "Gate-in at origin port", icon: Anchor },
  { t: "Loaded on vessel", icon: Ship },
  { t: "Vessel departed", icon: Ship },
  { t: "Arrived at destination port", icon: Anchor },
  { t: "Discharged", icon: Box },
  { t: "Out for delivery", icon: ArrowRight },
] as const;

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h >>> 0);
}

const fmt = (d: Date) =>
  d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });

type Result = {
  kind: Kind;
  number: string;
  from: Port;
  to: Port;
  current: number;
  progress: number;
  vessel: string;
  voyage: string;
  eta: string;
  etaDays: number;
  dates: string[];
  size: string;
};

function build(kind: Kind, number: string): Result {
  const h = hash(kind + number);
  const [a, b] = LANES[h % LANES.length];
  const current = 3 + ((h >>> 3) % 4); // 3..6
  const progress =
    current <= 3 ? 0.03 : current === 4 ? 0.22 + ((h >>> 5) % 50) / 100 : 0.98;
  const now = new Date();
  const day = 86400000;
  const dates = STEPS.map((_, i) => {
    const off = (i - current) * 2 + (i > current ? 1 : 0);
    return fmt(new Date(now.getTime() + off * day));
  });
  const etaDays = current >= 5 ? 0 : 5 + ((h >>> 7) % 14);
  return {
    kind,
    number,
    from: PORTS[a],
    to: PORTS[b],
    current,
    progress,
    vessel: VESSELS[(h >>> 9) % VESSELS.length],
    voyage: `${String(100 + ((h >>> 11) % 899))}${(h >>> 4) % 2 ? "E" : "W"}`,
    etaDays,
    eta: etaDays === 0 ? "Arrived" : fmt(new Date(now.getTime() + etaDays * day)),
    dates,
    size: (h >>> 13) % 2 ? "40' High Cube" : "20' Dry",
  };
}

function Radar({ kind }: { kind: string }) {
  const msgs = ["Reading the number", "Matching the booking", "Fetching vessel events", "Building your route"];
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => Math.min(msgs.length - 1, v + 1)), 480);
    return () => clearInterval(id);
  }, [msgs.length]);
  return (
    <div className="flex flex-col items-center py-14">
      <div className="relative h-36 w-36">
        {[0, 1, 2].map((k) => (
          <motion.span
            key={k}
            className="absolute inset-0 rounded-full border-2 border-[#2f8fd0]"
            initial={{ scale: 0.2, opacity: 0.8 }}
            animate={{ scale: 1.1, opacity: 0 }}
            transition={{ duration: 1.8, repeat: Infinity, delay: k * 0.6, ease: "easeOut" }}
          />
        ))}
        <motion.span
          className="absolute inset-3 rounded-full"
          style={{ background: "conic-gradient(from 0deg, rgba(250,127,99,0.0), rgba(250,127,99,0.55))" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
        />
        <span className="absolute inset-[38%] flex items-center justify-center rounded-full bg-white text-[#022350] shadow-lift">
          <Ship className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-brand-slate">{kind}</p>
      <AnimatePresence mode="wait">
        <motion.p
          key={i}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="mt-1 text-sm font-semibold text-brand-ink"
        >
          {msgs[i]}…
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const c = animate(0, to, { duration: 1.4, ease: "easeOut", onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [to]);
  return (
    <>
      {v}
      {suffix}
    </>
  );
}

function Ago() {
  const [s, setS] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setS((v) => v + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <>{s < 5 ? "just now" : `${s}s ago`}</>;
}

function ResultView({ r, onReset }: { r: Result; onReset: () => void }) {
  const pct = Math.round(
    ((r.current + (r.current === 4 ? (r.progress - 0.2) * 1.1 : 0)) / (STEPS.length - 1)) * 100,
  );
  const status =
    r.current <= 3 ? "At origin port" : r.current === 4 ? "In transit" : r.current === 5 ? "Arrived at port" : "Discharged";
  const lastDone = Math.max(0, r.current - 1);
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FA7F63]/15 px-3 py-1 text-xs font-semibold text-[#C9482A]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FA7F63] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FA7F63]" />
            </span>
            {status}
          </span>
          <span className="font-mono text-sm font-semibold text-brand-ink">{r.number}</span>
          <span className="hidden items-center gap-1.5 text-xs text-brand-slate sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Updated <Ago />
          </span>
        </div>
        <button onClick={onReset} className="btn-secondary !px-3 !py-1.5 text-xs">
          <X className="h-3.5 w-3.5" /> Track another
        </button>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { k: "Route", v: <>{r.from.name} → {r.to.name}</> },
          {
            k: "Estimated arrival",
            v:
              r.etaDays > 0 ? (
                <>
                  {r.eta} · in <CountUp to={r.etaDays} /> days
                </>
              ) : (
                "Arrived"
              ),
          },
          { k: "Vessel", v: `${r.vessel} · ${r.voyage}` },
          { k: "Container", v: r.size },
        ].map(({ k, v }, i) => (
          <motion.div
            key={k}
            initial={{ opacity: 0, y: 16, rotateX: -40 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: 0.1 + i * 0.09, type: "spring", stiffness: 160, damping: 16 }}
            style={{ transformPerspective: 600 }}
            className="rounded-xl border border-brand-line bg-white p-3.5 shadow-soft"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-brand-slate">{k}</p>
            <p className="mt-1 text-sm font-semibold text-brand-ink">{v}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        {/* night map */}
        <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl border border-[#12306a] bg-gradient-to-br from-[#04163a] via-[#0a2a63] to-[#0f3f86] p-3 sm:p-4">
          <div className="dot-grid-light absolute inset-0 opacity-20" aria-hidden />
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-[#7fd3ff]/15 to-transparent"
            initial={{ left: "-15%" }}
            animate={{ left: ["-15%", "105%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
          <div className="relative">
            <WorldMap from={r.from} to={r.to} progress={r.progress} dark className="h-auto w-full" />
            <div className="mt-3 flex items-center gap-3">
              <span className="font-mono text-[11px] font-semibold text-white/70">{r.from.name}</span>
              <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/15">
                <motion.span
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#FA7F63] to-[#ffb199]"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.span
                  className="absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                  animate={{ left: ["-10%", "110%"] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                />
              </div>
              <span className="font-mono text-[11px] font-semibold text-white/70">{r.to.name}</span>
              <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                <CountUp to={pct} suffix="%" />
              </span>
            </div>
          </div>
        </div>

        {/* timeline with a filling rail */}
        <ol className="relative rounded-2xl border border-brand-line bg-white p-4 shadow-soft">
          <span className="absolute bottom-8 left-[33px] top-8 w-0.5 rounded-full bg-brand-line" aria-hidden />
          <motion.span
            className="absolute left-[33px] top-8 w-0.5 origin-top rounded-full bg-gradient-to-b from-emerald-500 to-[#FA7F63]"
            style={{ height: `calc((100% - 4rem) * ${Math.min(1, r.current / (STEPS.length - 1))})` }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.6, ease: "easeOut", delay: 0.3 }}
            aria-hidden
          />
          {STEPS.map((s, i) => {
            const done = i < r.current;
            const now = i === r.current;
            const Icon = s.icon;
            return (
              <motion.li
                key={s.t}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.12 }}
                className="relative flex items-center gap-3 py-2"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.12, type: "spring", stiffness: 300, damping: 14 }}
                  className={cn(
                    "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2",
                    done && "border-emerald-500 bg-emerald-500 text-white",
                    now && "border-[#FA7F63] bg-white text-[#FA7F63]",
                    !done && !now && "border-brand-line bg-white text-brand-slate/60",
                  )}
                >
                  {done ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                  {now && <span className="absolute inset-0 animate-ping rounded-full border-2 border-[#FA7F63]/50" aria-hidden />}
                </motion.span>
                <div className="min-w-0 flex-1">
                  <p className={cn("text-sm font-semibold", done || now ? "text-brand-ink" : "text-brand-slate/70")}>{s.t}</p>
                  <p className="text-xs text-brand-slate">{done ? r.dates[i] : now ? "In progress" : `Est. ${r.dates[i]}`}</p>
                </div>
                {i === lastDone && done && (
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase text-emerald-600">Latest</span>
                )}
              </motion.li>
            );
          })}
        </ol>
      </div>
    </motion.div>
  );
}

export function ShipTracker() {
  const [kind, setKind] = useState<Kind>("container");
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<"form" | "search" | "result">("form");
  const [result, setResult] = useState<Result | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const k = useMemo(() => KINDS.find((x) => x.id === kind)!, [kind]);

  const run = (kindId: Kind, raw: string) => {
    const kd = KINDS.find((x) => x.id === kindId)!;
    const v = raw.replace(/[\s-]/g, "").toUpperCase();
    if (!v) return setError(`Enter a ${kd.short.toLowerCase()} number.`);
    if (!kd.test(v)) return setError(`That doesn't look like a valid ${kd.short.toLowerCase()} number. ${kd.hint}.`);
    setError(null);
    setPhase("search");
    setTimeout(() => {
      setResult(build(kindId, v));
      setPhase("result");
    }, 2100);
  };

  const reset = () => {
    setPhase("form");
    setResult(null);
    setValue("");
    setTimeout(() => input.current?.focus(), 50);
  };

  return (
    <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-brand-line bg-white shadow-lift">
      <div className="relative bg-gradient-to-br from-[#022350] via-[#0a3a7a] to-[#1d5fd6] p-5 sm:p-7">
        <div className="dot-grid-light absolute inset-0 opacity-25" aria-hidden />
        <div className="relative">
          <div role="tablist" aria-label="Track by" className="relative inline-flex rounded-full bg-white/10 p-1">
            {KINDS.map((x) => (
              <button
                key={x.id}
                role="tab"
                aria-selected={kind === x.id}
                disabled={phase === "search"}
                onClick={() => {
                  setKind(x.id);
                  setError(null);
                }}
                className={cn(
                  "relative z-10 flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm",
                  kind === x.id ? "text-[#022350]" : "text-white/75 hover:text-white",
                )}
              >
                {kind === x.id && (
                  <motion.span
                    layoutId="ship-tab"
                    className="absolute inset-0 -z-10 rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <x.icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{x.label}</span>
                <span className="sm:hidden">{x.short.split(" ")[0]}</span>
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              run(kind, value);
            }}
            className="mt-4 flex flex-col gap-3 sm:flex-row"
          >
            <label className="relative flex-1">
              <span className="sr-only">{k.label}</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-slate" />
              <input
                ref={input}
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={k.placeholder}
                autoComplete="off"
                spellCheck={false}
                disabled={phase === "search"}
                className="h-12 w-full rounded-xl border-0 bg-white pl-11 pr-4 font-mono text-sm text-brand-ink placeholder:text-brand-slate/60 focus:outline-none focus:ring-2 focus:ring-[#FA7F63]"
              />
            </label>
            <button
              type="submit"
              disabled={phase === "search"}
              className="btn btn-lg bg-[#FA7F63] text-[#022350] shadow-glow-coral hover:bg-[#ff9279] disabled:opacity-70"
            >
              {phase === "search" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Tracking
                </>
              ) : (
                <>
                  Track shipment <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-3 flex min-h-[24px] flex-wrap items-center gap-2 text-xs">
            {error ? (
              <motion.p
                key={error}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                role="alert"
                className="font-medium text-[#FDB9A8]"
              >
                {error}
              </motion.p>
            ) : (
              <>
                <span className="text-white/60">{k.hint}. Try a sample:</span>
                <button
                  type="button"
                  disabled={phase === "search"}
                  onClick={() => {
                    setValue(k.sample);
                    run(kind, k.sample);
                  }}
                  className="rounded-full border border-white/25 px-3 py-1 font-mono font-semibold text-white transition hover:bg-white/10"
                >
                  {k.sample}
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-7">
        <AnimatePresence mode="wait">
          {phase === "form" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid items-center gap-6 md:grid-cols-[1fr_1.2fr]"
            >
              <div>
                <p className="font-heading text-lg font-semibold text-brand-ink">Where is my shipment?</p>
                <p className="mt-2 text-sm text-brand-slate">
                  Enter a container, bill of lading or booking number to see the route, the vessel and every milestone.
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#04163a] via-[#0a2a63] to-[#0f3f86] p-3"><WorldMap from={PORTS.jnpt} to={PORTS.rott} progress={0.45} dark className="h-auto w-full" /></div>
            </motion.div>
          )}
          {phase === "search" && (
            <motion.div key="search" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Radar kind={k.label} />
            </motion.div>
          )}
          {phase === "result" && result && (
            <motion.div key="res" exit={{ opacity: 0 }}>
              <ResultView r={result} onReset={reset} />
              <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-2xl bg-brand-paper px-5 py-4 sm:flex-row">
                <p className="flex items-center gap-2 text-sm text-brand-slate">
                  <CalendarClock className="h-4 w-4 shrink-0 text-brand-accent-dark" />
                  <span>
                    <span className="font-semibold text-brand-ink">Sample preview.</span> Live carrier tracking for your
                    own shipments runs inside the Trade Portal.
                  </span>
                </p>
                <Link href={LOGIN_URL} className="btn-primary !py-2 text-sm">
                  Track live in the portal <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
