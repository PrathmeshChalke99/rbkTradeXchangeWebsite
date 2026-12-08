"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { shots } from "@/lib/platform-assets";
import { BrowserFrame, PanShot } from "./frames";
import { TradeAIBot } from "./tradeai-bot";
import { Reveal } from "@/components/pages/reveal";

const screens = [
  {
    key: "Documents",
    shot: shots.tradeFlow,
    eyebrow: "Documents",
    title: "Create and check every trade document.",
    points: [
      "Drafts from your trade details",
      "Pulls partner and company data",
      "Cross-checks all documents",
      "Your team reviews",
    ],
    link: {
      label: "Document management",
      href: "/trade-management/document-management",
    },
  },
  {
    key: "LC Analysis",
    shot: shots.lc,
    eyebrow: "LC analysis",
    title: "Check the LC before the bank does.",
    points: [
      "UCP 600 / ISBP 821",
      "Flags inconsistencies",
      "Compares documents to LC terms",
      "Your team reviews",
    ],
    link: { label: "LC analysis", href: "/trade-management/lc-discrepancy" },
  },
  {
    key: "Client Assessment",
    shot: shots.assessment,
    eyebrow: "Client assessment",
    title: "Know your eligibility before you apply.",
    points: [
      "Reads KYC and financials",
      "Scores the key ratios",
      "Drafts an eligibility report",
      "Your team reviews",
    ],
    link: {
      label: "Client assessment",
      href: "/trade-management/client-assessment",
    },
  },
];
const HOLD = 3000;

export function TexaShowcase() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => setI((v) => (v + 1) % screens.length), HOLD);
    return () => clearTimeout(t);
  }, [i, paused, reduce]);

  const s = screens[i];
  return (
    <div
      className="grid items-center gap-12 lg:grid-cols-[1fr_1.08fr] lg:gap-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Reveal variant="left">
        <span className="eyebrow mb-3">Meet TEXA</span>
        <h2 className="text-h2 font-semibold text-brand-ink">
          Your AI-powered trade exchange assistant.
        </h2>
        <span className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-[#FA7F63] to-brand-blue" />
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-slate">
          Generate documents, find discrepancies and check your client&apos;s
          eligibility before you execute.
        </p>
        <div className="mt-8 min-h-[18.5rem] rounded-2xl border border-brand-line bg-white p-6 shadow-soft">
          <AnimatePresence mode="wait">
            <motion.div
              key={s.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C9482A]">
                {s.eyebrow}
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-brand-ink">
                {s.title}
              </h3>
              <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {s.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-2.5 text-[15px] text-brand-slate"
                  >
                    <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-emerald-500" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/trade-management/tradeai"
                  className="btn bg-[#FA7F63] text-[#022350] hover:bg-[#ff9279]"
                >
                  Explore TEXA <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href={s.link.href} className="btn-secondary">
                  {s.link.label}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-5 flex gap-1.5" aria-hidden>
            {screens.map((x, k) => (
              <span
                key={x.key}
                className={`h-1 rounded-full transition-all ${k === i ? "w-8 bg-[#FA7F63]" : "w-3 bg-brand-line"}`}
              />
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal variant="right">
        <div className="relative rounded-[2rem] border border-white bg-gradient-to-br from-[#e8f1ff] via-[#f3f8ff] to-white px-5 pb-10 pt-10 shadow-soft sm:px-8 sm:pb-44">
          <div className="relative w-full">
            <BrowserFrame url="dashboard.rbktradexchange.com">
              <AnimatePresence mode="wait">
                <motion.div
                  key={s.key}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  <PanShot shot={s.shot} aspect={1.5} duration={HOLD / 150} />
                </motion.div>
              </AnimatePresence>
            </BrowserFrame>
          </div>
          <TradeAIBot className="absolute -bottom-8 right-4 hidden h-[20rem] sm:block xl:right-8 xl:h-[22rem]" />
          <TradeAIBot
            className="relative mx-auto mt-14 flex h-52 justify-center sm:hidden"
            bubbleClassName="-top-11 inset-x-0 mx-auto w-max"
          />
        </div>
      </Reveal>
    </div>
  );
}
