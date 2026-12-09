"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./section-heading";
import { Reveal } from "./reveal";
import { IconPlus } from "./icons";

const FAQS = [
  {
    q: "Is Vitara a licensed pharmacy?",
    a: "Yes. Vitara operates licensed pharmacies in every region we serve, and every single order is reviewed by a licensed pharmacist before it ships. Our license numbers are published in the footer and verifiable with your state board of pharmacy.",
  },
  {
    q: "Do you accept insurance, HSA and FSA?",
    a: "We do. At checkout you can add your insurance card and we'll bill most major providers directly — copays apply as usual. We also accept HSA and FSA cards for all eligible products, with an itemized receipt for reimbursement.",
  },
  {
    q: "How fast is delivery, really?",
    a: "In 40+ metro areas, order by 2 PM and your parcel arrives the same evening between 6–9 PM. Everywhere else, standard delivery is 2–3 business days and free over $35. Every parcel is tracked live from our shelf to your door.",
  },
  {
    q: "How do hospitals integrate Vitara?",
    a: "Through a REST API, pre-built EHR connectors (Epic, Oracle Health/Cerner), SSO/SAML and a procurement dashboard your team can use from day one. Typical onboarding takes 48 hours, including staff training and a pilot ward.",
  },
  {
    q: "How is the cold chain maintained?",
    a: "2–8°C products travel in validated insulated packaging with a live temperature logger inside. If a parcel ever drifts outside range, we flag it automatically, quarantine it, and reship at no cost — you'll see the full log in your order history.",
  },
  {
    q: "What is your return policy?",
    a: "Unopened over-the-counter products can be returned within 30 days for a full refund. Prescription medication can't be returned by law once dispensed, but if anything is wrong, our pharmacists will make it right — replacement, refund or escalation to your prescriber.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-label="Frequently asked questions" className="scroll-mt-24 bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHeading
              align="left"
              eyebrow="FAQ"
              title={
                <>
                  Answers, <span className="text-gradient">before you even ask</span>
                </>
              }
              description="Can't find what you're looking for? Our pharmacists answer in under 5 minutes, 7 days a week."
            />
            <Reveal delay={0.15} className="mt-8 hidden lg:block">
              <div className="card-lift rounded-[1.75rem] border border-slate-200/80 bg-gradient-to-br from-teal-50 to-indigo-50 p-7">
                <p className="font-heading text-lg font-bold text-ink-900">Still curious?</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Talk to a real pharmacist — no bots, no hold music. Average response time: 4 minutes.
                </p>
                <a
                  href="#cta"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
                >
                  Chat with a pharmacist
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="divide-y divide-slate-100 overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-[0_20px_50px_-30px_rgba(2,6,23,0.15)]">
              {FAQS.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-slate-50 md:px-8 md:py-6"
                    >
                      <span className="font-heading text-base font-bold text-ink-900 md:text-lg">{item.q}</span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen ? "bg-gradient-to-br from-teal-500 to-indigo-500 text-white" : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        <IconPlus className="h-4 w-4" />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${i}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-6 leading-relaxed text-slate-600 md:px-8">{item.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
