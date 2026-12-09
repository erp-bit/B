"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./section-heading";
import { Stagger } from "./reveal";
import { IconArrowRight, IconCheck } from "./icons";

type Plan = {
  name: string;
  blurb: string;
  monthly: number | null;
  yearlyNote: string;
  cta: string;
  href: string;
  popular?: boolean;
  features: string[];
};

const PLANS: Plan[] = [
  {
    name: "Essential",
    blurb: "For everyday wellness and one-off orders.",
    monthly: 0,
    yearlyNote: "Free forever",
    cta: "Start shopping",
    href: "#products",
    features: [
      "Free shipping on orders over $35",
      "Standard 2–3 day delivery",
      "Live order tracking & history",
      "1 saved delivery profile",
      "Community pharmacist Q&A",
    ],
  },
  {
    name: "Family Care+",
    blurb: "For families who never want to miss a dose.",
    monthly: 9,
    yearlyNote: "Billed yearly · save 20%",
    cta: "Get Family Care+",
    href: "#cta",
    popular: true,
    features: [
      "Free same-day delivery, always",
      "Auto-refill subscriptions",
      "2 private pharmacist consults / month",
      "Up to 5 family profiles",
      "10% off every single order",
    ],
  },
  {
    name: "Enterprise",
    blurb: "For hospitals, clinics and care networks.",
    monthly: null,
    yearlyNote: "Custom annual agreement",
    cta: "Talk to sales",
    href: "#cta",
    features: [
      "Bulk pricing up to 30% off list",
      "Cold-chain dashboard & REST API",
      "Dedicated account manager",
      "99.9% uptime SLA",
      "Staff onboarding & training",
    ],
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" aria-label="Pricing" className="relative scroll-mt-24 overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-r from-teal-100/60 via-cyan-100/50 to-indigo-100/60 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Simple pricing"
          title={
            <>
              Plans that scale from your <span className="text-gradient">nightstand</span> to your{" "}
              <span className="text-gradient">network</span>
            </>
          }
          description="Start free, upgrade when you need more. No hidden fees, cancel anytime."
        />

        {/* billing toggle */}
        <div className="mt-9 flex justify-center">
          <div className="relative flex items-center rounded-full border border-slate-200 bg-white p-1.5 shadow-sm" role="group" aria-label="Billing period">
            {(["Monthly", "Yearly"] as const).map((label) => {
              const active = (label === "Yearly") === yearly;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setYearly(label === "Yearly")}
                  aria-pressed={active}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                    active ? "text-white" : "text-slate-600 hover:text-ink-900"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="billing-pill"
                      className="absolute inset-0 rounded-full bg-ink-900"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">
                    {label}
                    {label === "Yearly" && <span className={active ? "ml-1.5 text-teal-300" : "ml-1.5 text-teal-600"}>−20%</span>}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <Stagger className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const price = plan.monthly === null ? null : yearly ? Math.round(plan.monthly * 0.8) : plan.monthly;
            const card = (
              <div
                className={`relative flex h-full flex-col rounded-[2rem] p-8 ${
                  plan.popular
                    ? "bg-white shadow-[0_40px_90px_-30px_rgba(79,70,229,0.45)]"
                    : "border border-slate-200/80 bg-white/80 backdrop-blur"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-teal-500 to-indigo-500 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white shadow-lg shadow-indigo-500/30">
                    Most popular
                  </span>
                )}
                <h3 className="font-heading text-xl font-bold text-ink-900">{plan.name}</h3>
                <p className="mt-1.5 text-sm text-slate-500">{plan.blurb}</p>
                <div className="mt-6 flex h-14 items-baseline gap-1.5">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={price === null ? "custom" : String(price) + String(yearly)}
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="font-heading text-5xl font-bold tracking-tight text-ink-900"
                    >
                      {price === null ? "Custom" : `$${price}`}
                    </motion.span>
                  </AnimatePresence>
                  {price !== null && (
                    <span className="text-sm font-medium text-slate-400">/ month</span>
                  )}
                </div>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-teal-700">{plan.yearlyNote}</p>
                <ul className="mt-7 flex-1 space-y-3.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full ${
                          plan.popular
                            ? "bg-gradient-to-br from-teal-500 to-indigo-500 text-white"
                            : "bg-teal-50 text-teal-700"
                        }`}
                      >
                        <IconCheck className="h-3 w-3" />
                      </span>
                      <span className="text-sm leading-relaxed text-slate-600">{f}</span>
                    </li>
                  ))}
                </ul>
                <motion.a
                  href={plan.href}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className={`group mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition ${
                    plan.popular
                      ? "bg-gradient-to-r from-teal-600 to-indigo-600 text-white shadow-lg shadow-teal-600/25 hover:shadow-xl hover:shadow-indigo-600/30"
                      : "border border-slate-200 bg-white text-ink-900 hover:border-teal-300 hover:bg-teal-50/50"
                  }`}
                >
                  {plan.cta}
                  <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.a>
              </div>
            );

            return (
              <div key={plan.name} data-reveal className={plan.popular ? "lg:-translate-y-3" : ""}>
                {plan.popular ? (
                  <div className="h-full rounded-[2rem] bg-gradient-to-b from-teal-400 via-cyan-400 to-indigo-500 p-[2px]">
                    {card}
                  </div>
                ) : (
                  card
                )}
              </div>
            );
          })}
        </Stagger>

        <p className="mt-10 text-center text-sm text-slate-500">
          All plans include pharmacist verification, batch traceability and our 30-day happiness guarantee.
        </p>
      </div>
    </section>
  );
}
