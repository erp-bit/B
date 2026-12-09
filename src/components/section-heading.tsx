import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
};

export default function SectionHeading({ eyebrow, title, description, align = "center" }: Props) {
  const centered = align === "center";
  return (
    <Reveal className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="inline-flex items-center gap-2 rounded-full border border-teal-200/70 bg-teal-50/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-teal-800">
        {eyebrow}
      </p>
      <h2 className="mt-5 font-heading text-3xl font-bold leading-[1.12] tracking-tight text-ink-900 md:text-[2.75rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">{description}</p>
      ) : null}
    </Reveal>
  );
}
