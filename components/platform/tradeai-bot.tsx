"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Hand } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * TradeAI mascot: floats gently, with a speech bubble whose hand waves hello.
 * Decorative, so it is hidden from assistive tech.
 */
export function TradeAIBot({
  className,
  greeting = "Hii! I’m TEXA",
  bubbleClassName = "-left-28 top-[14%]",
}: {
  className?: string;
  greeting?: string;
  bubbleClassName?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className={cn("pointer-events-none relative select-none", className)}>
      <span className="absolute inset-x-4 bottom-0 top-8 rounded-full bg-gradient-to-b from-[#dbe9ff] to-transparent blur-2xl" />
      <motion.img
        src="/images/home/tradeai-robot.gif"
        alt=""
        loading="lazy"
        className="relative h-full w-auto mix-blend-multiply"
        animate={reduce ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className={cn("absolute flex items-center gap-2 rounded-2xl rounded-br-sm border border-white bg-white px-3.5 py-2 shadow-lift", bubbleClassName)}
        initial={{ opacity: 0, scale: 0.7, y: 10 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <motion.span
          className="inline-flex origin-[70%_85%] text-[#ee8a2c]"
          animate={reduce ? undefined : { rotate: [0, 22, -12, 22, -8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1.4, ease: "easeInOut" }}
        >
          <Hand className="h-5 w-5" />
        </motion.span>
        <span className="text-[13px] font-semibold text-brand-ink">{greeting}</span>
      </motion.div>
    </div>
  );
}
