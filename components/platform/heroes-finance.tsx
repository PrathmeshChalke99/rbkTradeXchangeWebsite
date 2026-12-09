"use client";

import { type CSSProperties } from "react";
import { HeroCopy, heroPad } from "./hero-copy";
import { Crumbs } from "@/components/documents/doc-heroes";
import { cn } from "@/lib/utils";
import { landDots } from "./world-map";
import { motion, useReducedMotion }


















































































































































































from "framer-motion";

const wd = (w: number, d: number) =>
  ({ "--w": `${w}%`, animationDelay: `${d}s` }) as CSSProperties;

export function CategoryHero({
  slug,
  name,
  stage,
  description,
  productCount,
  subCount,
}: {
  slug: string;
  name: string;
  stage: string;
  description: string;
  productCount?: number;
  subCount?: number;
}) {
  return (
    <section className="hero-unified relative overflow-hidden">
      <div className="dot-grid absolute inset-0 opacity-60" aria-hidden />
      <div
        className={cn(
          "relative mx-auto grid grid-cols-1 max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8",
          heroPad,
        )}
      >
        <div>
          <Crumbs
            items={[{ label: "Finance", href: "/finance" }, { label: name }]}
          />
          <HeroCopy
            eyebrow={stage}
            title={name}
            text={description}
            primary={{ label: "Apply now", href: "https://dashboard.rbktradexchange.com/auth/sign-up" }}
            secondary={{ label: "Talk to our team", href: "/contact" }}
          />
          {(productCount || subCount) && (
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="At a glance">
              {productCount ? (
                <li className="chip">{productCount} products</li>
              ) : null}
              {subCount ? (
                <li className="chip">{subCount} sub-products</li>
              ) : null}
              <li className="chip">{stage}</li>
            </ul>
          )}
        </div>
        <div className="rounded-[2rem] border border-white bg-white/80 p-5 shadow-lift backdrop-blur sm:p-8">
          {slug === "international-trade-finance" && <ShipRoute />}
          {slug === "domestic-supply-chain-finance" && <ChainFlow />}
          {slug === "corporate-finance" && <GrowthBars />}
        </div>
      </div>
    </section>
  );
}

