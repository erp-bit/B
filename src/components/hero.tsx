"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { IconArrowRight, IconShield } from "./icons";

const PARTICLES = [
  { cx: 150, cy: 288, r: 5 },
  { cx: 208, cy: 300, r: 4 },
  { cx: 180, cy: 336, r: 6 },
  { cx: 134, cy: 330, r: 3.5 },
  { cx: 232, cy: 334, r: 4.5 },
  { cx: 166, cy: 268, r: 3 },
  { cx: 214, cy: 356, r: 3 },
  { cx: 118, cy: 304, r: 3 },
  { cx: 244, cy: 306, r: 2.6 },
  { cx: 194, cy: 318, r: 2.8 },
];

/**
 * Signature moment: a large capsule starts OPEN at the top of the page and
 * seals shut as the visitor scrolls through the pinned hero.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const capWrapRef = useRef<HTMLDivElement | null>(null);
  const topRef = useRef<SVGGElement | null>(null);
  const botRef = useRef<SVGGElement | null>(null);
  const glowRef = useRef<SVGGElement | null>(null);
  const seamRef = useRef<SVGGElement | null>(null);
  const shineRef = useRef<SVGRectElement | null>(null);
  const captionRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLDivElement | null>(null);
  const blobRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      const top = topRef.current;
      const bot = botRef.current;
      const wrap = capWrapRef.current;
      const glow = glowRef.current;
      const seam = seamRef.current;
      const shine = shineRef.current;
      const text = textRef.current;
      const caption = captionRef.current;
      const hint = hintRef.current;
      const blob = blobRef.current;
      if (!top || !bot || !wrap || !glow || !seam || !shine || !text || !caption || !hint) return;

      if (prefersReducedMotion()) {
        gsap.set([top, bot], { y: 0, rotation: 0 });
        gsap.set(glow, { opacity: 0 });
        gsap.set(seam, { opacity: 1 });
        gsap.set(shine, { x: 620 });
        gsap.set(caption, { opacity: 0 });
        return;
      }

      const particles = el.querySelectorAll(".cap-particle");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(top, { y: -190, rotation: -16 }, { y: 0, rotation: 0, ease: "none" }, 0)
        .fromTo(bot, { y: 190, rotation: 16 }, { y: 0, rotation: 0, ease: "none" }, 0)
        .fromTo(wrap, { scale: 1, y: 0 }, { scale: 0.8, y: 26, ease: "none" }, 0)
        .fromTo(glow, { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.35, ease: "none" }, 0)
        .fromTo(
          particles,
          { opacity: 1, scale: 1, y: 0 },
          { opacity: 0, scale: 0.2, y: -48, ease: "none", stagger: 0.04 },
          0.04,
        )
        .fromTo(shine, { x: -340 }, { x: 540, ease: "none" }, 0.58)
        .fromTo(seam, { opacity: 0 }, { opacity: 1, ease: "none" }, 0.88)
        .fromTo(text, { y: 0, opacity: 1 }, { y: -84, opacity: 0, ease: "none" }, 0.36)
        .fromTo(caption, { y: 28, opacity: 0 }, { y: 0, opacity: 1, ease: "none" }, 0.72)
        .fromTo(hint, { opacity: 1 }, { opacity: 0, ease: "none" }, 0.02)
        .fromTo(blob, { y: -50 }, { y: 100, ease: "none" }, 0);
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="top" aria-label="Vitara introduction" className="relative h-[280vh] md:h-[320vh]">
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center overflow-hidden px-6">
        {/* ambient background */}
        <div ref={blobRef} className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-32 -top-32 h-[480px] w-[480px] animate-blob rounded-full bg-teal-300/40 blur-3xl" />
          <div className="absolute -right-40 top-1/3 h-[520px] w-[520px] animate-blob-late rounded-full bg-indigo-300/40 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-[380px] w-[380px] animate-blob rounded-full bg-cyan-200/60 blur-3xl" />
        </div>
        <div
          className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_62%_60%_at_50%_42%,black,transparent)]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-10 lg:flex-row lg:gap-16">
          {/* copy */}
          <div
            ref={textRef}
            className="flex max-w-xl flex-col items-center text-center lg:items-start lg:text-left"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-teal-50/80 px-4 py-1.5 text-xs font-bold text-teal-800 shadow-sm">
              <IconShield className="h-3.5 w-3.5" />
              Licensed pharmacy · Est. 2019
            </p>
            <h1 className="mt-6 font-heading text-[clamp(2.6rem,6.2vw,4.75rem)] font-bold leading-[1.04] tracking-tight text-ink-900">
              Medicine, <span className="text-gradient">sealed with care</span> — delivered to you.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-slate-600 md:text-lg">
              Vitara unites licensed pharmacists, hospital-grade cold-chain logistics and same-day delivery —
              for patients at home and hospitals at scale.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <motion.a
                href="#products"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-600 via-cyan-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-600/25 transition-shadow hover:shadow-xl hover:shadow-indigo-600/30"
              >
                Shop bestsellers
                <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>
              <motion.a
                href="#benefits"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-6 py-3.5 text-sm font-semibold text-ink-900 backdrop-blur transition-colors hover:border-teal-300 hover:bg-white"
              >
                Explore hospital plans
              </motion.a>
            </div>
          </div>

          {/* capsule */}
          <div ref={capWrapRef} className="relative shrink-0">
            <div className="animate-float">
              <svg
                viewBox="0 0 360 640"
                className="h-[38vh] w-auto drop-shadow-[0_44px_60px_rgba(79,70,229,0.28)] md:h-[46vh] lg:h-[58vh]"
                role="img"
                aria-label="A two-tone capsule that seals shut as you scroll"
              >
                <defs>
                  <linearGradient id="cap-top" x1="0" y1="0" x2="0.65" y2="1">
                    <stop offset="0" stopColor="#ccfbf1" />
                    <stop offset="0.55" stopColor="#5eead4" />
                    <stop offset="1" stopColor="#14b8a6" />
                  </linearGradient>
                  <linearGradient id="cap-bot" x1="0" y1="0" x2="0.65" y2="1">
                    <stop offset="0" stopColor="#c7d2fe" />
                    <stop offset="0.5" stopColor="#818cf8" />
                    <stop offset="1" stopColor="#4f46e5" />
                  </linearGradient>
                  <linearGradient id="cap-shine" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
                    <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.85" />
                    <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
                  </linearGradient>
                  <radialGradient id="cap-glow" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="0.4" stopColor="#a5f3fc" stopOpacity="0.85" />
                    <stop offset="1" stopColor="#67e8f9" stopOpacity="0" />
                  </radialGradient>
                  <clipPath id="cap-clip">
                    <rect x="90" y="70" width="180" height="500" rx="90" />
                  </clipPath>
                </defs>

                {/* glow + particles in the open gap */}
                <g ref={glowRef} style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}>
                  <ellipse cx="180" cy="320" rx="160" ry="130" fill="url(#cap-glow)" />
                  {PARTICLES.map((p, i) => (
                    <circle
                      key={i}
                      className="cap-particle"
                      cx={p.cx}
                      cy={p.cy}
                      r={p.r}
                      fill={i % 2 === 0 ? "#22d3ee" : "#a5b4fc"}
                    />
                  ))}
                </g>

                {/* top half */}
                <g
                  ref={topRef}
                  style={{
                    transformBox: "fill-box",
                    transformOrigin: "50% 100%",
                    transform: "translateY(-190px) rotate(-16deg)",
                  }}
                >
                  <path d="M90 320 L90 160 A90 90 0 0 1 270 160 L270 320 Z" fill="url(#cap-top)" />
                  <ellipse cx="138" cy="185" rx="24" ry="58" fill="#ffffff" opacity="0.5" transform="rotate(-16 138 185)" />
                </g>

                {/* bottom half */}
                <g
                  ref={botRef}
                  style={{
                    transformBox: "fill-box",
                    transformOrigin: "50% 0%",
                    transform: "translateY(190px) rotate(16deg)",
                  }}
                >
                  <path d="M90 320 L270 320 L270 480 A90 90 0 0 1 90 480 Z" fill="url(#cap-bot)" />
                  <ellipse cx="224" cy="442" rx="20" ry="50" fill="#ffffff" opacity="0.3" transform="rotate(16 224 442)" />
                </g>

                {/* seam that appears once closed */}
                <g ref={seamRef} style={{ opacity: 0 }}>
                  <rect x="90" y="318" width="180" height="4" fill="#0f172a" opacity="0.12" />
                </g>

                {/* shine sweep */}
                <g clipPath="url(#cap-clip)">
                  <g transform="skewX(-18)">
                    <rect
                      ref={shineRef}
                      x="-140"
                      y="30"
                      width="96"
                      height="580"
                      fill="url(#cap-shine)"
                      style={{ transform: "translateX(-340px)" }}
                    />
                  </g>
                </g>
              </svg>
            </div>
            <div
              className="absolute -bottom-8 left-1/2 h-10 w-3/4 -translate-x-1/2 rounded-full bg-indigo-500/25 blur-2xl"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* caption revealed once the capsule is sealed */}
        <div className="pointer-events-none absolute bottom-24 left-1/2 z-10 -translate-x-1/2 text-center">
          <div ref={captionRef} className="opacity-0">
            <p className="font-heading text-xl font-bold text-ink-900 md:text-2xl">Sealed with science.</p>
            <p className="mt-1.5 text-sm text-slate-500">One capsule. Complete care. Keep scrolling to explore.</p>
          </div>
        </div>

        {/* scroll hint */}
        <div className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2">
          <div ref={hintRef} className="flex flex-col items-center gap-2 text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-[0.24em]">Scroll to seal</span>
            <div className="flex h-9 w-6 items-start justify-center rounded-full border-2 border-slate-300 p-1">
              <div className="h-2 w-1 animate-scroll-dot rounded-full bg-teal-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
