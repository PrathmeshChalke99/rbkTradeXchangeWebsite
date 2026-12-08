"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { Section, Heading } from "@/components/pages/section";

/** Crops a region of the real platform capture (fractions of the 1272x941 image). */
function Crop({
  x,
  y,
  w,
  h,
  alt,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  alt: string;
}) {
  const ratio = (w * 1272) / (h * 941);
  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl bg-white"
      style={{ aspectRatio: String(ratio) }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/quote.png"
        alt={alt}
        loading="lazy"
        className="absolute max-w-none"
        style={{
          width: `${100 / w}%`,
          left: `${-(x / w) * 100}%`,
          top: `${-(y / h) * 100}%`,
        }}
      />
    </div>
  );
}

const quoteFields = [
  "Transaction ID, issuing bank and quote validity",
  "Transaction amount, currency, applicant and beneficiary",
  "Total quote amount, shown up front",
  "Benchmark rate and discounting interest",
  "Nomination, confirmation and other charges",
  "Minimum transaction charges and valid-till date",
];

export function QuotationDetail() {
  const reduce = useReducedMotion();
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { delay: d, duration: 0.6 },
  });
  return (
    <Section>
      <Heading
        center={false}
        eyebrow="In the dashboard"
        title="From active quotes to the full breakdown"
        text="Every lender response lands in your dashboard. Open one to see exactly what it costs, then accept or reject."
      />
      <div className="grid items-start gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div {...fade(0)} className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-brand-blue">
            1. Active quotations
          </p>
          <div className="rounded-3xl border border-brand-line bg-gradient-to-br from-[#f3f8ff] to-white p-3 shadow-lift">
            <Crop
              x={0.095}
              y={0.285}
              w={0.39}
              h={0.54}
              alt="Active lender quotes with quote amount, valid-till date and Accept or Reject buttons"
            />
          </div>
          <p className="text-sm text-brand-slate">
            See each lender&apos;s quote amount and validity at a glance, with
            Accept and Reject on the card.
          </p>
        </motion.div>
        <motion.div {...fade(0.15)} className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-brand-blue">
            2. Quote detail
          </p>
          <div className="rounded-3xl border border-brand-line bg-gradient-to-br from-[#f3f8ff] to-white p-3 shadow-lift">
            <Crop
              x={0.445}
              y={0.13}
              w={0.5}
              h={0.78}
              alt="Quote detail with total quote amount, benchmark, discounting interest and charges"
            />
          </div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {quoteFields.map((f) => (
              <li
                key={f}
                className="flex items-start gap-2 text-[13px] font-medium text-brand-ink"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-brand-blue/10 text-brand-blue">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Section>
  );
}
