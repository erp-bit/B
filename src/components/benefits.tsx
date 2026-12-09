"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./section-heading";
import { Reveal } from "./reveal";
import { IconArrowRight, IconCheck, IconSnow, IconTruck } from "./icons";

type Tab = "patients" | "hospitals";

const CONTENT: Record<
  Tab,
  {
    label: string;
    image: string;
    alt: string;
    chipIcon: typeof IconTruck;
    chip: string;
    title: React.ReactNode;
    desc: string;
    points: string[];
    stats: { value: string; label: string }[];
    cta: string;
    href: string;
  }
> = {
  patients: {
    label: "For patients",
    image: "/images/lifestyle/patient.jpg",
    alt: "A senior patient reviewing her medication with a pharmacist at the counter",
    chipIcon: IconTruck,
    chip: "Next delivery · Tomorrow, 9–11 AM",
    title: (
      <>
        Care that <span className="text-gradient">revolves around you</span>
      </>
    ),
    desc: "Skip the queue, the paperwork and the waiting room. Your medicine arrives before you think to ask for it.",
    points: [
      "Same-day delivery in 40+ metro cities",
      "Auto-refills, so you never miss a dose",
      "Free pharmacist chat, 7 days a week",
      "Insurance & HSA/FSA billed directly",
    ],
    stats: [
      { value: "4.9/5", label: "patient rating" },
      { value: "1.2M+", label: "orders a year" },
      { value: "40+", label: "same-day cities" },
    ],
    cta: "Shop for yourself",
    href: "#products",
  },
  hospitals: {
    label: "For hospitals",
    image: "/images/lifestyle/hospital.jpg",
    alt: "Bright, modern hospital waiting room with comfortable seating",
    chipIcon: IconSnow,
    chip: "Pallet #A-221 · 4.2°C stable for 26h",
    title: (
      <>
        Procurement, <span className="text-gradient">minus the paperwork</span>
      </>
    ),
    desc: "Give every ward one dashboard, one invoice and one partner — with cold-chain proof on every pallet.",
    points: [
      "Bulk pricing up to 30% below list",
      "One dashboard for every ward & supplier",
      "Cold-chain telemetry on every shipment",
      "API + EHR integrations with a 99.9% SLA",
    ],
    stats: [
      { value: "2,400+", label: "hospitals served" },
      { value: "−92%", label: "stockouts in Q1" },
      { value: "48h", label: "average onboarding" },
    ],
    cta: "Book a demo",
    href: "#cta",
  },
};

export default function Benefits() {
  const [tab, setTab] = useState<Tab>("patients");
  const active = CONTENT[tab];

  return (
    <section id="benefits" aria-label="Benefits" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Two worlds, one standard"
          title={
            <>
              Built for <span className="text-gradient">patients</span>. Built for{" "}
              <span className="text-gradient">hospitals</span>.
            </>
          }
          description="Whether it's a single prescription at home or a thousand SKUs across a hospital network, the standard never changes."
        />

        {/* segmented control */}
        <Reveal className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Choose audience"
            className="relative flex rounded-full border border-slate-200 bg-white p-1.5 shadow-sm"
          >
            {(Object.keys(CONTENT) as Tab[]).map((key) => (
              <button
                key={key}
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors md:px-7 ${
                  tab === key ? "text-white" : "text-slate-600 hover:text-ink-900"
                }`}
              >
                {tab === key && (
                  <motion.span
                    layoutId="benefit-pill"
                    className="absolute inset-0 rounded-full bg-ink-900"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{CONTENT[key].label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* image side */}
          <Reveal className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="relative overflow-hidden rounded-[2rem] border border-white/60 shadow-[0_36px_80px_-32px_rgba(2,6,23,0.35)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={active.image}
                  alt={active.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/35 via-transparent to-transparent" aria-hidden="true" />
                <motion.div
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="glass absolute bottom-5 left-5 right-5 flex animate-float items-center gap-3 rounded-2xl px-4 py-3 sm:right-auto"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-500/15 text-teal-700">
                    <active.chipIcon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold text-ink-900">{active.chip}</span>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </Reveal>

          {/* copy side */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -22 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <h3 className="font-heading text-3xl font-bold leading-tight tracking-tight text-ink-900 md:text-4xl">
                  {active.title}
                </h3>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 md:text-lg">{active.desc}</p>
                <ul className="mt-7 space-y-3.5">
                  {active.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-indigo-500 text-white">
                        <IconCheck className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-[15px] font-medium text-slate-700">{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  {active.stats.map((s) => (
                    <div key={s.label} className="rounded-2xl border border-slate-200/80 bg-white px-4 py-3">
                      <p className="font-heading text-lg font-bold text-ink-900">{s.value}</p>
                      <p className="text-xs font-medium text-slate-500">{s.label}</p>
                    </div>
                  ))}
                </div>
                <motion.a
                  href={active.href}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="group mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-600/25 transition-shadow hover:shadow-xl hover:shadow-indigo-600/30"
                >
                  {active.cta}
                  <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
