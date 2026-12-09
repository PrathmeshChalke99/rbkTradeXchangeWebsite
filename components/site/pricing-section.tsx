"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { SIGNUP_URL } from "@/lib/platform-assets";
import { cn } from "@/lib/utils";

type Billing = "half" | "year";

const plans = [
  {
    name: "Basic",
    description:
      "Manual, cloud-based trade documentation with ready document formats.",
    price: { half: 9000, year: 12000 },
    features: [
      ["Create import and export trades", true],
      ["Standard trade document formats", true],
      ["Create documents manually from templates", true],
      ["Upload and store documents securely in the cloud", true],
      ["AI document generation", false],
      ["TradeMind AI discrepancy check", false],
    ],
    popular: false,
  },
  {
    name: "Enterprise",
    description: "AI-enabled trade documentation for all non-LC trades.",
    price: { half: 18000, year: 24000 },
    features: [
      ["Everything in Basic", true],
      ["Upload your PO and AI drafts the rest of the trade documents", true],
      ["Review and edit every AI-generated document", true],
      ["TradeMind AI cross-checks documents and flags discrepancies", true],
      ["Hours of documentation work cut to minutes", true],
      ["AI documentation for LC trades", false],
    ],
    popular: true,
  },
  {
    name: "Enterprise Plus",
    description:
      "AI-enabled documentation for every kind of trade, including LC-based trades.",
    price: { half: 42000, year: 48000 },
    features: [
      ["Everything in Enterprise", true],
      ["AI documentation for LC-based trades", true],
      ["TradeMind AI checks documents against LC terms", true],
      ["Catch LC discrepancies before presentation to the bank", true],
      ["One plan for open-account and advance and LC trades", true],
    ],
    popular: false,
  },
] as const;

const tabs: { id: Billing; label: string }[] = [
  { id: "half", label: "Half yearly" },
  { id: "year", label: "Yearly" },
];

export function PricingSection() {
  const [billing, setBilling] = useState<Billing>("half");

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-brand-paper py-14 sm:py-20"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Plans"
          title={
            <>
              Choose the plan that{" "}
              <span className="gradient-text">fits your trade</span>
            </>
          }
          description="Every plan includes the Trade Management portal. Pick the documentation plan that matches your trades."
        />

        <div className="mt-8 flex justify-center">
          <div
            role="radiogroup"
            aria-label="Billing period"
            className="inline-flex rounded-xl border border-brand-line bg-white p-1 shadow-soft"
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                role="radio"
                aria-checked={billing === t.id}
                onClick={() => setBilling(t.id)}
                className={cn(
                  "relative rounded-lg px-5 py-2 text-sm font-medium transition-colors",
                  billing === t.id
                    ? "text-white"
                    : "text-brand-slate hover:text-brand-ink",
                )}
              >
                {billing === t.id && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 rounded-lg bg-brand-navy"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={cn(
                "relative flex flex-col rounded-3xl bg-white p-6 transition duration-300 hover:-translate-y-1 sm:p-7",
                plan.popular
                  ? "border-2 border-brand-blue shadow-lift"
                  : "border border-brand-line shadow-soft hover:shadow-lift",
              )}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#f2b01e] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#022350]">
                  Most popular
                </span>
              )}
              <p className="font-mono text-[11px] uppercase tracking-wider text-brand-slate">
                Plan {i + 1}
              </p>
              <h3 className="mt-2 font-heading text-2xl font-semibold text-brand-ink">
                {plan.name}
              </h3>
              <p className="mt-2 min-h-[2.75rem] text-sm text-brand-slate">
                {plan.description}
              </p>

              <div className="mt-5 border-t border-brand-line pt-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={billing}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="kbd-num font-heading text-4xl font-semibold tracking-tight text-brand-ink">
                      ₹{plan.price[billing].toLocaleString("en-IN")}
                    </span>
                    <p className="mt-1 text-xs text-brand-slate">
                      per subscription
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <ul className="mt-5 flex-1 space-y-3 border-t border-brand-line pt-5">
                {plan.features.map(([label, on]) => (
                  <li key={label} className="flex items-start gap-2.5">
                    {on ? (
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                    )}
                    <span
                      className={cn(
                        "text-sm",
                        on ? "text-brand-ink" : "text-brand-slate/60",
                      )}
                    >
                      {label}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={SIGNUP_URL}
                className={cn(
                  "mt-7 w-full",
                  plan.popular ? "btn-primary" : "btn-secondary",
                )}
              >
                Choose {plan.name}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>  
  );
}
