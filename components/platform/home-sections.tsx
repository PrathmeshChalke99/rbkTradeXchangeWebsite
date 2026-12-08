"use client";

import {
  BankIcon,
  GlobeIcon,
  NetworkIcon,
  PortalIcon,
  SparkleIcon,
  TruckIcon,
  WalletIcon,
} from "@/components/platform/icons";
import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Cpu,
  Factory,
  FileText,
  Globe2,
  Landmark,
  Layers,
  Network,
  Ship,
  Sparkles,
  Store,
  Truck,
  Wallet,
} from "lucide-react";
import { GlossIcon, LogoTile } from "./gloss-icon";
import type { AnyIcon } from "./icons";
import { Spot } from "./spot";
import { Illustration, type IllName } from "./illustrations";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

type Pillar = {
  icon: AnyIcon;
  tint: string;
  title: string;
  text: string;
  href: string;
  logo?: string;
};

const left: Pillar[] = [
  {
    icon: GlobeIcon,
    tint: "#1d5fd6",
    title: "International Trade Finance",
    text: "Import finance, export finance, LC discounting.",
    href: "/finance/international-trade-finance",
  },
  {
    icon: TruckIcon,
    tint: "#0f9a8a",
    title: "Domestic Supply Chain Finance",
    text: "Invoice discounting, factoring, purchase finance.",
    href: "/finance/domestic-supply-chain-finance",
  },
  {
    icon: BankIcon,
    tint: "#0a3a7a",
    title: "Business & Corporate Finance",
    text: "Business loans, OD/CC, project finance, M&A.",
    href: "/finance/corporate-finance",
  },
];
const right: Pillar[] = [
  {
    icon: SparkleIcon,
    tint: "#e8684a",
    title: "Trade Portal & TEXA",
    text: "Trade portal, AI documentation, risk analysis.",
    href: "/trade-management",
  },
  {
    icon: NetworkIcon,
    tint: "#2f8fd0",
    title: "Business Network & Documents",
    text: "Connect with partners, keep documents organised.",
    href: "/platform/business-network",
  },
  {
    icon: WalletIcon,
    tint: "#e8684a",
    title: "RBK Pay",
    text: "Receive international payments in India.",
    href: "/platform/rbk-pay",
    logo: "/rbk_pay.png",
  },
];

function PillarCard({ p, i, side }: { p: Pillar; i: number; side: "l" | "r" }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: side === "l" ? -28 : 28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: 0.1 + i * 0.12, ease }}
    >
      <Link href={p.href} className="block">
        <Spot>
          <div className="flex items-center gap-4 p-4 sm:p-5">
            {p.logo ? (
              <LogoTile src={p.logo} alt={p.title} size="lg" />
            ) : (
              <GlossIcon icon={p.icon} tint={p.tint} size="lg" />
            )}
            <div className="min-w-0 flex-1">
              <h3 className="font-heading text-[15px] font-semibold leading-snug text-brand-ink">
                {p.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-brand-slate sm:text-[13px]">
                {p.text}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-brand-slate transition group-hover:translate-x-1 group-hover:text-brand-accent-dark" />
          </div>
        </Spot>
      </Link>
    </motion.div>
  );
}

