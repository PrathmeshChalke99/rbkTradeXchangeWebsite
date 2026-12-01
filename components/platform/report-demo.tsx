"use client";

/**
 * Interactive "AI robot reads your documents and writes the report" scene
 * (Client Assessment + LC Discrepancy pages).
 *  - Drag a document onto the robot, or tap it, to feed it. (If nobody interacts, it runs by itself.)
 *  - The robot's eyes follow your cursor; tap the robot and it talks.
 *  - After all documents are in: it thinks, writes a dummy report, celebrates.
 *  - Tap any finding in the finished report to open its detail.
 *  - "See the actual report" opens a contact form popup (X, Esc, outside click or Cancel close it).
 * The report is generic dummy content, never a real client's data.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Cog,
  FileText,
  GripVertical,
  MousePointerClick,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FormError, Spinner } from "@/components/pages/auth-shell";
import { cn } from "@/lib/utils";

type Variant = "assessment" | "lc";

const CONFIG = {
  assessment: {
    title: "Credit Feasibility Assessment",
    files: ["CIBIL report", "GSTR-3B", "Bank statements", "Audited financials"],
    think: ["Reading every page", "Calculating ratios", "Building the risk scorecard"],
    items: [
      {
        k: "Liquidity",
        v: 0.72,
        d: "Current ratio and cash buffers look healthy against short-term dues. Illustrative finding.",
      },
      {
        k: "Leverage",
        v: 0.55,
        d: "Debt against net worth is moderate. A lender may ask for the existing debt sheet. Illustrative finding.",
      },
      {
        k: "Banking behaviour",
        v: 0.84,
        d: "Regular inflows and few returned cheques across twelve months. Illustrative finding.",
      },
    ],
  },
  lc: {
    title: "LC Discrepancy Report",
    files: ["Letter of Credit", "Commercial invoice", "Bill of lading", "Packing list"],
    think: ["Reading the LC terms", "Checking UCP 600 / ISBP 821", "Grading each discrepancy"],
    items: [
      {
        k: "Amount differs from LC",
        s: "High",
        d: "The invoice total is higher than the LC amount. Suggested fix: correct the invoice or ask for an LC amendment. Illustrative finding.",
      },
      {
        k: "Port of discharge",
        s: "Medium",
        d: "The bill of lading names a different discharge port than the LC. Suggested fix: align the port or amend. Illustrative finding.",
      },
      {
        k: "Presentation date",
        s: "Low",
        d: "Documents are close to the latest presentation date. Suggested fix: present early. Illustrative finding.",
      },
    ],
  },
} as const;

const N = 4;
const TICK = 2000;
const DONE_AT = 7; // ticks after the last document is in

function Skel({ w = "100%", className }: { w?: string; className?: string }) {
  return <span style={{ width: w }} className={cn("block h-2 rounded-full bg-brand-line/80", className)} />;
}

function Fade({ show, children }: { show: boolean; children: React.ReactNode }) {
  return (
    <motion.div
      initial={false}
      animate={show ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 12, filter: "blur(4px)" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- robot ---------------- */

type PoseProps = { upper: number; fore: number | number[]; loop: boolean; dur: number };

/**
 * One jointed arm: shoulder -> upper arm -> elbow -> forearm -> hand with thumb.
 * Angles are "outward / toward body" so the same pose works for both sides.
 * An invisible circle around each pivot keeps the SVG bounding box centred on the joint,
 * so rotation always happens around the shoulder / elbow.
 */
function Arm({
  side,
  x,
  y,
  upper,
  fore,
  loop,
  dur,
}: PoseProps & { side: 1 | -1; x: number; y: number }) {
  const foreAnim = Array.isArray(fore) ? fore.map((f) => -side * f) : -side * fore;
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.g
        initial={false}
        animate={{ rotate: side * upper }}
        transition={{ type: "spring", stiffness: 140, damping: 14 }}
      >
        <circle r="90" fill="transparent" />
        {/* upper arm */}
        <rect x="-7" y="-4" width="14" height="38" rx="7" fill="url(#rb-shell)" stroke="#022350" strokeWidth="3" />
        <g transform="translate(0 32)">
          <motion.g
            initial={false}
            animate={{ rotate: foreAnim }}
            transition={
              loop
                ? { duration: dur, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }
                : { type: "spring", stiffness: 140, damping: 14 }
            }
          >
            <circle r="58" fill="transparent" />
            {/* forearm */}
            <rect x="-6" y="-4" width="12" height="34" rx="6" fill="url(#rb-shell)" stroke="#022350" strokeWidth="3" />
            {/* elbow joint */}
            <circle r="7.5" fill="#022350" />
            <circle r="2.6" fill="#7fd3ff" />
            {/* hand */}
            <g transform="translate(0 36)">
              <ellipse cx={-side * 8} cy="-3" rx="3.6" ry="5.4" transform={`rotate(${side * 30} ${-side * 8} -3)`} fill="#FA7F63" stroke="#022350" strokeWidth="2.4" />
              <circle r="9.5" fill="#FA7F63" stroke="#022350" strokeWidth="3" />
              <path d="M-4 5 q4 3 8 0" fill="none" stroke="#022350" strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
            </g>
          </motion.g>
        </g>
      </motion.g>
    </g>
  );
}


