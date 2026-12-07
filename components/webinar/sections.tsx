"use client";

/** Everything below the hero: finance categories, why, roadmap, team, covered, FAQ, final call. */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  AlarmClock,
  BadgeIndianRupee,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FileCheck2,
  FileText,
  Globe,
  Handshake,
  Landmark,
  Layers,
  Mail,
  MessagesSquare,
  Package,
  Phone,
  Receipt,
  Route,
  ScanLine,
  Ship,
  TrendingUp,
  Truck,
  Users,
  Video,
} from "lucide-react";
import { CategoryArt, ModuleArt, WhyArt } from "./arts";
import { categories } from "@/lib/content";
import { Countdown, Hl, RegisterButton, Reveal, SectionHead } from "./ui";
import {
  contactPhone,
  covered,
  disclaimer,
  faqs,
  modules,
  why,
} from "@/lib/webinar-content";
import {
  webinar,
  webinarDateLabel,
  webinarDay,
  webinarTime,
} from "@/lib/webinar-config";
import { cn } from "@/lib/utils";

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const sec = "py-7 lg:py-9";

/* ---------- how it works: 3 steps from payment to the live session ---------- */

const steps = [
  {
    I: BadgeIndianRupee,
    t: "Register for ₹99",
    d: "Click Register. Cashfree's secure page takes your details and payment (UPI, card or net banking).",
  },
  {
    I: Mail,
    t: "Get your joining link",
    d: "After payment you receive the joining details on your registered email before the session.",
  },
  {
    I: Video,
    t: "Join live and ask",
    d: "Attend the 90-minute session, follow the roadmap and put your own trade questions in the live Q&A.",
  },
];