export function ShipRoute() {
  const d = "M 70 196 C 150 40, 370 40, 450 196";
  const stages: [number, string][] = [
    [0.18, "Pre-shipment"],
    [0.5, "LC"],
    [0.82, "Post-shipment"],
  ];
  return (
    <svg
      viewBox="0 0 520 270"
      className="h-auto w-full"
      role="img"
      aria-label="Goods moving from exporter to importer with finance at each stage"
    >
      <defs>
        <linearGradient id="sr-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d5fd6" stopOpacity="0" />
          <stop offset="1" stopColor="#1d5fd6" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="sr-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1d5fd6" />
          <stop offset="1" stopColor="#2f8fd0" />
        </linearGradient>
      </defs>
      <rect x="0" y="170" width="520" height="100" rx="16" fill="url(#sr-sea)" />
      {[205, 225, 245].map((y, i) => (
        <path
          key={y}
          d={`M 20 ${y} q 20 -7 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0`}
          fill="none"
          stroke="#1d5fd6"
          strokeOpacity={0.12 - i * 0.025}
          strokeWidth="1.5"
        />
      ))}
      <path d={d} fill="none" stroke="#022350" strokeOpacity="0.1" strokeWidth="3" strokeLinecap="round" />
      <path d={d} fill="none" stroke="url(#sr-line)" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 9" className="flow-dash" />

      {/* ship travelling the route */}
      <g>
        <animateMotion dur="8s" repeatCount="indefinite" path={d} rotate="auto" />
        <circle r="18" fill="#1d5fd6" fillOpacity="0.14">
          <animate attributeName="r" values="14;22;14" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle r="10" fill="#022350" />
        <path d="M -4 -4 L 5 0 L -4 4 Z" fill="#fff" />
      </g>

      {/* ports */}
      {[
        [70, "Exporter"],
        [450, "Importer"],
      ].map(([x, l]) => (
        <g key={String(l)}>
          <circle cx={Number(x)} cy="196" r="14" fill="none" stroke="#1d5fd6" strokeWidth="1.5">
            <animate attributeName="r" values="12;26" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="stroke-opacity" values="0.6;0" dur="2.4s" repeatCount="indefinite" />
          </circle>
          <circle cx={Number(x)} cy="196" r="12" fill="#fff" stroke="#022350" strokeWidth="2.5" />
          <circle cx={Number(x)} cy="196" r="4.5" fill="#FA7F63" />
          <text x={Number(x)} y="236" textAnchor="middle" className="fill-[#022350] text-[13px] font-bold">
            {l}
          </text>
        </g>
      ))}

      {/* finance stages, lit one after another */}
      {stages.map(([t, l], i) => {
        const pts = [
          [150, 112],
          [260, 64],
          [370, 112],
        ][i];
        return (
          <g key={l} transform={`translate(${pts[0]} ${pts[1]})`}>
            <g>
              <animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="3s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
              <rect x="-50" y="-14" width="100" height="28" rx="14" fill="#fff" stroke="#FA7F63" strokeWidth="1.5" />
              <circle cx="-34" cy="0" r="5" fill="#FA7F63" />
              <text x="6" y="4" textAnchor="middle" className="fill-[#022350] text-[11px] font-bold">
                {l}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

const NODES = ["Supplier", "Manufacturer", "Distributor", "Dealer"];

const R = 28; 
const START_X = 55; 
const STEP = 137; 
const CY = 100; 
const SEG_LEN = STEP - R * 2;
const HOP = 1.5; 
const SEGMENTS = NODES.length - 1;
const CYCLE = HOP * SEGMENTS + 0.6; 

const TEAL = "#0f9a8a";
const CORAL = "#FA7F63";
const INK = "#022350";

function InvoiceIcon() {
  return (
    <g>
      <path
        d="M-8 -9 H4 L8 -5 V9 H-8 Z"
        fill="#fff"
        stroke={CORAL}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M4 -9 V-5 H8" fill="none" stroke={CORAL} strokeWidth="1.4" />
      <path
        d="M-4 0 H4 M-4 4 H2"
        stroke={CORAL}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </g>
  );
}

export function ChainFlow() {
  const reduce = useReducedMotion();
  const lastX = START_X + (NODES.length - 1) * STEP;

  return (
    <svg
      viewBox="0 0 520 220"
      className="h-auto w-full"
      role="img"
      aria-labelledby="chainflow-title"
    >
      <title id="chainflow-title">
        Invoices move from supplier to manufacturer to distributor to dealer,
        while early payment flows back to the supplier
      </title>

      <defs>
        <marker
          id="chainflow-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M1 1 L9 5 L1 9 Z" fill={TEAL} />
        </marker>
      </defs>

      <text
        x="260"
        y="38"
        textAnchor="middle"
        className="fill-[#0f9a8a] text-[12px] font-bold uppercase tracking-widest"
      >
        Invoices keep the chain funded
      </text>

      {NODES.slice(0, -1).map((_, i) => {
        const x1 = START_X + i * STEP + R;
        const a = (i * HOP) / CYCLE;
        const b = ((i + 1) * HOP) / CYCLE;
        const f = (n: number) => n.toFixed(4);

        return (
          <g key={i}>
            <line
              x1={x1}
              y1={CY}
              x2={x1 + SEG_LEN}
              y2={CY}
              stroke={TEAL}
              strokeWidth="2.4"
              strokeDasharray="6 6"
              markerEnd="url(#chainflow-arrow)"
            >
              {!reduce && (
                <animate
                  attributeName="stroke-dashoffset"
                  from="12"
                  to="0"
                  dur="0.9s"
                  repeatCount="indefinite"
                />
              )}
            </line>

            {reduce ? (
              <g transform={`translate(${x1 + SEG_LEN / 2} ${CY})`}>
                <InvoiceIcon />
              </g>
            ) : (
              <g transform={`translate(${x1} ${CY})`}>
                <g opacity="0">
                  <animate
                    attributeName="opacity"
                    calcMode="discrete"
                    values="0;1;0"
                    keyTimes={`0;${f(a)};${f(b)}`}
                    dur={`${CYCLE}s`}
                    repeatCount="indefinite"
                  />
                  <InvoiceIcon />
                  <animateMotion
                    path={`M 0 0 L ${SEG_LEN - 10} 0`}
                    calcMode="linear"
                    keyPoints="0;0;1;1"
                    keyTimes={`0;${f(a)};${f(b)};1`}
                    dur={`${CYCLE}s`}
                    repeatCount="indefinite"
                  />
                </g>
              </g>
            )}
          </g>
        );
      })}

      {NODES.map((n, i) => {
        const x = START_X + i * STEP;
        return (
          <g key={n}>
            <circle
              cx={x}
              cy={CY}
              r={R}
              fill="#fff"
              stroke={TEAL}
              strokeWidth="2.5"
            />
            <text
              x={x}
              y={CY + 5}
              textAnchor="middle"
              className="fill-[#022350] text-[14px] font-bold"
            >
              {i + 1}
            </text>
            <text
              x={x}
              y="154"
              textAnchor="middle"
              className="fill-[#022350] text-[13px] font-semibold"
            >
              {n}
            </text>
          </g>
        );
      })}

      <path
        d={`M ${lastX} 164 V 184 H ${START_X} V 166`}
        fill="none"
        stroke={TEAL}
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeDasharray="2 5"
        strokeLinecap="round"
        markerEnd="url(#chainflow-arrow)"
      />
      <text
        x="260"
        y="206"
        textAnchor="middle"
        className="fill-[#0f9a8a] text-[12px] font-semibold"
      >
        Early payment flows back to the supplier
      </text>
    </svg>
  );
}

export function GrowthBars() {
  const DATA = [
    { label: "Working capital", short: "Working capital", value: 52 },
    { label: "Term loans", short: "Term loans", value: 80 },
    { label: "Asset & project finance", short: "Project finance", value: 112 },
    { label: "Strategic corporate finance", short: "Strategic finance", value: 150 },
  ];
  const reduce = useReducedMotion();
  const dots = landDots();
  const BASE = 200;
  const BW = 62;
  const GAP = 38;
  const X0 = 60;
  const pts = DATA.map((d, i) => [X0 + i * (BW + GAP) + BW / 2, BASE - d.value - 14] as const);
  const line = `M ${pts[0][0] - 40} ${pts[0][1] + 6} L ${pts[0][0]} ${pts[0][1]} L ${pts[1][0]} ${pts[1][1] - 6} L ${pts[2][0]} ${pts[2][1] - 4} L ${pts[3][0] - 8} ${pts[3][1] - 12}`;
  const vp = { once: true, amount: 0.4 } as const;

  return (
    <svg
      viewBox="0 0 520 300"
      className="h-auto w-full"
      role="img"
      aria-label={`Corporate finance growth: ${DATA.map((d) => d.label).join(", ")}`}
    >
      <defs>
        <linearGradient id="gb-bar" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#1d5fd6" />
          <stop offset="1" stopColor="#2f8fd0" />
        </linearGradient>
        <linearGradient id="gb-refl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d5fd6" stopOpacity="0.22" />
          <stop offset="1" stopColor="#1d5fd6" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* faint world map */}
      <g transform="translate(0 6) scale(0.72)" fill="#022350" fillOpacity="0.1">
        {dots.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.7" />
        ))}
      </g>

      {/* bars + reflections */}
      {DATA.map((d, i) => {
        const x = X0 + i * (BW + GAP);
        return (
          <g key={d.label}>
            <motion.rect
              x={x}
              width={BW}
              rx="5"
              fill="url(#gb-bar)"
              initial={reduce ? false : { y: BASE, height: 0 }}
              whileInView={{ y: BASE - d.value, height: d.value }}
              viewport={vp}
              transition={{ delay: i * 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
            <rect x={x} y={BASE + 2} width={BW} height="34" rx="5" fill="url(#gb-refl)" />
            <motion.text
              x={x + BW / 2}
              y={BASE + 54}
              textAnchor="middle"
              className="fill-[#022350] text-[11px] font-semibold"
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={vp}
              transition={{ delay: 0.6 + i * 0.15 }}
            >
              {d.short}
            </motion.text>
          </g>
        );
      })}

      {/* trend line with arrow head */}
      <motion.path
        d={line}
        fill="none"
        stroke="#FA7F63"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={vp}
        transition={{ delay: 0.5, duration: 1.4, ease: "easeInOut" }}
      />
      <motion.polygon
        points="-4,-15 24,0 -4,15"
        transform={`translate(${pts[3][0] - 8} ${pts[3][1] - 12}) rotate(-31)`}
        fill="#FA7F63"
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={vp}
        transition={{ delay: 1.8, duration: 0.4 }}
      />
      <line x1="40" x2="500" y1={BASE} y2={BASE} stroke="#022350" strokeOpacity="0.25" />
    </svg>
  );
}
