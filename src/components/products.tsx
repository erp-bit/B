"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import type { ProductDTO } from "@/lib/data";
import SectionHeading from "./section-heading";
import { Reveal } from "./reveal";
import { IconBag, IconCheck, IconStar } from "./icons";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" role="img" aria-label={`Rated ${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <IconStar
          key={i}
          className={`h-3.5 w-3.5 ${i < Math.round(rating) ? "text-amber-400" : "text-slate-200"}`}
        />
      ))}
    </span>
  );
}

function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 170, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 170, damping: 18 });

  return (
    <motion.div
      style={{ rotateX, rotateY, transformPerspective: 1000, transformStyle: "preserve-3d" }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ProductCard({ p }: { p: ProductDTO }) {
  const [added, setAdded] = useState(false);

  const add = () => {
    setAdded(true);
    window.dispatchEvent(new CustomEvent("vitara:cart"));
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <TiltCard className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-[0_10px_40px_-18px_rgba(2,6,23,0.14)] transition-shadow duration-300 hover:shadow-[0_32px_70px_-28px_rgba(13,148,136,0.4)]">
      <div className={`relative aspect-square overflow-hidden bg-gradient-to-br ${p.accent}`}>
        {p.badge && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink-900 shadow-sm backdrop-blur">
            {p.badge}
          </span>
        )}
        <span className="absolute right-4 top-4 z-10 rounded-full bg-ink-900/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
          {p.category}
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between gap-2">
          <Stars rating={p.rating} />
          <span className="text-xs text-slate-400">{p.reviews.toLocaleString("en-US")} reviews</span>
        </div>
        <h3 className="font-heading text-lg font-bold leading-snug text-ink-900">{p.name}</h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-slate-500">{p.tagline}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-baseline gap-2">
            <span className="font-heading text-xl font-bold text-ink-900">${p.price.toFixed(2)}</span>
            {p.compareAtPrice ? (
              <span className="text-sm text-slate-400 line-through">${p.compareAtPrice.toFixed(2)}</span>
            ) : null}
          </div>
          <motion.button
            type="button"
            onClick={add}
            whileTap={{ scale: 0.9 }}
            aria-label={`Add ${p.name} to cart`}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white transition-colors duration-300 ${
              added ? "bg-teal-600" : "bg-ink-900 hover:bg-teal-700"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {added ? (
                <motion.span
                  key="added"
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center gap-1.5"
                >
                  <IconCheck className="h-4 w-4" /> Added
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center gap-1.5"
                >
                  <IconBag className="h-4 w-4" /> Add
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </TiltCard>
  );
}

export default function Products({ items }: { items: ProductDTO[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((i) => i.category)))],
    [items],
  );
  const [cat, setCat] = useState("All");
  const filtered = cat === "All" ? items : items.filter((i) => i.category === cat);

  return (
    <section id="products" aria-label="Product showcase" className="relative scroll-mt-24 overflow-hidden bg-white py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-teal-50/80 to-transparent"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="The dispensary"
          title={
            <>
              Bestsellers, <span className="text-gradient">vetted by pharmacists</span>
            </>
          }
          description="Every product is sourced from licensed manufacturers, batch-tested and reviewed by our clinical team before it ever reaches your cart."
        />

        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((c) => {
            const active = c === cat;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                aria-pressed={active}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active ? "text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-ink-900"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="product-filter-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-600 to-indigo-600"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{c}</span>
              </button>
            );
          })}
        </Reveal>

        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.article
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="h-full"
              >
                <ProductCard p={p} />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-12 text-center">
          <p className="text-sm text-slate-500">
            Looking for something specific?{" "}
            <a href="#faq" className="font-semibold text-teal-700 underline-offset-4 hover:underline">
              Chat with a pharmacist
            </a>{" "}
            — free, 7 days a week.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
