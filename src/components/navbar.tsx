"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { IconArrowRight, IconBag, IconMenu, IconX, LogoMark } from "./icons";

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "Products", href: "#products" },
  { label: "Benefits", href: "#benefits" },
  { label: "Reviews", href: "#reviews" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [cart, setCart] = useState(0);
  const barRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) {
      gsap.set(barRef.current, { scaleX: 1 });
      return;
    }
    gsap.fromTo(
      barRef.current,
      { scaleX: 0 },
      { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
    );
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onAdd = () => setCart((c) => c + 1);
    window.addEventListener("vitara:cart", onAdd);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("vitara:cart", onAdd);
    };
  }, []);

  const close = useCallback(() => setOpen(false), []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled || open
            ? "border-b border-white/60 bg-white/75 shadow-[0_10px_36px_rgba(2,6,23,0.07)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-[72px] md:px-8"
          aria-label="Main navigation"
        >
          <a href="#top" className="flex items-center gap-2.5" aria-label="Vitara home">
            <LogoMark className="h-8 w-8" />
            <span className="font-heading text-xl font-bold tracking-tight text-ink-900">Vitara</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-900/5 hover:text-ink-900"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label={cart > 0 ? `Cart, ${cart} item${cart === 1 ? "" : "s"}` : "Cart, empty"}
              className="relative hidden h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-700 transition hover:border-teal-300 hover:text-teal-700 sm:flex"
            >
              <IconBag className="h-[18px] w-[18px]" />
              <AnimatePresence>
                {cart > 0 && (
                  <motion.span
                    key={cart}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 18 }}
                    className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-indigo-500 px-1 text-[10px] font-bold text-white shadow"
                  >
                    {cart}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <a
              href="#pricing"
              className="hidden rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:text-ink-900 md:block"
            >
              Sign in
            </a>
            <motion.a
              href="#products"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              className="hidden items-center gap-1.5 rounded-full bg-ink-900 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition-colors hover:bg-teal-700 sm:inline-flex"
            >
              Shop now
              <IconArrowRight className="h-4 w-4" />
            </motion.a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-700 transition hover:border-teal-300 lg:hidden"
            >
              {open ? <IconX className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
        <div className="h-[2px] w-full" aria-hidden="true">
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-teal-500 via-cyan-500 to-indigo-500"
          />
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="border-b border-slate-100 bg-white/92 backdrop-blur-xl lg:hidden"
          >
            <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
              {LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.045 * i }}
                >
                  <a
                    href={link.href}
                    onClick={close}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-slate-700 transition hover:bg-teal-50 hover:text-teal-800"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <li className="mt-2 flex gap-3 px-1 pb-2">
                <a
                  href="#products"
                  onClick={close}
                  className="flex-1 rounded-full bg-ink-900 py-3 text-center text-sm font-semibold text-white"
                >
                  Shop now
                </a>
                <a
                  href="#pricing"
                  onClick={close}
                  className="flex-1 rounded-full border border-slate-200 bg-white py-3 text-center text-sm font-semibold text-slate-700"
                >
                  Sign in
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