export function HowItWorks() {
  return (
    <section className="pb-2 pt-6 lg:pt-8">
      <div className={wrap}>
        <SectionHead
          eyebrow="How it works"
          title={
            <>
              From registration to the live session in <Hl>3 simple steps.</Hl>
            </>
          }
        />
        <div className="relative grid gap-4 md:grid-cols-3 md:gap-6">
          <div
            className="absolute left-[16%] right-[16%] top-[46px] hidden h-[3px] rounded-full bg-[#dbe4f4] md:block"
            aria-hidden
          >
            <motion.span
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#26448C] to-[#ffb02e]"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
            />
            <motion.span
              className="absolute -top-[5px] h-[13px] w-[13px] rounded-full border-2 border-white bg-[#ff8a1f] shadow"
              animate={{ left: ["0%", "100%"] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
            />
          </div>
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.12}>
              <div className="relative h-full rounded-3xl border border-[#dbe4f4] bg-white p-5 pt-6 text-center shadow-soft">
                <span className="absolute left-1/2 top-0 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#162447] text-xs font-bold text-white">
                  {i + 1}
                </span>
                <motion.span
                  className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e6edfb] to-[#fff0d4] text-[#26448C]"
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 3 + i * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <s.I className="h-6 w-6" />
                </motion.span>
                <h3 className="mt-3 font-heading text-[17px] font-bold text-[#162447]">
                  {s.t}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#51608a]">
                  {s.d}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- about the webinar + finance categories, one interactive stage ---------- */

const catKind = {
  "international-trade-finance": {
    art: "international",
    label: "International",
    accent: "#26448C",
    soft: "#edf2fc",
    Icon: Globe,
  },
  "domestic-supply-chain-finance": {
    art: "domestic",
    label: "Domestic",
    accent: "#c2410c",
    soft: "#fff4e0",
    Icon: Truck,
  },
  "corporate-finance": {
    art: "corporate",
    label: "Corporate",
    accent: "#0f8bd6",
    soft: "#e8f4fd",
    Icon: Landmark,
  },
} as const;

export function AboutWebinar() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(
      () => setActive((a) => (a + 1) % categories.length),
      5200,
    );
    return () => clearInterval(t);
  }, [auto]);
  const c = categories[active];
  const k = catKind[c.slug as keyof typeof catKind];

  return (
    <section id="about" className={cn(sec, "pt-8")}>
      <div
        className={cn(
          wrap,
          "grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14",
        )}
      >
        <div>
          <SectionHead
            align="left"
            eyebrow="About the webinar"
            title={
              <>
                Trade finance, <Hl>explained live.</Hl>
              </>
            }
            text="90 minutes. Three finance categories. Tap one to see what we cover."
          />
          <div
            className="space-y-3"
            role="tablist"
            aria-label="Finance categories"
          >
            {categories.map((cat, i) => {
              const kk = catKind[cat.slug as keyof typeof catKind];
              const on = i === active;
              return (
                <button
                  key={cat.slug}
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setAuto(false);
                    setActive(i);
                  }}
                  className={cn(
                    "relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border bg-white px-4 py-3.5 text-left transition-all",
                    on
                      ? "border-transparent shadow-[0_18px_40px_-22px_rgba(22,36,71,0.5)]"
                      : "border-[#dbe4f4] hover:border-[#9db4e3]",
                  )}
                >
                  {on && (
                    <motion.span
                      layoutId="about-active"
                      className="absolute inset-0 rounded-2xl border-2"
                      style={{ borderColor: kk.accent }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  <span
                    className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: kk.soft, color: kk.accent }}
                  >
                    <kk.Icon className="h-5 w-5" />
                  </span>
                  <span className="relative min-w-0 flex-1">
                    <span className="block font-heading text-[17px] font-bold text-[#162447]">
                      {kk.label}
                    </span>
                    <span className="block text-xs text-[#8591b3]">
                      {cat.products.length} sub-categories
                    </span>
                  </span>
                  <ChevronDown
                    className={cn(
                      "relative h-4 w-4 -rotate-90 text-[#8591b3] transition-transform",
                      on && "translate-x-0.5 text-[#162447]",
                    )}
                  />
                  {on && auto && (
                    <motion.span
                      key={`bar-${active}`}
                      className="absolute bottom-0 left-0 h-[3px] rounded-full"
                      style={{ background: kk.accent }}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 5.2, ease: "linear" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <RegisterButton className="mt-6 sm:w-auto" />
        </div>

        <Reveal>
          <div className="overflow-hidden rounded-[28px] border border-[#dbe4f4] bg-white p-5 shadow-[0_30px_60px_-34px_rgba(22,36,71,0.45)] sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={c.slug}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <div className="h-44 overflow-hidden rounded-2xl border border-[#eef3fc] sm:h-52">
                  <CategoryArt kind={k.art} />
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-[#162447]">
                  {c.name}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {c.products.map((p, i) => (
                    <motion.li
                      key={p.slug}
                      initial={{ opacity: 0, scale: 0.85, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        delay: 0.1 + i * 0.08,
                        type: "spring",
                        stiffness: 300,
                        damping: 22,
                      }}
                      className="rounded-full px-3.5 py-1.5 text-[13px] font-semibold"
                      style={{ background: k.soft, color: k.accent }}
                    >
                      {p.name}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- why trade finance ---------- */

const whyIcon = [BadgeIndianRupee, FileCheck2, Route, TrendingUp, Users, Ship];

export function Why() {
  return (
    <section
      className={cn(
        sec,
        "bg-gradient-to-b from-transparent via-white/70 to-transparent",
      )}
    >
      <div className={wrap}>
        <SectionHead
          eyebrow="Why trade finance"
          title={
            <>
              The right finance changes <Hl>how you trade.</Hl>
            </>
          }
          text="Trade finance gives importers and exporters cash when they need it, protection when they ship and the confidence to grow."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {why.map((w, i) => {
            const Icon = whyIcon[i];
            return (
              <Reveal key={w.title} delay={(i % 3) * 0.08}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="h-full rounded-3xl border border-[#dbe4f4] bg-white p-3 shadow-soft transition-shadow hover:shadow-[0_24px_50px_-24px_rgba(22,36,71,0.35)]"
                >
                  <WhyArt kind={w.art} />
                  <div className="px-2 pb-2 pt-4">
                    <h3 className="flex items-center gap-2.5 font-heading text-[17px] font-bold text-[#162447]">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf2fc] text-[#26448C]">
                        <Icon className="h-4 w-4" />
                      </span>
                      {w.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#51608a]">
                      {w.text}
                    </p>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- what you'll learn: sticky panel + timeline ---------- */

const modIcon = [Landmark, Package, Receipt, FileCheck2, Route, MessagesSquare];

export function Learn() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 65%", "end 55%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <section id="learn" className={sec}>
      <div
        className={cn(wrap, "grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14")}
      >
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead
            align="left"
            eyebrow="What you'll learn"
            title={
              <>
                90 minutes. Six modules. <Hl>One clear roadmap.</Hl>
              </>
            }
            text="A practical session built around how trade finance actually works on RBK TradeXchange. No jargon, just what you need to decide and prepare."
          />
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-[#dbe4f4] bg-white p-5 shadow-[0_20px_45px_-25px_rgba(22,36,71,0.35)]">
              <p className="mb-3 flex items-center gap-1.5 text-[13px] font-medium text-[#475682]">
                <AlarmClock className="h-4 w-4 text-[#ff8a1f]" /> Session starts
                in · {webinarDateLabel()}
              </p>
              <Countdown />
              <RegisterButton size="lg" className="mt-4" />
            </div>
          </Reveal>
        </div>

        <ol ref={listRef} className="relative space-y-4 pl-14">
          <span
            className="absolute bottom-6 left-[19px] top-6 w-[3px] rounded-full bg-[#dbe4f4]"
            aria-hidden
          />
          <motion.span
            className="absolute left-[19px] top-6 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#162447] via-[#26448C] to-[#ffb02e]"
            style={{ scaleY: fill, height: "calc(100% - 48px)" }}
            aria-hidden
          />
          {modules.map((m, i) => {
            const Icon = modIcon[i];
            return (
              <li key={m.t} className="relative">
                <motion.span
                  className="absolute -left-14 top-5 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#f3f6fd] font-heading text-xs font-bold"
                  initial={{
                    backgroundColor: "#cfd8e6",
                    color: "#ffffff",
                    scale: 0.85,
                  }}
                  whileInView={{
                    backgroundColor: "#162447",
                    color: "#ffffff",
                    scale: 1,
                  }}
                  viewport={{
                    once: true,
                    amount: 1,
                    margin: "0px 0px -35% 0px",
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.span>
                <Reveal y={18}>
                  <div className="rounded-2xl border border-[#dbe4f4] bg-white p-5 shadow-soft transition-shadow hover:shadow-[0_20px_40px_-22px_rgba(22,36,71,0.3)]">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff0d4] text-[#ff8a1f]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-heading text-[17px] font-bold text-[#162447]">
                          {m.t}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#51608a]">
                          {m.d}
                        </p>
                        <div className="mt-3">
                          <ModuleArt kind={m.art} />
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ---------- hosts: just the photos ---------- */

const hosts = [
  {
    name: "Raviraj Kharmale",
    role: "Managing Director",
    photo: "/host/Raviraj-sir.PNG",
    pos: "55% 42%",
  },
  {
    name: "Abhijeet Talole",
    role: "Head of Business Operations",
    photo: "/host/abhijeet_sir.jpeg",
    pos: "50% 22%",
  },
];

export function Team() {
  return (
    <section id="mentors" className={sec}>
      <div className={wrap}>
        <SectionHead
          eyebrow="Your mentors"
          title={
            <>
              Meet your <Hl>mentors.</Hl>
            </>
          }
        />

        <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2 sm:gap-5">
          {hosts.map((h, i) => (
            <Reveal key={h.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="group flex items-center gap-5 rounded-2xl border border-[#dbe4f4] bg-white p-5 shadow-soft transition-all duration-300 hover:shadow-[0_20px_40px_-24px_rgba(22,36,71,0.4)]"
              >
                {/* Mentor Avatar */}
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full bg-[#eef3fc] ring-[3px] ring-[#ffb02e]/70 ring-offset-2">
                  <img
                    src={h.photo}
                    alt={`${h.name}, ${h.role}`}
                    className="h-full w-full rounded-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                    style={{ objectPosition: h.pos || "center 30%" }}
                    loading="lazy"
                  />
                </div>

                {/* Mentor Details */}
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading text-lg font-bold leading-snug text-[#162447]">
                    {h.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#475682]">
                    {h.role}
                  </p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- covered: two endless rows ---------- */

export function Covered() {
  return (
    <section className={sec}>
      <div className={wrap}>
        <SectionHead
          eyebrow="Covered in the session"
          title={
            <>
              Every instrument and document <Hl>you&apos;ll hear about.</Hl>
            </>
          }
        />
      </div>
      <div className="space-y-3 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        {covered.map((row, r) => (
          <div key={r} className="flex overflow-hidden">
            <div
              className="flex w-max shrink-0 gap-3 pr-3 [animation:wb-marquee_38s_linear_infinite] hover:[animation-play-state:paused]"
              style={{ animationDirection: r ? "reverse" : "normal" }}
            >
              {[...row, ...row, ...row, ...row].map((t, i) => (
                <span
                  key={i}
                  className="flex items-center gap-2 whitespace-nowrap rounded-2xl border border-[#dbe4f4] bg-white px-5 py-3.5 text-sm font-semibold text-[#162447] shadow-soft"
                >
                  {r ? (
                    <FileText className="h-4 w-4 text-[#26448C]" />
                  ) : (
                    <Landmark className="h-4 w-4 text-[#ff8a1f]" />
                  )}
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className={sec}>
      <div className={wrap}>
        <SectionHead
          eyebrow="FAQ"
          title={
            <>
              Everything you need to know <Hl>before you join.</Hl>
            </>
          }
        />
        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.04} y={12}>
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-white transition-shadow",
                    isOpen
                      ? "border-[#c4d3f0] shadow-[0_16px_36px_-22px_rgba(22,36,71,0.35)]"
                      : "border-[#dbe4f4] shadow-soft",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-[15px] font-semibold text-[#162447]">
                      {f.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors",
                        isOpen
                          ? "bg-[#162447] text-white"
                          : "bg-[#edf2fc] text-[#475682]",
                      )}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-[#51608a]">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- final call ---------- */

export function FinalCta() {
  const floaters = [
    { I: Ship, cls: "left-[6%] top-[18%]", d: 0 },
    { I: Landmark, cls: "right-[7%] top-[14%]", d: 0.8 },
    { I: FileCheck2, cls: "left-[10%] bottom-[16%]", d: 1.6 },
    { I: BadgeIndianRupee, cls: "right-[9%] bottom-[18%]", d: 2.4 },
  ];
  return (
    <section id="register" className="pb-24 pt-4 lg:pb-24">
      <div className={wrap}>
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-[#f3e3b5] bg-gradient-to-br from-[#ffe3a8] via-[#f7f9fe] to-[#dde7f8] px-5 py-8 text-center sm:px-10">
            <span
              className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#ffb02e]/20"
              aria-hidden
            />
            <span
              className="absolute -bottom-20 -right-16 h-56 w-56 rounded-full bg-[#162447]/10"
              aria-hidden
            />

            <div className="relative">
              <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-[#e11d48] shadow-sm">
                Seats are limited
              </span>
              <h2 className="mx-auto mt-2.5 max-w-2xl font-heading text-3xl font-bold leading-tight tracking-tight text-[#162447] sm:text-[2.6rem]">
                Your trade finance journey can start on <Hl>{webinarDay()}.</Hl>
              </h2>
              <p className="mt-2 text-sm text-[#475682]">
                {webinarDay()} · {webinarTime()} IST · {webinar.durationLong} ·{" "}
                {webinar.modeLabel}
              </p>
              <p className="mt-4 flex items-center justify-center gap-1.5 text-[13px] font-medium text-[#475682]">
                <AlarmClock className="h-4 w-4 text-[#ff8a1f]" /> Session starts
                in
              </p>
              <Countdown className="mt-2 justify-center" />
              <RegisterButton className="mt-4" />
              <p className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-sm text-[#475682]">
                <Phone className="h-4 w-4 text-[#26448C]" /> Questions? Call{" "}
                <a
                  href={`tel:${contactPhone.replace(/\s/g, "")}`}
                  className="font-semibold text-[#162447] hover:underline"
                >
                  {contactPhone}
                </a>{" "}
                or{" "}
                <a
                  href="/contact"
                  className="font-semibold text-[#26448C] hover:underline"
                >
                  contact our team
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
