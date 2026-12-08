"use client";

/** Small animated accents reused across home sections (Motion / framer-motion). */
import { motion, useReducedMotion } from "framer-motion";
import { Ship } from "lucide-react";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/** Coral→blue bar that sweeps in under a section heading. */
export function HeadingBar({ center, dark }: { center?: boolean; dark?: boolean }) {
  return (
    <motion.span
      aria-hidden
      className={cn(
        "mt-4 block h-1 rounded-full bg-gradient-to-r from-[#FA7F63] to-brand-blue",
        dark && "to-brand-sky",
        center && "mx-auto",
      )}
      initial={{ width: 0 }}
      whileInView={{ width: 72 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay: 0.25, ease }}
    />
  );
}

/** Horizontal route line that draws itself, with a ship sailing along it. */
export function RouteLine({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={cn("absolute left-0 right-0 hidden h-px bg-brand-line md:block", className)} aria-hidden>
      <motion.span
        className="absolute inset-y-0 left-0 block h-[2px] -translate-y-1/2 rounded-full bg-gradient-to-r from-[#FA7F63] to-brand-blue"
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, ease: "easeInOut" }}
      />
      {!reduce && (
        <motion.span
          className="absolute -top-3.5 flex h-7 w-7 items-center justify-center rounded-full bg-white text-brand-blue shadow-lift ring-1 ring-brand-line"
          animate={{ left: ["0%", "calc(100% - 1.75rem)"] }}
          transition={{ duration: 7, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
          <Ship className="h-3.5 w-3.5" />
        </motion.span>
      )}
    </span>
  );
}

/** Slow drifting colour blobs behind a band (decorative, never blocks clicks). */
export function BandGlow({ tone }: { tone: "white" | "paper" | "night" | "navy" }) {
  const reduce = useReducedMotion();
  const dark = tone === "night" || tone === "navy";
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <motion.span
        className={cn("absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl", dark ? "bg-brand-sky/15" : "bg-[#FA7F63]/10")}
        animate={reduce ? undefined : { x: [0, -50, 0], y: [0, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className={cn("absolute -bottom-28 -left-20 h-72 w-72 rounded-full blur-3xl", dark ? "bg-[#FA7F63]/10" : "bg-brand-blue/10")}
        animate={reduce ? undefined : { x: [0, 50, 0], y: [0, -26, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
