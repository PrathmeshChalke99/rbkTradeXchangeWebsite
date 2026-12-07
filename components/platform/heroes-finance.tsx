"use client";

import { type CSSProperties } from "react";
import { HeroCopy, heroPad } from "./hero-copy";
import { Crumbs } from "@/components/documents/doc-heroes";
import { cn } from "@/lib/utils";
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
  const bg =
    slug === "international-trade-finance"
      ? "bg-[#eef4ff]"
      : slug === "domestic-supply-chain-finance"
        ? "bg-[#effaf6]"
        : "bg-[#f2f3fd]";

  return (
    <section className={cn("relative overflow-hidden", bg)}>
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
            primary={{ label: "Apply now", href: "/signup" }}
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
  const d = "M 70 190 C 160 20, 360 20, 450 190";
  return (
    <svg
      viewBox="0 0 520 260"
      className="h-auto w-full"
      role="img"
      aria-label="Goods moving from exporter to importer"
    >
      <path
        d={d}
        fill="none"
        stroke="#022350"
        strokeOpacity="0.15"
        strokeWidth="2"
      />
      <path
        d={d}
        fill="none"
        stroke="#1d5fd6"
        strokeWidth="2.4"
        className="flow-dash"
      />
      <g>
        <circle r="9" fill="#022350">
          <animateMotion dur="6s" repeatCount="indefinite" path={d} />
        </circle>
        <circle r="16" fill="#1d5fd6" fillOpacity="0.2">
          <animateMotion dur="6s" repeatCount="indefinite" path={d} />
        </circle>
      </g>
      {[
        [70, 190, "Exporter"],
        [450, 190, "Importer"],
      ].map(([x, y, l]) => (
        <g key={String(l)}>
          <circle
            cx={Number(x)}
            cy={Number(y)}
            r="12"
            fill="#fff"
            stroke="#022350"
            strokeWidth="2.5"
          />
          <text
            x={Number(x)}
            y={Number(y) + 34}
            textAnchor="middle"
            className="fill-[#022350] text-[13px] font-bold"
          >
            {l}
          </text>
        </g>
      ))}
      {[
        [160, 80, "Pre-shipment"],
        [260, 52, "LC"],
        [360, 80, "Post-shipment"],
      ].map(([x, y, l]) => (
        <g key={String(l)}>
          <rect
            x={Number(x) - 48}
            y={Number(y) - 14}
            width="96"
            height="26"
            rx="13"
            fill="#FA7F63"
          />
          <text
            x={Number(x)}
            y={Number(y) + 4}
            textAnchor="middle"
            className="fill-[#022350] text-[11px] font-bold"
          >
            {l}
          </text>
        </g>
      ))}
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
  const DATA: { label: string; value: number }[] = [
    { label: "Working capital", value: 72 },
    { label: "Term loans", value: 58 },
    { label: "Asset & project finance", value: 86 },
    { label: "Strategic corporate finance", value: 44 },
  ];

  const TICKS = [100, 75, 50, 25, 0];
  const reduce = useReducedMotion();

  return (
    <div
      role="img"
      aria-label={`Corporate finance solution areas: ${DATA.map(
        (d) => `${d.label} ${d.value}%`,
      ).join(", ")}`}
      className="w-full"
    >
      <div className="flex gap-3">
        <div className="flex h-64 flex-col justify-between pr-1 text-right text-xs text-brand-ink/50 sm:h-72">
          {TICKS.map((t) => (
            <span key={t} className="leading-none tabular-nums">
              {t}
            </span>
          ))}
        </div>

        <div className="flex-1">
          <div className="relative h-64 sm:h-72">
            <div className="absolute inset-0 flex flex-col justify-between">
              {TICKS.map((t) => (
                <div
                  key={t}
                  className={
                    t === 0
                      ? "border-t border-brand-ink/30"
                      : "border-t border-dashed border-brand-line"
                  }
                />
              ))}
            </div>

            <div className="relative grid h-full grid-cols-4 gap-3 sm:gap-6">
              {DATA.map((d, i) => (
                <div
                  key={d.label}
                  className="group flex h-full flex-col items-center justify-end"
                >
                  <motion.span
                    className="mb-1.5 text-sm font-bold tabular-nums text-brand-ink"
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ delay: 0.5 + i * 0.12, duration: 0.4 }}
                  >
                    {d.value}%
                  </motion.span>

                  <motion.div
                    className="w-full max-w-[56px] rounded-t-lg bg-gradient-to-t from-[#4c5fd5] to-[#FA7F63] shadow-[0_6px_16px_-6px_rgba(76,95,213,0.5)] transition-[filter] duration-200 group-hover:brightness-110"
                    initial={reduce ? false : { height: 0 }}
                    whileInView={{ height: `${d.value}%` }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{
                      delay: i * 0.12,
                      duration: 0.9,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 grid grid-cols-4 gap-3 sm:gap-6">
            {DATA.map((d) => (
              <p
                key={d.label}
                className="text-center text-xs font-semibold leading-snug text-brand-ink sm:text-sm"
              >
                {d.label}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
