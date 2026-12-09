"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type StatProps = {
  value: number;
  label: string;
  decimals?: number;
  prefix?: string;
  suffix?: string;
};

function format(value: number, decimals: number): string {
  return decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString("en-US");
}

export default function Stat({ value, label, decimals = 0, prefix = "", suffix = "" }: StatProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const numRef = useRef<HTMLSpanElement | null>(null);

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      const num = numRef.current;
      if (!wrap || !num) return;
      if (prefersReducedMotion()) {
        num.textContent = prefix + format(value, decimals) + suffix;
        return;
      }
      gsap.fromTo(
        wrap,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: wrap, start: "top 92%" },
        },
      );
      const state = { v: 0 };
      gsap.to(state, {
        v: value,
        duration: 1.9,
        ease: "power2.out",
        scrollTrigger: { trigger: wrap, start: "top 92%" },
        onUpdate: () => {
          num.textContent = prefix + format(state.v, decimals) + suffix;
        },
      });
    },
    { scope: wrapRef },
  );

  return (
    <div ref={wrapRef} className="flex flex-col items-center gap-1.5 text-center">
      <span ref={numRef} className="font-heading text-3xl font-bold tracking-tight text-ink-900 md:text-4xl">
        {prefix}0{suffix}
      </span>
      <span className="text-sm font-medium text-slate-500">{label}</span>
    </div>
  );
}