type Mood = "idle" | "collect" | "think" | "write" | "done";

function Robot({
  mood,
  look,
  open,
  poke,
}: {
  mood: Mood;
  look: { x: number; y: number };
  open: boolean;
  poke: number;
}) {
  const thinking = mood === "think";
  const writing = mood === "write";
  const happy = mood === "done";
  const rest = { upper: 16, fore: 22 as number | number[], loop: false, dur: 0.7 };
  const poseL: PoseProps = open
    ? { upper: 58, fore: 10, loop: false, dur: 0.3 }
    : mood === "collect"
      ? { upper: 78, fore: [4, 42], loop: true, dur: 0.55 }
      : happy
        ? { upper: 152, fore: [10, 40], loop: true, dur: 0.5 }
        : rest;
  const poseR: PoseProps = open
    ? { upper: 58, fore: 10, loop: false, dur: 0.3 }
    : mood === "idle"
      ? { upper: 146, fore: [8, 46], loop: true, dur: 0.45 }
      : thinking
        ? { upper: 22, fore: [112, 126], loop: true, dur: 0.8 }
        : writing
          ? { upper: 72, fore: [-24, 8], loop: true, dur: 0.4 }
          : happy
            ? { upper: 152, fore: [40, 10], loop: true, dur: 0.5 }
            : rest;
  const ex = thinking || writing ? (writing ? 4 : 0) : look.x;
  const ey = thinking ? -3 : writing ? 1 : look.y;

  return (
    <motion.svg
      viewBox="0 0 240 300"
      className="h-full w-full overflow-visible"
      animate={{ y: [0, -9, 0] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      role="img"
      aria-label="AI assistant robot"
    >
      <defs>
        <linearGradient id="rb-shell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#eaf1fd" />
          <stop offset="1" stopColor="#cfdcf3" />
        </linearGradient>
        <linearGradient id="rb-visor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12306a" />
          <stop offset="1" stopColor="#031634" />
        </linearGradient>
        <radialGradient id="rb-thrust" cx="0.5" cy="0" r="0.8">
          <stop offset="0" stopColor="#7fd3ff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#7fd3ff" stopOpacity="0" />
        </radialGradient>
        <filter id="rb-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ground shadow + thruster */}
      <ellipse cx="120" cy="288" rx="46" ry="6" fill="#022350" opacity="0.14" />
      <motion.path
        d="M98 236 L142 236 L128 276 L112 276 Z"
        fill="url(#rb-thrust)"
        animate={{ opacity: [0.55, 1, 0.55], scaleY: [0.9, 1.15, 0.9] }}
        style={{ originY: "236px" }}
        transition={{ duration: 0.9, repeat: Infinity }}
      />

      {/* orbiting sparks while thinking */}
      {thinking && (
        <motion.g
          style={{ originX: "120px", originY: "84px" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        >
          {[0, 1, 2, 3, 4].map((k) => (
            <circle
              key={k}
              cx={120 + 92 * Math.cos((k * 2 * Math.PI) / 5)}
              cy={84 + 54 * Math.sin((k * 2 * Math.PI) / 5)}
              r={k % 2 ? 4 : 5.5}
              fill={k % 2 ? "#2f8fd0" : "#FA7F63"}
              filter="url(#rb-glow)"
            />
          ))}
        </motion.g>
      )}

      {/* the whole body squashes when poked */}
      <motion.g
        key={poke}
        initial={poke ? { scaleY: 0.9, scaleX: 1.06 } : false}
        animate={{ scaleY: 1, scaleX: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 9 }}
        style={{ originX: "120px", originY: "240px" }}
      >
        {/* antenna */}
        <line x1="120" y1="30" x2="120" y2="12" stroke="#022350" strokeWidth="4" strokeLinecap="round" />
        <motion.circle
          cx="120"
          cy="9"
          r="7"
          fill="#FA7F63"
          filter="url(#rb-glow)"
          animate={{ scale: thinking ? [1, 1.6, 1] : [1, 1.25, 1], opacity: [0.75, 1, 0.75] }}
          transition={{ duration: thinking ? 0.55 : 1.8, repeat: Infinity }}
          style={{ originX: "120px", originY: "9px" }}
        />

        {/* arms (behind the body) */}
        <Arm side={1} x={76} y={150} {...poseL} />
        <Arm side={-1} x={164} y={150} {...poseR} />

        {/* body */}
        <path
          d="M70 132 Q70 124 80 124 H160 Q170 124 170 132 V204 Q170 238 120 238 Q70 238 70 204 Z"
          fill="url(#rb-shell)"
          stroke="#022350"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <ellipse cx="92" cy="160" rx="7" ry="22" fill="#fff" opacity="0.7" />
        {/* feed slot */}
        <motion.rect
          x="88"
          y="138"
          width="64"
          rx="9"
          fill="#022350"
          animate={{ height: open ? 22 : 15, y: open ? 134 : 138 }}
          transition={{ duration: 0.2 }}
        />
        <motion.rect
          x="94"
          y="143"
          width="52"
          height="5"
          rx="2.5"
          fill="#FA7F63"
          filter="url(#rb-glow)"
          animate={{ opacity: open ? 1 : mood === "collect" ? [0.4, 1, 0.4] : 0.35 }}
          transition={{ duration: 1, repeat: Infinity }}
        />
        {/* chest panel */}
        <rect x="88" y="168" width="64" height="50" rx="12" fill="#eef4ff" stroke="#022350" strokeWidth="2.5" />
        {happy ? (
          <motion.path
            d="M102 194 l12 12 l24 -26"
            fill="none"
            stroke="#10b981"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5 }}
          />
        ) : thinking || writing ? (
          [0, 1, 2, 3, 4].map((k) => (
            <motion.rect
              key={k}
              x={98 + k * 10}
              y={190}
              width="6"
              height="20"
              rx="3"
              fill="#2f8fd0"
              style={{ originY: "210px" }}
              animate={{ scaleY: [0.25, 1, 0.4, 0.85, 0.25] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: k * 0.11 }}
            />
          ))
        ) : (
          <>
            <text x="120" y="190" textAnchor="middle" fontSize="15" fontWeight="800" fill="#022350" fontFamily="Sora, sans-serif">
              AI
            </text>
            <circle cx="108" cy="205" r="3" fill="#10b981" />
            <circle cx="120" cy="205" r="3" fill="#2f8fd0" />
            <circle cx="132" cy="205" r="3" fill="#FA7F63" />
          </>
        )}
        {/* belt ring */}
        <path d="M72 212 Q120 226 168 212" fill="none" stroke="#FA7F63" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />

        {/* shoulder caps */}
        {[76, 164].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="150" r="9" fill="url(#rb-shell)" stroke="#022350" strokeWidth="3" />
            <circle cx={cx} cy="150" r="3" fill="#FA7F63" />
          </g>
        ))}

        {/* neck */}
        <rect x="104" y="112" width="32" height="16" rx="6" fill="#022350" />

        {/* head */}
        <rect x="52" y="30" width="136" height="88" rx="34" fill="url(#rb-shell)" stroke="#022350" strokeWidth="4" />
        {/* ears */}
        <rect x="38" y="60" width="16" height="36" rx="8" fill="#022350" />
        <rect x="186" y="60" width="16" height="36" rx="8" fill="#022350" />
        <circle cx="46" cy="78" r="3.2" fill="#7fd3ff" filter="url(#rb-glow)" />
        <circle cx="194" cy="78" r="3.2" fill="#7fd3ff" filter="url(#rb-glow)" />
        {/* visor */}
        <rect x="64" y="42" width="112" height="64" rx="26" fill="url(#rb-visor)" />
        <path d="M74 56 Q96 46 126 48" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.28" />

        {/* eyes / thinking waveform */}
        {thinking ? (
          [0, 1, 2, 3, 4, 5, 6].map((k) => (
            <motion.rect
              key={k}
              x={90 + k * 10}
              y={68}
              width="5"
              height="22"
              rx="2.5"
              fill="#7fd3ff"
              filter="url(#rb-glow)"
              style={{ originY: "79px" }}
              animate={{ scaleY: [0.2, 1, 0.35, 0.8, 0.2] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: k * 0.09 }}
            />
          ))
        ) : happy ? (
          <>
            <motion.path d="M88 82 q12 -18 24 0" fill="none" stroke="#7fe3c3" strokeWidth="6" strokeLinecap="round" filter="url(#rb-glow)" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
            <motion.path d="M128 82 q12 -18 24 0" fill="none" stroke="#7fe3c3" strokeWidth="6" strokeLinecap="round" filter="url(#rb-glow)" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
          </>
        ) : (
          <motion.g animate={{ x: ex, y: ey }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
            {[100, 140].map((cx) => (
              <motion.rect
                key={cx}
                x={cx - 8}
                y={66}
                width="16"
                height={open ? 24 : 20}
                rx="8"
                fill="#7fd3ff"
                filter="url(#rb-glow)"
                style={{ originY: "76px" }}
                animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
                transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] }}
              />
            ))}
          </motion.g>
        )}
        {/* mouth */}
        {!thinking && (
          <path
            d={happy ? "M108 98 q12 10 24 0" : open ? "M112 96 a8 6 0 1 0 16 0 a8 6 0 1 0 -16 0" : "M112 97 h16"}
            fill={open ? "#7fd3ff" : "none"}
            stroke="#7fd3ff"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}
      </motion.g>
    </motion.svg>
  );
}

