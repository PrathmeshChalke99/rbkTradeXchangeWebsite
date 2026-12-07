"use client";

/**
 * Small animated illustrations for the cards: coins, shields, cash flow, charts, routes...
 * Each one starts when it scrolls into view and loops quietly.
 */
import { motion } from "framer-motion";
import {
  Building2,
  Check,
  FileText,
  Landmark,
  Receipt,
  ShieldCheck,
  User,
  X,
} from "lucide-react";

const loop = { repeat: Infinity, ease: "easeInOut" as const };
const view = { once: false, amount: 0.4 } as const;

function Panel({ children, tone = "blue" }: { children: React.ReactNode; tone?: "blue" | "amber" | "mint" }) {
  const bg =
    tone === "amber"
      ? "from-[#fff6e6] to-[#ffeccc]"
      : tone === "mint"
        ? "from-[#ecfbf5] to-[#dcf5ea]"
        : "from-[#f1f5fd] to-[#e4ecfa]";
  return (
    <div className={`relative flex h-32 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${bg}`}>
      {children}
    </div>
  );
}

/* ---------- "why" card art ---------- */

function Coins() {
  const stacks = [2, 3, 4, 5];
  return (
    <Panel tone="amber">
      <div className="flex items-end gap-2.5">
        <motion.div
          className="mr-3 flex h-14 w-11 flex-col gap-1 rounded-md border border-[#dbe4f4] bg-white p-1.5 shadow-sm"
          initial={{ x: -10, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={view}
        >
          <span className="h-1 w-6 rounded bg-[#162447]/70" />
          <span className="h-1 w-7 rounded bg-[#162447]/25" />
          <span className="h-1 w-5 rounded bg-[#162447]/25" />
          <span className="mt-auto text-[8px] font-bold text-[#26448C]">INVOICE</span>
        </motion.div>
        {stacks.map((n, s) => (
          <div key={s} className="flex flex-col-reverse gap-[2px]">
            {Array.from({ length: n }).map((_, c) => (
              <motion.span
                key={c}
                className="block h-[7px] w-8 rounded-full border border-[#d98d00] bg-gradient-to-b from-[#ffd166] to-[#ffb02e]"
                initial={{ y: -40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={view}
                transition={{ delay: 0.15 + s * 0.18 + c * 0.08, type: "spring", stiffness: 300, damping: 18 }}
              />
            ))}
          </div>
        ))}
        <motion.span
          className="mb-10 ml-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#26448C] text-xs font-bold text-white shadow"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.4, ...loop }}
        >
          ₹
        </motion.span>
      </div>
    </Panel>
  );
}

function Shield() {
  const chips = [
    { t: "Buyer", cls: "left-[10%] top-[16%]" },
    { t: "Bank", cls: "right-[10%] top-[22%]" },
    { t: "Seller", cls: "left-[16%] bottom-[14%]" },
  ];
  return (
    <Panel>
      <motion.span
        className="absolute h-20 w-20 rounded-full bg-[#26448C]/10"
        animate={{ scale: [1, 1.35, 1], opacity: [0.8, 0, 0.8] }}
        transition={{ duration: 2.6, ...loop }}
      />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#162447] text-white shadow-lg">
        <ShieldCheck className="h-7 w-7" />
      </span>
      {chips.map((c, i) => (
        <motion.span
          key={c.t}
          className={`absolute ${c.cls} flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#162447] shadow-sm`}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={view}
          transition={{ delay: 0.3 + i * 0.25, type: "spring", stiffness: 260, damping: 16 }}
        >
          {c.t} <Check className="h-3 w-3 text-emerald-500" />
        </motion.span>
      ))}
    </Panel>
  );
}

function Flow() {
  return (
    <Panel>
      <div className="flex w-full items-center justify-center gap-0 px-6">
        <span className="flex h-11 items-center gap-1 rounded-lg bg-[#162447] px-3 text-[11px] font-bold text-white shadow">
          <Receipt className="h-3.5 w-3.5" /> Invoice
        </span>
        <div className="relative mx-2 h-px flex-1 border-t-2 border-dashed border-[#9db3e0]">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute -top-[5px] h-2 w-2 rounded-full bg-[#26448C]"
              animate={{ left: ["0%", "100%"], opacity: [0, 1, 0] }}
              transition={{ duration: 2.2, delay: i * 0.7, repeat: Infinity, ease: "linear" }}
            />
          ))}
        </div>
        <motion.span
          className="flex h-11 items-center rounded-lg bg-[#ffb02e] px-3 text-[11px] font-bold text-[#162447] shadow"
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 2.2, ...loop }}
        >
          ₹ Cash
        </motion.span>
      </div>
    </Panel>
  );
}

