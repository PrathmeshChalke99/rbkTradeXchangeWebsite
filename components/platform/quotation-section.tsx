"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { Band, BandHeading } from "./blocks";
import { Reveal } from "@/components/pages/reveal";

const points = [
  "Lenders review your application independently",
  "Compare rate, tenure and terms side by side",
  "Accept or decline with no obligation",
  "Track every application in your dashboard",
];

export function QuotationSection() {
  const reduce = useReducedMotion();
  return (
    <Band tone="white" id="lender-quotations">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <BandHeading
            eyebrow="Lender quotations"
            title="Quotes side by side, decision in your hands."
            text="Participating lenders respond to your application with quotations. Compare them in one place and accept the one that fits."
          />
          <ul className="space-y-3">
            {points.map((p, i) => (
              <Reveal key={p} delay={i * 0.07}>
                <li className="flex items-center gap-3 text-sm font-medium text-brand-ink">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                    <Check className="h-4 w-4" />
                  </span>
                  {p}
                </li>
              </Reveal>
            ))}
          </ul>
          <Link href="/platform/lender-quotations" className="link-arrow mt-7">
            Explore lender quotations <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-[2rem] border border-brand-line bg-white shadow-lift"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/quote.png"
            alt="Lender quotations in the RBK TradeXchange dashboard: active quotes with Accept and Reject, and the quote detail with charges"
            loading="lazy"
            className="block h-auto w-full"
          />
        </motion.div>
      </div>
    </Band>
  );
}
