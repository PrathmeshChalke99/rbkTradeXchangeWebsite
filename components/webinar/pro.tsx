"use client";

/**
 * Photo-led, import/export look for the webinar page: full-bleed hero, route ticker,
 * photo category cards, a purchase-order-to-payment journey band and a photo closing banner.
 * Palette is deliberately small: black, #26448C and white.
 */
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeIndianRupee,
  Check,
  FileCheck2,
  FileText,
  Package,
  Phone,
  Ship,
} from "lucide-react";
import {
  Countdown,
  CountUp,
  Hl,
  RegisterButton,
  Reveal,
  SectionHead,
  ease,
} from "./ui";
import { categories } from "@/lib/content";
import {
  contactPhone,
  covered,
  disclaimer,
  hero,
  stats,
} from "@/lib/webinar-content";
import {
  webinar,
  webinarDateLabel,
  webinarDay,
  webinarTime,
} from "@/lib/webinar-config";
import { cn } from "@/lib/utils";

const NAVY = "#26448C";

export function ProHero() {
  const up = (d: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: d, ease },
  });
  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] flex-col overflow-hidden bg-black"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <motion.img
          src="/images/home/import-trade-finance.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ scale: 1.14 }}
          animate={{ scale: [1.14, 1.04, 1.14] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 via-[40%] to-transparent" />
        <div className="absolute inset-0 bg-[#26448C]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
        <motion.span
          className="absolute -inset-y-10 left-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent"
          animate={{ x: ["-30%", "480%"] }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "linear",
            repeatDelay: 3,
          }}
        />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pb-8 pt-10 sm:px-6 lg:px-8">
        <div className="flex flex-1 items-center justify-between gap-10 py-14">
          <div className="max-w-3xl">
            <motion.span
              {...up(0.05)}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              Live webinar · {webinarDay()} · {webinarTime()} IST
            </motion.span>

            <motion.h1
              {...up(0.12)}
              className="mt-5 font-heading text-[2.5rem] font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]"
            >
              {hero.lead}{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="bg-gradient-to-r from-[#8fb0f0] to-white bg-clip-text text-transparent">
                  {hero.highlight}
                </span>
                <svg
                  viewBox="0 0 300 14"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-3 w-full"
                  aria-hidden
                >
                  <motion.path
                    d="M3 9 C 80 2, 200 2, 297 8"
                    fill="none"
                    stroke={NAVY}
                    strokeWidth="6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: 0.9, ease: "easeInOut" }}
                  />
                </svg>
              </span>{" "}
              {hero.tail}
            </motion.h1>

            <motion.p
              {...up(0.2)}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
            >
              {hero.text}
            </motion.p>

            <motion.div
              {...up(0.28)}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <RegisterButton
                variant="blue"
                size="md"
                className="px-8 py-3.5"
              />
              <span className="text-sm font-medium text-white/75">
                ₹{webinar.fee} · {webinar.durationLong} · {webinar.modeLabel}
              </span>
            </motion.div>

            <motion.div {...up(0.36)} className="mt-7">
              <p className="mb-2.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-white/60">
                Starts in · {webinarDateLabel()}
              </p>
              <Countdown dark />
            </motion.div>
          </div>
        </div>
        {/* 
        <div className="relative mb-5 h-6">
          <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-white/30" />
          <motion.span
            className="absolute top-0 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#26448C] shadow-lg"
            animate={{ left: ["0%", "calc(100% - 1.5rem)"] }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          >
            <Ship className="h-3.5 w-3.5" />
          </motion.span>
        </div> */}

        <motion.div
          {...up(0.5)}
          className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-md lg:grid-cols-4"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={cn(
                "px-5 py-4",
                i % 2 === 1 && "border-l border-white/15",
                i > 1 && "border-t border-white/15 lg:border-t-0",
                i > 0 && "lg:border-l lg:border-white/15",
              )}
            >
              <p className="font-heading text-3xl font-bold text-white">
                <CountUp
                  to={s.value}
                  prefix={"prefix" in s ? s.prefix : ""}
                  suffix={"suffix" in s ? s.suffix : ""}
                />
              </p>
              <p className="mt-0.5 text-[13px] font-semibold text-white/90">
                {s.label}
              </p>
              <p className="text-xs text-white/55">{s.sub}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- ticker: instruments and documents rolling past ---------- */