export function EcosystemHub() {
  const ys = [17, 50, 83];
  const ends = [[33, 39], [26, 50], [33, 61]];
  const lp = ys.map((y, i) => `M0 ${y} C 16 ${y}, ${ends[i][0] - 14} ${ends[i][1]}, ${ends[i][0]} ${ends[i][1]}`);
  const rp = ys.map((y, i) => `M100 ${y} C 84 ${y}, ${100 - ends[i][0] + 14} ${ends[i][1]}, ${100 - ends[i][0]} ${ends[i][1]}`);
  const paths = [...lp, ...rp];

  return (
    <div className="relative grid items-stretch gap-8 lg:grid-cols-[1fr_minmax(220px,0.7fr)_1fr] lg:gap-2">
      <div className="flex flex-col justify-between gap-4 lg:pr-4">
        {left.map((p, i) => (
          <PillarCard key={p.title} p={p} i={i} side="l" />
        ))}
      </div>

      <div className="relative order-first mx-auto flex h-60 w-full max-w-xs items-center justify-center lg:order-none lg:h-auto lg:max-w-none">
        <svg
          className="absolute inset-y-0 -left-5 -right-5 hidden h-full w-[calc(100%+2.5rem)] lg:block"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
        >
          <defs>
            <linearGradient id="eco-line-l" gradientUnits="userSpaceOnUse" x1="0" x2="30" y1="0" y2="0">
              <stop offset="0" stopColor="#022350" stopOpacity="0.35" />
              <stop offset="1" stopColor="#FA7F63" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="eco-line-r" gradientUnits="userSpaceOnUse" x1="100" x2="70" y1="0" y2="0">
              <stop offset="0" stopColor="#022350" stopOpacity="0.35" />
              <stop offset="1" stopColor="#FA7F63" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          {paths.map((d, i) => (
            <motion.path
              key={d}
              d={d}
              fill="none"
              stroke="#022350" strokeOpacity="0.35"
              strokeWidth="1.4"
              vectorEffect="non-scaling-stroke"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.3 + i * 0.12, ease }}
            />
          ))}
          {paths.map((d, i) => (
            <circle
              key={`dot-${i}`}
              r="1.1"
              fill={i % 2 ? "#022350" : "#FA7F63"}
              className="motion-reduce:hidden"
            >
              <animateMotion
                dur={`${3 + i * 0.35}s`}
                repeatCount="indefinite"
                path={d}
              />
            </circle>
          ))}
        </svg>

        <div className="relative flex flex-col items-center">
          <span
            className="absolute h-44 w-44 rounded-full opacity-50 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #FDB9A8 0%, #44a0dc 60%, transparent 100%)",
            }}
            aria-hidden
          />
          <span
            className="absolute h-36 w-36 rounded-full border border-brand-accent/40 motion-safe:animate-ping-soft"
            aria-hidden
          />
          <span
            className="absolute h-44 w-44 rounded-full border border-dashed border-brand-navy/20 spin-slow"
            style={{ "--spin": "50s" } as CSSProperties}
            aria-hidden
          />
          <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-white bg-white/90 shadow-[0_18px_50px_-12px_rgba(2,35,80,0.35)] backdrop-blur-md">
            <Image
              src="/tradeExchange.png"
              alt="RBK TradeXchange"
              width={341}
              height={285}
              className="h-[4.5rem] w-auto"
            />
          </div>
          <p className="relative mt-5 font-heading text-sm font-bold text-brand-ink">
            RBK TradeXchange
          </p>
          <p className="relative font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-brand-slate">
            One integrated ecosystem
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 lg:pl-4">
        {right.map((p, i) => (
          <PillarCard key={p.title} p={p} i={i + 3} side="r" />
        ))}
      </div>
    </div>
  );
}

const beyond = [
  {
    href: "/platform/business-network",
    title: "Business Network",
    text: "Connect with buyers, suppliers, manufacturers and business partners.",
    bg: "linear-gradient(160deg,#f2f8ff,#e1efff)",
    ill: "network" as IllName,
  },
  {
    href: "/trade-management/document-management",
    title: "Document Management",
    text: "All your business documents, organised in one place.",
    bg: "linear-gradient(160deg,#f4f8ff,#e4eefc)",
    ill: "docs" as IllName,
  },
  {
    href: "/platform/rbk-pay",
    title: "RBK Pay",
    text: "Receive international payments in India. Simplify cross-border collections.",
    bg: "linear-gradient(160deg,#fff7f2,#ffe9df)",
    ill: "pay" as IllName,
  },
];

export function BeyondCards() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {beyond.map((c, i) => (
        <motion.div
          key={c.href}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: i * 0.12, ease }}
        >
          <Link href={c.href} className="group block h-full">
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-brand-line bg-white shadow-soft transition duration-300 ease-out-expo hover:-translate-y-1.5 hover:shadow-lift">
              <div
                className="relative flex h-56 items-center justify-center overflow-hidden"
                style={{ background: c.bg }}
              >
                <Illustration
                  name={c.ill}
                  className="h-[88%] transition-transform duration-500 ease-out-expo group-hover:scale-105 group-hover:-rotate-1"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-xl font-semibold text-brand-ink">
                  {c.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-slate">
                  {c.text}
                </p>
                <span className="link-arrow mt-5">
                  Explore <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
