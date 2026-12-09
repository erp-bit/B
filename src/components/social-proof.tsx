import { Reveal } from "./reveal";
import Stat from "./stat";
import { IconCross } from "./icons";

const LOGOS = [
  "Meridian Health",
  "Helios Group",
  "St. Anna Klinik",
  "CityCare Network",
  "NovaClinic",
  "CarePoint",
  "Aurora Medical",
  "BlueRiver Health",
];

export default function SocialProof() {
  return (
    <section aria-label="Social proof" className="relative border-y border-slate-900/5 bg-white/70 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500 md:text-sm">
            Trusted by <span className="text-teal-700">2,400+ hospitals</span> and{" "}
            <span className="text-indigo-600">1.2M patients</span> in 40+ cities
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-9 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {[...LOGOS, ...LOGOS].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="flex items-center gap-2.5 whitespace-nowrap px-9 font-heading text-lg font-semibold text-slate-400 transition-colors hover:text-slate-700"
              >
                <IconCross className="h-4 w-4 text-teal-500/70" />
                {name}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          <Stat value={1.2} decimals={1} suffix="M+" label="Orders delivered" />
          <Stat value={2400} suffix="+" label="Partner hospitals" />
          <Stat value={99.98} decimals={2} suffix="%" label="Order accuracy" />
          <Stat value={4.9} decimals={1} suffix="/5" label="Average rating" />
        </div>
      </div>
    </section>
  );
}
