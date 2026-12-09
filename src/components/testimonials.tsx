"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { TestimonialDTO } from "@/lib/data";
import SectionHeading from "./section-heading";
import { Reveal } from "./reveal";
import { IconArrowLeft, IconArrowRight, IconQuote, IconStar } from "./icons";
import { prefersReducedMotion } from "@/lib/gsap";

export default function Testimonials({ items }: { items: TestimonialDTO[] }) {
  const count = items.length;
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setIndex((i) => (i + d + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (prefersReducedMotion() || count < 2) return;
    const t = window.setInterval(() => go(1), 6500);
    return () => window.clearInterval(t);
  }, [go, count]);

  if (count === 0) return null;
  const current = items[index];

  return (
    <section id="reviews" aria-label="Testimonials" className="relative scroll-mt-24 overflow-hidden bg-white py-24 md:py-32">
      <div
        className="pointer-events-none absolute -left-40 top-1/4 h-[420px] w-[420px] rounded-full bg-indigo-100/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-teal-100/70 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Loved worldwide"
          title={
            <>
              Don't take <span className="text-gradient">our</span> word for it
            </>
          }
          description="From ward managers to worried caregivers — here's what the Vitara community says."
        />

        <Reveal className="mx-auto mt-14 max-w-4xl">
          <div
            className="relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/80 p-8 shadow-[0_24px_60px_-30px_rgba(2,6,23,0.18)] md:p-12"
            role="region"
            aria-roledescription="carousel"
            aria-label="Customer testimonials"
          >
            <IconQuote className="absolute -right-3 -top-3 h-28 w-28 text-teal-100" />
            <div className="min-h-[240px] md:min-h-[210px]">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={current.id}
                  initial={{ opacity: 0, x: dir * 70, filter: "blur(6px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, x: dir * -70, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                >
                  <div className="flex items-center gap-1" aria-label={`Rated ${current.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <IconStar
                        key={i}
                        className={`h-4 w-4 ${i < Math.round(current.rating) ? "text-amber-400" : "text-slate-200"}`}
                      />
                    ))}
                  </div>
                  <blockquote className="mt-5 font-heading text-xl font-semibold leading-relaxed text-ink-900 md:text-2xl">
                    “{current.quote}”
                  </blockquote>
                  <figcaption className="mt-7 flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={current.avatar}
                      alt={`Portrait of ${current.name}`}
                      loading="lazy"
                      decoding="async"
                      className="h-12 w-12 rounded-full border-2 border-white object-cover shadow"
                    />
                    <div>
                      <p className="font-heading text-sm font-bold text-ink-900">{current.name}</p>
                      <p className="text-sm text-slate-500">
                        {current.role}
                        {current.organization ? ` · ${current.organization}` : ""}
                      </p>
                    </div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
              <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
                {items.map((t, i) => (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Show testimonial from ${t.name}`}
                    onClick={() => {
                      setDir(i > index ? 1 : -1);
                      setIndex(i);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === index ? "w-7 bg-gradient-to-r from-teal-500 to-indigo-500" : "w-2 bg-slate-200 hover:bg-slate-300"
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2.5">
                <motion.button
                  type="button"
                  onClick={() => go(-1)}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Previous testimonial"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-teal-300 hover:text-teal-700"
                >
                  <IconArrowLeft className="h-[18px] w-[18px]" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => go(1)}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Next testimonial"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-ink-900 text-white transition hover:bg-teal-700"
                >
                  <IconArrowRight className="h-[18px] w-[18px]" />
                </motion.button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