function Bars() {
  const h = [30, 44, 58, 74, 92];
  return (
    <Panel>
      <div className="relative flex h-24 items-end gap-2.5">
        {h.map((v, i) => (
          <motion.span
            key={i}
            className={`block w-6 origin-bottom rounded-t-md ${i === h.length - 1 ? "bg-[#ffb02e]" : "bg-gradient-to-t from-[#26448C] to-[#7fb8f0]"}`}
            style={{ height: v }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={view}
            transition={{ delay: 0.1 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 160 96" preserveAspectRatio="none">
          <motion.path
            d="M4 70 L40 58 L74 44 L108 30 L150 6"
            fill="none"
            stroke="#ff8a1f"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={view}
            transition={{ delay: 0.7, duration: 0.9 }}
          />
        </svg>
      </div>
    </Panel>
  );
}

function Network() {
  const nodes = [
    { x: 18, y: 28, I: Landmark },
    { x: 82, y: 26, I: Building2 },
    { x: 22, y: 78, I: User },
    { x: 80, y: 76, I: Landmark },
  ];
  return (
    <Panel>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {nodes.map((n, i) => (
          <motion.line
            key={i}
            x1="50"
            y1="52"
            x2={n.x}
            y2={n.y}
            stroke="#9db3e0"
            strokeWidth="0.8"
            strokeDasharray="2 2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={view}
            transition={{ delay: 0.2 + i * 0.15 }}
          />
        ))}
      </svg>
      <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-[#162447] text-white shadow-lg">
        <FileText className="h-6 w-6" />
      </span>
      {nodes.map((n, i) => (
        <motion.span
          key={i}
          className="absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#26448C] shadow"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, delay: i * 0.5, ...loop }}
        >
          <n.I className="h-3.5 w-3.5" />
        </motion.span>
      ))}
    </Panel>
  );
}

function Route() {
  const d = "M 14 92 C 60 30, 110 110, 160 60 S 240 20, 286 46";
  return (
    <Panel>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 300 128" aria-hidden>
        <defs>
          <path id="wb-art-route" d={d} />
        </defs>
        <motion.path
          d={d}
          fill="none"
          stroke="#26448C"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={view}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
        {[
          [14, 92],
          [160, 60],
          [286, 46],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="6" fill={i === 2 ? "#ffb02e" : "#162447"} />
            <circle cx={x} cy={y} r="2.5" fill="#fff" />
          </g>
        ))}
        {/* container ship sailing the route */}
        <g>
          <g transform="translate(-15 -16)">
            <path d="M0 15 h30 l-5 8 h-20 z" fill="#162447" />
            <rect x="4" y="8" width="7" height="7" fill="#5b8def" />
            <rect x="12" y="5" width="7" height="10" fill="#ffb02e" />
            <rect x="20" y="9" width="6" height="6" fill="#26448C" />
          </g>
          <animateMotion dur="6s" repeatCount="indefinite" rotate="auto">
            <mpath href="#wb-art-route" />
          </animateMotion>
        </g>
      </svg>
    </Panel>
  );
}

export function WhyArt({ kind }: { kind: string }) {
  switch (kind) {
    case "coins":
      return <Coins />;
    case "shield":
      return <Shield />;
    case "flow":
      return <Flow />;
    case "bars":
      return <Bars />;
    case "network":
      return <Network />;
    default:
      return <Route />;
  }
}

/* ---------- module (timeline) art: compact, one row ---------- */

function Chip({ children, tone = "navy", delay = 0 }: { children: React.ReactNode; tone?: "navy" | "soft" | "amber" | "bad" | "good"; delay?: number }) {
  const cls = {
    navy: "bg-[#162447] text-white",
    soft: "bg-[#edf2fc] text-[#243a6b]",
    amber: "bg-[#ffeccc] text-[#9a3412]",
    bad: "bg-[#ffe9ec] text-[#c0263f] line-through decoration-[#c0263f]/60",
    good: "bg-[#e3f0ff] text-[#26448C]",
  }[tone];
  return (
    <motion.span
      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold ${cls}`}
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
    >
      {children}
    </motion.span>
  );
}

function Arrow({ delay = 0 }: { delay?: number }) {
  return (
    <span className="relative mx-1 inline-block h-px w-8 bg-[#b9c9ea] align-middle">
      <motion.span
        className="absolute -top-[3px] h-1.5 w-1.5 rounded-full bg-[#ff8a1f]"
        animate={{ left: ["0%", "100%"] }}
        transition={{ duration: 1.6, delay, repeat: Infinity, ease: "linear" }}
      />
    </span>
  );
}

function StepsBar({ steps, endLabel }: { steps: string[]; endLabel: string }) {
  return (
    <div className="mt-1 w-full max-w-md">
      <div className="relative flex items-center justify-between">
        <span className="absolute inset-x-2 top-1/2 h-0.5 -translate-y-1/2 bg-[#dbe4f4]" />
        <motion.span
          className="absolute left-2 top-1/2 h-0.5 -translate-y-1/2 bg-gradient-to-r from-[#26448C] to-[#ffb02e]"
          initial={{ width: 0 }}
          whileInView={{ width: "calc(100% - 16px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        />
        {steps.map((s, i) => (
          <motion.span
            key={s}
            className={`relative flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold text-white ${i === steps.length - 1 ? "bg-[#ffb02e] text-[#162447]" : "bg-[#162447]"}`}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.3, type: "spring", stiffness: 300, damping: 15 }}
            title={s}
          >
            {i + 1}
          </motion.span>
        ))}
      </div>
      <div className="mt-1.5 flex justify-between text-[10px] font-medium text-[#6c7aa0]">
        <span>{steps[0]}</span>
        <span>{endLabel}</span>
      </div>
    </div>
  );
}

export function ModuleArt({ kind }: { kind: string }) {
  switch (kind) {
    case "landscape":
      return (
        <div className="flex flex-wrap items-center">
          <Chip tone="navy">Exporter</Chip>
          <Arrow />
          <Chip tone="amber" delay={0.15}>Lender</Chip>
          <Arrow delay={0.5} />
          <Chip tone="soft" delay={0.3}>Importer</Chip>
        </div>
      );
    case "pre":
      return (
        <div className="flex flex-wrap gap-1.5">
          <Chip tone="navy">Packing Credit</Chip>
          <Chip tone="soft" delay={0.15}>Pre-Shipment Loan</Chip>
          <Chip tone="amber" delay={0.3}>Before the goods ship</Chip>
        </div>
      );
    case "post":
      return (
        <div className="flex flex-wrap items-center gap-1.5">
          <Chip tone="bad">
            <X className="h-3 w-3" /> Wait 60-90 days
          </Chip>
          <Chip tone="good" delay={0.25}>
            <Check className="h-3 w-3" /> Cash against documents
          </Chip>
        </div>
      );
    case "lc":
      return (
        <div className="flex flex-wrap gap-1.5">
          {["Invoice", "Bill of lading", "Insurance", "LC terms"].map((t, i) => (
            <Chip key={t} tone="good" delay={i * 0.18}>
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#26448C] text-white">
                <Check className="h-2.5 w-2.5" />
              </span>
              {t}
            </Chip>
          ))}
        </div>
      );
    case "roadmap":
      return <StepsBar steps={["Order", "Finance", "Shipment", "Documents", "Payment"]} endLabel="Paid ✓" />;
    default:
      return (
        <div className="flex flex-col gap-1.5">
          <motion.span
            className="w-fit rounded-xl rounded-bl-sm bg-[#edf2fc] px-3 py-1.5 text-[11.5px] font-medium text-[#243a6b]"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            Which finance fits my export?
          </motion.span>
          <motion.span
            className="ml-8 w-fit rounded-xl rounded-br-sm bg-[#162447] px-3 py-1.5 text-[11.5px] font-medium text-white"
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            Let&apos;s work it out live ✓
          </motion.span>
        </div>
      );
  }
}

/* ---------- the three finance categories: International, Domestic, Corporate ---------- */

export function CategoryArt({ kind }: { kind: "international" | "domestic" | "corporate" }) {
  const loop = { repeat: Infinity, ease: "linear" as const };
  if (kind === "international")
    return (
      <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden>
        <circle cx="160" cy="75" r="52" fill="#edf2fc" stroke="#c9d8f5" strokeWidth="2" />
        {[-34, -12, 12, 34].map((dy) => (
          <ellipse key={dy} cx="160" cy={75 + dy} rx={Math.sqrt(52 * 52 - dy * dy)} ry="7" fill="none" stroke="#c9d8f5" />
        ))}
        <ellipse cx="160" cy="75" rx="20" ry="52" fill="none" stroke="#26448C" strokeOpacity="0.5" strokeWidth="1.6">
          <animate attributeName="rx" values="4;52;4" dur="6s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="160" cy="75" rx="96" ry="26" fill="none" stroke="#ffb02e" strokeWidth="1.5" strokeDasharray="4 6" />
        <path id="wb-orbit" d="M 64 75 a 96 26 0 1 0 192 0 a 96 26 0 1 0 -192 0" fill="none" />
        <g>
          <rect x="-10" y="-9" width="20" height="9" rx="2" fill="#26448C" />
          <path d="M-12 0 H12 L9 7 H-9 Z" fill="#162447" />
          <animateMotion dur="9s" repeatCount="indefinite">
            <mpath href="#wb-orbit" />
          </animateMotion>
        </g>
        {[[96, 40], [232, 112], [250, 44]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3.5" fill="#ff8a1f">
            <animate attributeName="opacity" values="1;0.2;1" dur="2.4s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
    );
  if (kind === "domestic")
    return (
      <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden>
        <path d="M0 108 H320" stroke="#dbe4f4" strokeWidth="20" />
        <path d="M0 108 H320" stroke="#fff" strokeWidth="2" strokeDasharray="14 12" />
        {[[40, 42], [150, 30], [262, 46]].map(([x, y], i) => (
          <g key={i}>
            <rect x={x - 22} y={y} width="44" height="40" rx="5" fill="#fff" stroke="#c9d8f5" />
            <rect x={x - 14} y={y + 8} width="28" height="5" rx="2" fill="#26448C" opacity="0.55" />
            <rect x={x - 14} y={y + 18} width="18" height="5" rx="2" fill="#ffb02e" />
          </g>
        ))}
        <motion.g
          initial={{ x: -80 }}
          animate={{ x: 340 }}
          transition={{ duration: 7, ...loop }}
        >
          <rect x="0" y="80" width="44" height="22" rx="3" fill="#26448C" />
          <rect x="44" y="88" width="16" height="14" rx="2" fill="#162447" />
          <circle cx="12" cy="104" r="5" fill="#162447" />
          <circle cx="50" cy="104" r="5" fill="#162447" />
          <rect x="6" y="85" width="30" height="5" rx="2" fill="#ffb02e" />
        </motion.g>
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={40 + i * 111}
            cy="30"
            r="5"
            fill="#ff8a1f"
            animate={{ y: [0, -7, 0], opacity: [1, 0.4, 1] }}
            transition={{ duration: 2.2, delay: i * 0.5, repeat: Infinity }}
          />
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden>
      <path d="M30 128 H290" stroke="#dbe4f4" strokeWidth="2" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <motion.rect
          key={i}
          x={52 + i * 38}
          width="24"
          rx="4"
          fill={i % 2 ? "#ffb02e" : "#26448C"}
          initial={{ y: 128, height: 0 }}
          animate={{ y: [128, 128 - (36 + i * 13), 128 - (30 + i * 13), 128 - (36 + i * 13)], height: [0, 36 + i * 13, 30 + i * 13, 36 + i * 13] }}
          transition={{ duration: 3.6, delay: i * 0.15, repeat: Infinity, repeatDelay: 1 }}
        />
      ))}
      <motion.path
        d="M52 98 C 110 90, 150 70, 200 52 S 262 26, 282 20"
        fill="none"
        stroke="#ff8a1f"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1, 1] }}
        transition={{ duration: 3.6, repeat: Infinity, repeatDelay: 1 }}
      />
      <motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}>
        <circle cx="282" cy="20" r="9" fill="#ffb02e" stroke="#fff" strokeWidth="2" />
        <text x="282" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#162447">₹</text>
      </motion.g>
    </svg>
  );
}