/* ---------------- draggable document ---------------- */

function DocCard({
  label,
  taken,
  desk,
  robotRef,
  onTake,
  onOver,
}: {
  label: string;
  taken: boolean;
  desk: boolean;
  robotRef: React.RefObject<HTMLDivElement>;
  onTake: () => void;
  onOver: (v: boolean) => void;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const [fly, setFly] = useState<{ x: number; y: number } | null>(null);

  const hit = (cx: number, cy: number) => {
    const r = robotRef.current?.getBoundingClientRect();
    if (!r) return false;
    const m = 24;
    return cx > r.left - m && cx < r.right + m && cy > r.top - m && cy < r.bottom + m;
  };

  useEffect(() => {
    if (!taken) {
      setFly(null);
      return;
    }
    const w = wrap.current?.getBoundingClientRect();
    const r = robotRef.current?.getBoundingClientRect();
    if (!w || !r) return;
    setFly({
      x: r.left + r.width / 2 - (w.left + w.width / 2),
      y: r.top + r.height * 0.5 - (w.top + w.height / 2),
    });
  }, [taken, robotRef, desk]);

  return (
    <div ref={wrap} className="relative">
      <motion.div
        drag={!taken}
        dragSnapToOrigin
        dragElastic={0.25}
        dragMomentum={false}
        whileHover={taken ? undefined : { y: -2, scale: 1.03 }}
        whileDrag={{ scale: 1.08, zIndex: 40, boxShadow: "0 18px 30px -12px rgba(2,35,80,.35)" }}
        onDrag={(_, info) => onOver(hit(info.point.x - window.scrollX, info.point.y - window.scrollY))}
        onDragEnd={(_, info) => {
          const inside = hit(info.point.x - window.scrollX, info.point.y - window.scrollY);
          onOver(false);
          if (inside) onTake();
        }}
        onTap={() => !taken && onTake()}
        animate={
          taken && fly
            ? { x: fly.x, y: fly.y, scale: 0.2, opacity: 0, rotate: 18 }
            : { x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }
        }
        transition={{ duration: 1.7, ease: [0.45, 0, 0.25, 1] }}
        style={{ touchAction: "none", cursor: taken ? "default" : "grab", pointerEvents: taken ? "none" : "auto" }}
        className="relative z-10 flex items-center gap-2.5 rounded-xl border border-brand-line bg-white px-3 py-2.5 shadow-soft"
      >
        <GripVertical className="h-4 w-4 shrink-0 text-brand-slate/50" />
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-accent-soft text-brand-accent-dark">
          <FileText className="h-4 w-4" />
        </span>
        <span className="truncate text-xs font-semibold text-brand-ink">{label}</span>
      </motion.div>
      {/* empty slot left behind */}
      <span
        aria-hidden
        className="absolute inset-0 rounded-xl border-2 border-dashed border-brand-line/80"
      />
    </div>
  );
}

/* ---------------- report ---------------- */

function Row({
  id,
  children,
  detail,
  open,
  setOpen,
  canOpen,
}: {
  id: string;
  children: React.ReactNode;
  detail: string;
  open: string | null;
  setOpen: React.Dispatch<React.SetStateAction<string | null>>;
  canOpen: boolean;
}) {
  return (
    <div>
      <button
        type="button"
        disabled={!canOpen}
        onClick={() => setOpen((o) => (o === id ? null : id))}
        aria-expanded={open === id}
        className={cn(
          "group flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition",
          open === id ? "border-[#FA7F63] bg-[#FA7F63]/5" : "border-brand-line",
          canOpen && "hover:border-[#FA7F63]/70 hover:bg-brand-paper",
        )}
      >
        {children}
        {canOpen && (
          <ChevronDown className={cn("h-3.5 w-3.5 shrink-0 text-brand-slate transition", open === id && "rotate-180")} />
        )}
      </button>
      <AnimatePresence initial={false}>
        {open === id && (
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden px-3 pt-2 text-xs leading-relaxed text-brand-slate"
          >
            {detail}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}


function Paper({ variant, lvl, done }: { variant: Variant; lvl: number; done: boolean }) {
  const cfg = CONFIG[variant];
  const [open, setOpen] = useState<string | null>(null);
  const canOpen = lvl >= 4 || done;
  useEffect(() => {
    if (lvl === 0) setOpen(null);
  }, [lvl]);

  return (
    <motion.div
      initial={false}
      animate={lvl >= 1 ? { opacity: 1, x: 0, rotate: 0, scale: 1 } : { opacity: 0.35, x: -30, rotate: -3, scale: 0.94 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-2xl border border-brand-line bg-white p-5 shadow-lift"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent-soft px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-accent-dark">
          <Sparkles className="h-3 w-3" /> AI generated
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-brand-slate">Illustrative</span>
      </div>

      <Fade show={lvl >= 1}>
        <p className="font-heading text-base font-semibold text-brand-ink">{cfg.title}</p>
        <div className="mt-2 space-y-1.5">
          <Skel w="60%" />
          <Skel w="40%" />
        </div>
      </Fade>

      {variant === "assessment" ? (
        <>
          <Fade show={lvl >= 2}>
            <div className="mt-4 flex items-center gap-4 rounded-xl bg-brand-paper p-3.5">
              <div className="relative h-16 w-16 shrink-0">
                <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
                  <circle cx="40" cy="40" r="32" fill="none" stroke="#e4eaf3" strokeWidth="9" />
                  <motion.circle
                    cx="40"
                    cy="40"
                    r="32"
                    fill="none"
                    stroke="#FA7F63"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={201}
                    initial={false}
                    animate={{ strokeDashoffset: lvl >= 2 ? 201 * 0.28 : 201 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center font-heading text-base font-semibold text-brand-ink">
                  72
                </span>
              </div>
              <div className="flex-1 space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-brand-slate">Eligibility score</p>
                <Skel w="90%" />
                <Skel w="65%" />
              </div>
            </div>
          </Fade>
          <Fade show={lvl >= 3}>
            <div className="mt-3.5 space-y-2">
              {cfg.items.map((it) => (
                <Row key={it.k} id={it.k} detail={it.d} open={open} setOpen={setOpen} canOpen={canOpen}>
                  <span className="w-28 shrink-0 text-[11px] font-medium text-brand-ink">{it.k}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-brand-line/70">
                    <motion.span
                      className="block h-full rounded-full bg-gradient-to-r from-[#2f8fd0] to-[#022350]"
                      initial={false}
                      animate={{ width: lvl >= 3 && "v" in it ? `${it.v * 100}%` : "0%" }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </span>
                </Row>
              ))}
            </div>
          </Fade>
        </>
      ) : (
        <>
          <Fade show={lvl >= 2}>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                ["High", "2", "bg-rose-50 text-rose-600"],
                ["Medium", "3", "bg-amber-50 text-amber-600"],
                ["Low", "1", "bg-sky-50 text-sky-600"],
              ].map(([l, n, c]) => (
                <div key={l} className={cn("rounded-xl p-2.5 text-center", c)}>
                  <p className="font-heading text-xl font-semibold">{n}</p>
                  <p className="font-mono text-[9.5px] uppercase tracking-wider">{l}</p>
                </div>
              ))}
            </div>
          </Fade>
          <Fade show={lvl >= 3}>
            <div className="mt-3.5 space-y-2">
              {cfg.items.map((it) => (
                <Row key={it.k} id={it.k} detail={it.d} open={open} setOpen={setOpen} canOpen={canOpen}>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold uppercase",
                      "s" in it && it.s === "High" && "bg-rose-50 text-rose-600",
                      "s" in it && it.s === "Medium" && "bg-amber-50 text-amber-600",
                      "s" in it && it.s === "Low" && "bg-sky-50 text-sky-600",
                    )}
                  >
                    {"s" in it ? it.s : ""}
                  </span>
                  <span className="flex-1 text-xs font-medium text-brand-ink">{it.k}</span>
                </Row>
              ))}
            </div>
          </Fade>
        </>
      )}

      <Fade show={lvl >= 4}>
        <div className="mt-4 space-y-1.5 border-t border-brand-line pt-3.5">
          <Skel />
          <Skel w="90%" />
          <Skel w="60%" />
          {canOpen && (
            <p className="flex items-center gap-1.5 pt-1.5 text-[11px] font-semibold text-brand-accent-dark">
              <MousePointerClick className="h-3.5 w-3.5" /> Tap a finding to open it
            </p>
          )}
        </div>
      </Fade>

      {lvl >= 1 && lvl < 4 && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 h-14 bg-gradient-to-b from-transparent via-[#FA7F63]/25 to-transparent"
          animate={{ top: ["-15%", "105%"] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
        />
      )}
    </motion.div>
  );
}

/* ---------------- contact popup ---------------- */

function RequestDialog({
  open,
  onOpenChange,
  reportName,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  reportName: string;
}) {
  const [f, setF] = useState({ name: "", email: "", phone: "", company: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  // reset shortly after the popup closes
  useEffect(() => {
    if (open) return;
    const t = setTimeout(() => {
      setSent(false);
      setError(null);
      setF({ name: "", email: "", phone: "", company: "", message: "" });
    }, 250);
    return () => clearTimeout(t);
  }, [open]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 1200));
      setSent(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] max-w-md overflow-y-auto rounded-3xl border-brand-line bg-white p-6 sm:p-8">
        {sent ? (
          <div className="flex flex-col items-center py-4 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50"
            >
              <CheckCircle2 className="h-8 w-8 text-emerald-500" />
            </motion.div>
            <DialogTitle className="mt-5 text-xl text-brand-ink">Request received</DialogTitle>
            <DialogDescription className="mt-2 text-sm text-brand-slate">
              Thanks, {f.name.split(" ")[0] || "there"}. Our team will share the full {reportName} with you shortly.
            </DialogDescription>
            <DialogClose className="btn-primary mt-7">Done</DialogClose>
          </div>
        ) : (
          <>
            <DialogTitle className="pr-6 text-xl text-brand-ink">See the actual report</DialogTitle>
            <DialogDescription className="text-sm text-brand-slate">
              Share your details and we will send you the full {reportName}.
            </DialogDescription>
            {error && <FormError message={error} />}
            <form onSubmit={submit} className="space-y-3.5">
              <Field id="rd-name" label="Name" required autoComplete="name" value={f.name} onChange={set("name")} placeholder="Your name" />
              <Field id="rd-email" label="Work email" type="email" required autoComplete="email" value={f.email} onChange={set("email")} placeholder="you@company.com" />
              <div className="grid gap-3.5 sm:grid-cols-2">
                <Field id="rd-phone" label="Phone" type="tel" required autoComplete="tel" value={f.phone} onChange={set("phone")} placeholder="+91" />
                <Field id="rd-company" label="Company" autoComplete="organization" value={f.company} onChange={set("company")} placeholder="Company name" />
              </div>
              <div>
                <label htmlFor="rd-msg" className="field-label">Message (optional)</label>
                <textarea id="rd-msg" value={f.message} onChange={set("message")} placeholder="Anything we should know?" className="field min-h-[80px] resize-y" />
              </div>
              <div className="flex gap-3 pt-1">
                <DialogClose type="button" className="btn-secondary flex-1">
                  Cancel
                </DialogClose>
                <button type="submit" disabled={loading} className="btn-primary flex-[1.4]">
                  {loading ? (
                    <>
                      <Spinner /> Sending…
                    </>
                  ) : (
                    "Request report"
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

/* ---------------- main ---------------- */

const QUIPS: Record<Mood, string[]> = {
  idle: ["Hi! Drag a document into my slot.", "Feed me your documents.", "Tap a document, or drag it to me."],
  collect: ["Yum, keep them coming!", "Got it. More?", "Reading as I go."],
  think: ["Thinking… one moment.", "Crunching the numbers.", "Almost there."],
  write: ["Writing it up now.", "Drafting your report.", "Nearly done."],
  done: ["All done! Tap a finding.", "Report ready.", "Want to see the full one? Scroll down."],
};

export function ReportDemo({ variant }: { variant: Variant }) {
  const cfg = CONFIG[variant];
  const reduce = useReducedMotion();
  const scene = useRef<HTMLDivElement>(null);
  const robotRef = useRef<HTMLDivElement>(null);
  const inView = useInView(scene, { once: true, amount: 0.45 });
  const [taken, setTaken] = useState<boolean[]>(() => Array(N).fill(false));
  const [after, setAfter] = useState(0);
  const [open, setOpen] = useState(false);
  const [over, setOver] = useState(false);
  const [desk, setDesk] = useState(true);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [poke, setPoke] = useState(0);
  const [quip, setQuip] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const [paused, setPaused] = useState(false);
  const quipTimer = useRef<ReturnType<typeof setTimeout>>();
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const count = taken.filter(Boolean).length;
  const all = count === N;
  const mood: Mood = after >= DONE_AT ? "done" : all ? (after >= 3 ? "write" : "think") : count > 0 ? "collect" : "idle";
  const lvl = after >= 3 ? Math.min(4, after - 2) : 0;
  const thinkLabel = cfg.think[Math.min(cfg.think.length - 1, after)];

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setDesk(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // after the last document is in: think, write, finish
  useEffect(() => {
    if (!all) return;
    if (reduce) {
      setAfter(DONE_AT);
      return;
    }
    setAfter(0);
    const id = setInterval(() => {
      setAfter((a) => {
        if (a >= DONE_AT) {
          clearInterval(id);
          return a;
        }
        return a + 1;
      });
    }, TICK);
    return () => clearInterval(id);
  }, [all, reduce]);

  const say = useCallback((m: Mood) => {
    const list = QUIPS[m];
    setQuip(list[Math.floor(Math.random() * list.length)]);
    if (quipTimer.current) clearTimeout(quipTimer.current);
    quipTimer.current = setTimeout(() => setQuip(null), 2200);
  }, []);

  const take = useCallback((i: number) => {
    setTouched(true);
    setTaken((t) => (t[i] ? t : t.map((v, k) => (k === i ? true : v))));
  }, []);

  const takenRef = useRef(taken);
  takenRef.current = taken;

  // feed whatever is left, one document at a time, slowly
  const feedAll = useCallback(() => {
    setTouched(true);
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const left = takenRef.current.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
    left.forEach((i, n) => {
      timers.current.push(setTimeout(() => setTaken((t) => t.map((v, k) => (k === i ? true : v))), n * 2600));
    });
  }, []);

  // nobody feeding it? after a few quiet seconds the robot takes the next document itself,
  // then keeps going one by one. Any document you give resets the wait.
  useEffect(() => {
    if (!inView || all) return;
    const id = setTimeout(
      () => {
        const next = takenRef.current.findIndex((v) => !v);
        if (next >= 0) setTaken((t) => t.map((v, k) => (k === next ? true : v)));
      },
      count === 0 ? 5000 : 4000,
    );
    return () => clearTimeout(id);
  }, [inView, all, count]);

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      if (quipTimer.current) clearTimeout(quipTimer.current);
    },
    [],
  );

  // loop: 8 seconds after the report is ready, play it again by itself
  const replay = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setTaken(Array(N).fill(false));
    setAfter(0);
  }, []);

  useEffect(() => {
    if (mood !== "done" || open || paused || reduce) return;
    const id = setTimeout(replay, 8000);
    return () => clearTimeout(id);
  }, [mood, open, paused, reduce, replay]);

  const onMove = (e: React.PointerEvent) => {
    const r = robotRef.current?.getBoundingClientRect();
    if (!r) return;
    const dx = (e.clientX - (r.left + r.width / 2)) / 160;
    const dy = (e.clientY - (r.top + r.height * 0.3)) / 160;
    setLook({ x: Math.max(-1, Math.min(1, dx)) * 7, y: Math.max(-1, Math.min(1, dy)) * 4 });
  };

  const status =
    mood === "idle"
      ? "Waiting for documents"
      : mood === "collect"
        ? `Collecting documents ${count} / ${N}`
        : mood === "think"
          ? thinkLabel
          : mood === "write"
            ? "Writing your report"
            : "Report ready";

  return (
    <div ref={scene} className="mx-auto max-w-5xl">
      <div
        onPointerMove={onMove}
        onPointerLeave={() => setLook({ x: 0, y: 0 })}
        className="relative overflow-hidden rounded-3xl border border-brand-line bg-gradient-to-br from-white via-[#f3f8ff] to-[#fff4ef] p-5 shadow-lift sm:p-8"
      >
        <div className="dot-grid absolute inset-0 opacity-50" aria-hidden />
        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[200px_minmax(0,1fr)_300px] lg:gap-6">
          {/* documents */}
          <div>
            <p className="mb-3 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-brand-slate">
              <MousePointerClick className="h-3 w-3" /> Drag or tap to feed
            </p>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              {cfg.files.map((f, i) => (
                <DocCard
                  key={f}
                  label={f}
                  taken={taken[i]}
                  desk={desk}
                  robotRef={robotRef}
                  onTake={() => take(i)}
                  onOver={setOver}
                />
              ))}
            </div>
            <div className="mt-4 rounded-xl bg-white/80 px-3 py-2.5 shadow-soft">
              <div className="flex items-center justify-between text-[11px] font-semibold text-brand-ink">
                <span>Documents read</span>
                <span className="font-mono">
                  {count} / {N}
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-line/70">
                <motion.span
                  className="block h-full rounded-full bg-gradient-to-r from-[#FA7F63] to-[#022350]"
                  initial={false}
                  animate={{ width: `${(count / N) * 100}%` }}
                  transition={{ duration: 0.6 }}
                />
              </div>
            </div>
          </div>

          {/* robot */}
          <div className="relative mx-auto flex w-full max-w-[320px] flex-col items-center">
            <div className="relative">
              <motion.div
                ref={robotRef}
                role="button"
                tabIndex={0}
                aria-label="Tap the robot"
                onClick={() => {
                  setPoke((p) => p + 1);
                  say(mood);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setPoke((p) => p + 1);
                    say(mood);
                  }
                }}
                animate={over ? { scale: 1.06 } : { scale: 1 }}
                className="relative h-[290px] w-[232px] cursor-pointer outline-none"
              >
                {over && (
                  <motion.span
                    aria-hidden
                    className="absolute -inset-3 rounded-[40px] border-2 border-dashed border-[#FA7F63]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  />
                )}
                <Robot mood={mood} look={look} open={over} poke={poke} />
              </motion.div>

              <AnimatePresence>
                {(quip || mood === "think") && (
                  <motion.div
                    key={mood === "think" ? "think" : quip}
                    initial={{ opacity: 0, scale: 0.8, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="absolute -top-2 right-[-40px] z-20 w-44 rounded-2xl rounded-bl-md border border-brand-line bg-white px-3 py-2.5 shadow-lift sm:right-[-70px]"
                  >
                    {mood === "think" && !quip ? (
                      <div className="flex items-center gap-2">
                        <Cog className="h-4 w-4 shrink-0 animate-spin text-[#FA7F63]" />
                        <span className="text-xs font-semibold text-brand-ink">{thinkLabel}</span>
                      </div>
                    ) : (
                      <p className="text-xs font-semibold text-brand-ink">{quip}</p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div
              className={cn(
                "mt-1 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold shadow-soft transition-colors",
                mood === "done" ? "bg-emerald-50 text-emerald-700" : "bg-white text-brand-ink",
              )}
            >
              {mood === "done" ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : (
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FA7F63]" />
              )}
              {status}
            </div>
          </div>

          {/* report */}
          <div onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
            <Paper variant={variant} lvl={lvl} done={mood === "done"} />
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-brand-line bg-brand-paper px-5 py-4 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-accent-dark shadow-soft">
            <FileText className="h-5 w-5" />
          </span>
          <p className="text-sm text-brand-slate">
            This is an illustration.{" "}
            <span className="font-semibold text-brand-ink">Want to read a full sample?</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          {mood === "done" ? (
            <button type="button" onClick={replay} className="btn-secondary !px-3 !py-2 text-xs">
              <RotateCcw className="h-3.5 w-3.5" /> Replay
            </button>
          ) : (
            <button
              type="button"
              onClick={feedAll}
              disabled={all}
              className="btn-secondary !px-3 !py-2 text-xs disabled:opacity-40"
            >
              <Play className="h-3.5 w-3.5" /> Run automatically
            </button>
          )}
          <button type="button" onClick={() => setOpen(true)} className="btn-primary">
            See the actual report <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <RequestDialog open={open} onOpenChange={setOpen} reportName={cfg.title} />
    </div>
  );
}
