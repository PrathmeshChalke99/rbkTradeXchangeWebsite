"use client";

/** Top menu, hero (headline + seat card), stats row and the sticky bottom bar. */
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlarmClock, Menu, X } from "lucide-react";
import {
  CountUp,
  Countdown,
  Hl,
  LiveBadge,
  RegisterButton,
  Reveal,
  ease,
} from "./ui";
import { hero, nav, stats } from "@/lib/webinar-content";
import {
  webinar,
  webinarDateLabel,
  webinarDay,
  webinarTime,
} from "@/lib/webinar-config";
import { cn } from "@/lib/utils";

/* ---------- floating top menu ---------- */

export function TopNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-3 z-50 px-3">
      <div className="mx-auto max-w-7xl rounded-2xl border border-white/70 bg-white/90 px-4 py-2.5 shadow-[0_10px_30px_-12px_rgba(22,36,71,0.25)] backdrop-blur-xl sm:px-5">
        <div className="flex items-center justify-between gap-4">
          <a href="/" aria-label="RBK TradeXchange home" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/tradeExchange_logo.png"
              alt="RBK TradeXchange"
              className="h-9 w-auto"
            />
          </a>
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Webinar sections"
          >
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-[#243a6b] transition-colors hover:bg-[#eef3fc] hover:text-[#26448C]"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <RegisterButton
              variant="navy"
              size="sm"
              label={`Register ₹${webinar.fee}`}
              className="hidden sm:inline-flex"
            />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dbe4f4] text-[#162447] lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden lg:hidden"
              aria-label="Webinar sections"
            >
              <div className="grid gap-1 pb-2 pt-3">
                {nav.map((n) => (
                  <a
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#243a6b] hover:bg-[#eef3fc]"
                  >
                    {n.label}
                  </a>
                ))}
                <RegisterButton size="lg" className="mt-2" />
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

/* ---------- hero ---------- */

export function Hero() {
  const up = (d: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: d, ease },
  });
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-black pb-14 pt-28 lg:pb-20 lg:pt-36"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <motion.img
          src="/images/hero-trade-finance.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 via-[45%] to-[#26448C]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />
        <div className="absolute inset-0 bg-[#26448C]/20 mix-blend-multiply" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.span
            {...up(0)}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            Live · {hero.pill}
          </motion.span>

          <motion.h1
            {...up(0.08)}
            className="mt-5 font-heading text-[2.4rem] font-bold leading-[1.1] tracking-tight text-white sm:text-[3.4rem]"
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
                  stroke="#26448C"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.8, ease: "easeInOut" }}
                />
              </svg>
            </span>{" "}
            {hero.tail}
          </motion.h1>

          <motion.p
            {...up(0.16)}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
          >
            {hero.text}
          </motion.p>

          <motion.div
            {...up(0.24)}
            className="mt-6 grid max-w-xl grid-cols-3 gap-2.5"
          >
            {(
              [
                ["Session", `${webinarDay()} · ${webinarTime()}`],
                ["Duration", webinar.durationLong],
                ["Format", webinar.modeLabel],
              ] as const
            ).map(([k, v]) => (
              <div
                key={k}
                className="rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 backdrop-blur-md"
              >
                <p className="text-[10px] font-semibold uppercase tracking-widest text-white/60">
                  {k}
                </p>
                <p className="mt-0.5 text-[13px] font-semibold text-white">
                  {v}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div {...up(0.32)} className="mt-6">
            <p className="mb-2.5 flex items-center gap-1.5 text-[13px] font-medium text-white/80">
              <AlarmClock className="h-4 w-4 text-white" /> Session starts in ·{" "}
              {webinarDateLabel()}
            </p>
            <Countdown dark />
            <RegisterButton
              variant="blue"
              size="md"
              className="mt-5 px-8 py-3.5"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- stats row ---------- */

export function Stats() {
  return (
    <section className="px-4 pb-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.07}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-[#dbe4f4] bg-white p-5 shadow-soft">
              <span
                className={cn(
                  "absolute -right-8 -top-8 h-24 w-24 rounded-full transition-transform duration-500 group-hover:scale-125",
                  s.tone === "blue" ? "bg-[#e6eefa]" : "bg-[#ffe3a8]",
                )}
                aria-hidden
              />
              <p className="relative font-heading text-3xl font-bold text-[#162447] sm:text-4xl">
                <CountUp
                  to={s.value}
                  prefix={"prefix" in s ? s.prefix : ""}
                  suffix={"suffix" in s ? s.suffix : ""}
                />
              </p>
              <p className="relative mt-2 text-sm font-semibold text-[#162447]">
                {s.label}
              </p>
              <p className="relative mt-0.5 text-xs text-[#6c7aa0]">{s.sub}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function StickyBar() {
  return (
    <>
      <motion.div
        initial={{ y: 120 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 24, delay: 0.6 }}
        className="fixed inset-x-0 bottom-3 z-40 px-3"
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-2xl border border-[#dbe4f4] bg-white/95 px-3 py-2.5 shadow-[0_18px_40px_-14px_rgba(22,36,71,0.35)] backdrop-blur sm:px-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full bg-[#ffe4e9] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#e11d48] sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#e11d48]" />{" "}
              Live
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#162447]">
                Trade Finance Webinar with RBK TradeXchange
              </p>
              <p className="truncate text-[11.5px] text-[#475682]">
                <span className="font-semibold text-[#ff8a1f]">
                  {webinarDay()}
                </span>{" "}
                · {webinarTime()} IST · {webinar.durationLabel}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden font-heading text-xl font-bold text-[#162447] sm:block">
              ₹{webinar.fee}
            </span>
            <RegisterButton size="sm" label={`Register ₹${webinar.fee}`} />
          </div>
        </div>
      </motion.div>
    </>
  );
}