export function Ticker() {
  const items = covered.flat();
  return (
    <div className="overflow-hidden bg-[#26448C] py-3.5">
      <div className="flex w-max [animation:wb-marquee_46s_linear_infinite] hover:[animation-play-state:paused]">
        {[...items, ...items, ...items].map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-3 whitespace-nowrap px-4 text-sm font-semibold uppercase tracking-[0.14em] text-white/90"
          >
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- the three finance categories, as photo cards ---------- */

const catPhoto: Record<string, { src: string; pos: string; label: string }> = {
  "international-trade-finance": {
    src: "/images/home/export-trade-finance.png",
    pos: "70% 55%",
    label: "International",
  },
  "domestic-supply-chain-finance": {
    src: "/images/home/supplier-finance.png",
    pos: "50% 55%",
    label: "Domestic",
  },
  "corporate-finance": {
    src: "/images/home/cat-business-finance.png",
    pos: "50% 40%",
    label: "Corporate",
  },
};

export function ProCategories() {
  return (
    <section id="categories" className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="Finance categories"
          title={
            <>
              Three ways to fund your trade. <Hl>One webinar.</Hl>
            </>
          }
          text="The same International, Domestic and Corporate categories you see in the RBK TradeXchange Finance menu."
        />
        <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {categories.map((c, i) => {
            const p = catPhoto[c.slug];
            return (
              <Reveal key={c.slug} delay={i * 0.1}>
                <motion.article
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="group relative h-[470px] overflow-hidden rounded-[28px] bg-black shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.src}
                    alt={c.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-[900ms] ease-out group-hover:scale-110"
                    style={{ objectPosition: p.pos }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10 transition-colors duration-500 group-hover:from-[#0b1a3d] group-hover:via-[#26448C]/55" />
                  <span className="absolute left-5 top-5 inline-flex items-center rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">
                    {p.label}
                  </span>
                  <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#26448C] transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                  <span className="absolute right-6 top-16 font-heading text-6xl font-extrabold text-white/10">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-heading text-2xl font-bold leading-tight text-white">
                      {c.name}
                    </h3>
                    <p className="mt-1 text-sm text-white/70">
                      {c.products.length} sub-categories
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {c.products.map((pr, pi) => (
                        <motion.li
                          key={pr.slug}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            delay: 0.25 + pi * 0.07,
                            duration: 0.4,
                          }}
                          className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[12.5px] font-semibold text-white backdrop-blur transition-colors hover:bg-white hover:text-[#26448C]"
                        >
                          {pr.name}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- journey: purchase order to payment ---------- */

const journey = [
  { I: FileText, t: "Order", d: "Buyer sends a purchase order or opens a letter of credit.", tag: "PO / LC" },
  { I: Package, t: "Produce", d: "You need funds to make or buy the goods.", tag: "Pre-shipment finance" },
  { I: Ship, t: "Ship", d: "Goods are dispatched and shipping documents issued.", tag: "Shipping documents" },
  { I: FileCheck2, t: "Present", d: "Documents are presented, but payment is still due later.", tag: "Bill / LC discounting" },
  { I: BadgeIndianRupee, t: "Get paid", d: "Funds reach your account without waiting for the buyer.", tag: "Cash received" },
];

export function Journey() {
  return (
    <section className="relative overflow-hidden bg-black py-12 lg:py-16">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/home/cat-supply-chain.png"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/85 to-[#26448C]/70" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-9 max-w-2xl text-center">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/60">
            From order to payment
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-white sm:text-[2.6rem]">
            Where finance fits in{" "}
            <span className="bg-gradient-to-r from-[#8fb0f0] to-white bg-clip-text text-transparent">
              every trade.
            </span>
          </h2>
          <p className="mt-3 text-[15px] text-white/70">
            Five steps of one trade, and the finance that helps at each.
          </p>
        </Reveal>

        <div className="relative">
          {/* connecting line: runs through the centre of the icon circles */}
          <div
            className="absolute left-[10%] right-[10%] top-[52px] hidden h-[3px] rounded-full bg-white/15 md:block"
            aria-hidden
          >
            <motion.span
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#26448C] to-white"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
            />
          </div>
          <ol className="relative grid gap-3 md:grid-cols-5 md:gap-4">
            {journey.map((s, i) => (
              <motion.li
                key={s.t}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.55, ease }}
                whileHover={{ y: -5 }}
                className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-[#0a1226]/90 p-4 backdrop-blur-md transition-colors hover:border-white/40 md:block md:p-5 md:text-center"
              >
                <span className="relative mx-0 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#26448C] md:mx-auto">
                  <s.I className="h-6 w-6 text-white transition-transform duration-300 group-hover:scale-110" />
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#26448C]">
                    {i + 1}
                  </span>
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-lg font-bold text-white md:mt-3">{s.t}</p>
                  <p className="mt-1 text-[13px] leading-snug text-white/70">{s.d}</p>
                  <span className="mt-2 inline-block rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white">
                    {s.tag}
                  </span>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- closing banner on a port photo ---------- */

export function ProFinalCta() {
  return (
    <section
      id="register"
      className="bg-white px-4 pb-24 pt-10 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-black px-5 py-14 text-center sm:px-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/home/trade-guarantees.png"
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/70 to-[#26448C]/80" />
            <div className="relative">
              <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                Seats are limited
              </span>
              <h2 className="mx-auto mt-4 max-w-2xl font-heading text-3xl font-bold leading-tight text-white sm:text-[2.6rem]">
                Your trade finance journey starts on {webinarDay()}.
              </h2>
              <p className="mt-3 text-sm text-white/75">
                {webinarDay()} · {webinarTime()} IST · {webinar.durationLong} ·{" "}
                {webinar.modeLabel}
              </p>
              <Countdown dark className="mt-5 justify-center" />
              <div className="mt-6">
                <RegisterButton
                  variant="blue"
                  size="md"
                  className="px-9 py-4"
                />
              </div>
              <p className="mt-5 flex flex-wrap items-center justify-center gap-1.5 text-sm text-white/75">
                <Phone className="h-4 w-4" /> Questions? Call{" "}
                <a
                  href={`tel:${contactPhone.replace(/\s/g, "")}`}
                  className="font-semibold text-white hover:underline"
                >
                  {contactPhone}
                </a>
              </p>
            </div>
          </div>
        </Reveal>
        <p className="mx-auto mt-4 max-w-3xl text-center text-xs leading-relaxed text-[#8591b3]">
          {disclaimer} © {new Date(webinar.startsAt).getFullYear()} RBK
          TradeXchange.
        </p>
      </div>
    </section>
  );
}
