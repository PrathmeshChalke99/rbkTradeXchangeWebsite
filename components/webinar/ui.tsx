"use client";

/** Small building blocks shared by every section of the webinar page. */
import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useInView } from "framer-motion";
import { ArrowRight, Lock, Sparkles } from "lucide-react";
import { webinar } from "@/lib/webinar-config";
import { cn } from "@/lib/utils";

export const ease = [0.22, 1, 0.36, 1] as const;

/** Respects the visitor's "reduce motion" setting for the whole page. */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  variant?: "orange" | "blue" | "navy";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Gradient-blue text used for the highlighted words in headings. */
export function Hl({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-[#26448C] to-[#5b8def] bg-clip-text text-transparent">{children}</span>
  );
}

/** Pill eyebrow + heading + optional text, centred (like the reference page). */
export function SectionHead({
  eyebrow,
  title,
  text,
  align = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={cn("mb-5 max-w-2xl", align === "center" ? "mx-auto text-center" : "")}>
      <span className="inline-flex items-center gap-2 rounded-full border border-[#dbe4f4] bg-white py-1 pl-1 pr-3 text-xs font-semibold text-[#162447] shadow-soft">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#ffb02e] to-[#ff8a1f] text-white">
          <Sparkles className="h-3 w-3" />
        </span>
        {eyebrow}
      </span>
      <h2 className="mt-3 font-heading text-3xl font-bold leading-tight tracking-tight text-[#162447] sm:text-[2.6rem]">
        {title}
      </h2>
      {text && <p className="mt-3 text-[15px] leading-relaxed text-[#475682]">{text}</p>}
    </Reveal>
  );
}

/* ---------- countdown ---------- */

export function useCountdown(iso: string) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const t = new Date(iso).getTime();
    const tick = () => setLeft(Math.max(0, t - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [iso]);
  return left;
}

function Box({ v, label, dark }: { v: number; label: string; dark?: boolean }) {
  const s = String(v).padStart(2, "0");
  return (
    <div
      className={cn(
        "flex h-[62px] w-[62px] flex-col items-center justify-center rounded-xl border shadow-soft",
        dark ? "border-white/15 bg-white/10" : "border-[#dbe4f4] bg-white",
      )}
    >
      <div className="relative h-7 overflow-hidden">
        <motion.span
          key={s}
          initial={{ y: "-100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, ease }}
          className={cn("block font-heading text-2xl font-bold leading-7 tabular-nums", dark ? "text-white" : "text-[#162447]")}
        >
          {s}
        </motion.span>
      </div>
      <span className={cn("mt-0.5 text-[9px] font-semibold uppercase tracking-widest", dark ? "text-white/60" : "text-[#8591b3]")}>
        {label}
      </span>
    </div>
  );
}

export function Countdown({ dark, className }: { dark?: boolean; className?: string }) {
  const left = useCountdown(webinar.startsAt);
  const ms = left ?? 0;
  const parts = [
    [Math.floor(ms / 86400000), "Days"],
    [Math.floor((ms % 86400000) / 3600000), "Hours"],
    [Math.floor((ms % 3600000) / 60000), "Mins"],
    [Math.floor((ms % 60000) / 1000), "Secs"],
  ] as const;
  if (left === 0) return null;
  return (
    <div className={cn("flex gap-2.5", className)}>
      {parts.map(([v, l]) => (
        <Box key={l} v={v} label={l} dark={dark} />
      ))}
    </div>
  );
}

/* ---------- the one Register button: opens the Cashfree Payment Form ---------- */

export function RegisterButton({
  className,
  variant = "orange",
  label = `Register now for ₹${webinar.fee}`,
  size = "md",
  lock,
}: {
  className?: string;
  variant?: "orange" | "blue" | "navy";
  label?: string;
  size?: "sm" | "md" | "lg";
  lock?: boolean;
}) {
  const [missing, setMissing] = useState(false);
  const cls = cn(
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-bold transition-transform hover:-translate-y-0.5 active:translate-y-0",
    variant === "navy"
      ? "bg-[#26448C] text-white shadow-[0_12px_26px_-10px_rgba(38,68,140,0.7)]"
      : variant === "blue"
      ? "bg-white text-[#26448C] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.6)]"
      : "bg-gradient-to-r from-[#ffb02e] to-[#ff8a1f] text-[#162447] shadow-[0_12px_26px_-10px_rgba(255,138,31,0.75)]",
    size === "sm" && "px-4 py-2 text-sm",
    size === "md" && "px-6 py-3 text-sm",
    size === "lg" && "w-full px-6 py-4 text-[15px] tracking-wide",
    className,
  );
  const inner = (
    <>
      <span
        className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/40 blur-sm [animation:wb-shine_3.2s_ease-in-out_infinite]"
        aria-hidden
      />
      <span className="relative flex items-center gap-2">
        {lock && <Lock className="h-4 w-4" />}
        {label}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </>
  );

  if (webinar.paymentFormUrl) {
    return (
      <a href={webinar.paymentFormUrl} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <span className={cn("relative inline-flex flex-col items-center", size === "lg" && "w-full")}>
      <button type="button" onClick={() => setMissing(true)} className={cls}>
        {inner}
      </button>
      {missing && (
        <span className="mt-2 text-center text-xs font-medium text-rose-600">
          Payment link not set. Add NEXT_PUBLIC_CASHFREE_FORM_URL to .env.local.
        </span>
      )}
    </span>
  );
}

/* ---------- count-up number ---------- */

export function CountUp({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 1300);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {n}
      {suffix}
    </span>
  );
}

/** Red LIVE badge. */
export function LiveBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-[#e11d48] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white",
        className,
      )}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-80" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
      </span>
      Live
    </span>
  );
}
