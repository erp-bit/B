"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./reveal";
import { IconArrowRight, IconCheck, IconLock, IconSparkle } from "./icons";

export default function Cta() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setDone(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <section id="cta" aria-label="Get started" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="noise relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-teal-600 via-cyan-700 to-indigo-700 px-6 py-16 text-center text-white shadow-[0_50px_110px_-40px_rgba(49,46,129,0.6)] md:px-16 md:py-24">
            <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 animate-blob rounded-full bg-white/15 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-28 -right-20 h-96 w-96 animate-blob-late rounded-full bg-teal-300/20 blur-3xl" aria-hidden="true" />

            <div className="relative">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-teal-100 backdrop-blur">
                <IconSparkle className="h-3.5 w-3.5" />
                Join 1.2M members
              </p>
              <h2 className="mx-auto mt-6 max-w-2xl font-heading text-3xl font-bold leading-[1.1] tracking-tight md:text-5xl">
                Feel the difference of <span className="text-teal-200">real pharmacy care</span>.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-teal-50/90 md:text-lg">
                Same-day delivery, pharmacist-checked orders and auto-refills — starting with your very first
                order. Free to join, no card required.
              </p>

              <div className="mx-auto mt-9 max-w-md">
                <AnimatePresence mode="wait" initial={false}>
                  {done ? (
                    <motion.div
                      key="done"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex items-center justify-center gap-3 rounded-full border border-white/30 bg-white/15 px-6 py-4 backdrop-blur"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-300 text-teal-900">
                        <IconCheck className="h-4 w-4" />
                      </span>
                      <p className="text-sm font-semibold md:text-base">
                        You're in! Check your inbox — your welcome kit is on its way.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      exit={{ scale: 0.95, opacity: 0 }}
                      onSubmit={submit}
                      noValidate
                      className="flex flex-col gap-3 sm:flex-row sm:rounded-full sm:border sm:border-white/30 sm:bg-white/10 sm:p-1.5 sm:backdrop-blur"
                    >
                      <label htmlFor="cta-email" className="sr-only">
                        Email address
                      </label>
                      <input
                        id="cta-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setError(false);
                        }}
                        placeholder="Enter your email"
                        className={`w-full flex-1 rounded-full border bg-white px-5 py-3.5 text-sm text-ink-900 placeholder:text-slate-400 focus:outline-none sm:border-transparent ${
                          error ? "border-2 border-rose-300" : "border-transparent"
                        }`}
                      />
                      <motion.button
                        type="submit"
                        whileTap={{ scale: 0.95 }}
                        className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-indigo-700 shadow-lg transition-colors hover:bg-teal-50"
                      >
                        Get started free
                        <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
                {error && !done && (
                  <p className="mt-3 text-sm font-medium text-rose-200">Please enter a valid email address.</p>
                )}
              </div>

              <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-teal-100/90">
                <li className="inline-flex items-center gap-1.5">
                  <IconLock className="h-3.5 w-3.5" /> HIPAA compliant
                </li>
                <li>Free to join</li>
                <li>No card required</li>
                <li>Cancel anytime</li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
