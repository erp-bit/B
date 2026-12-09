import { Stagger } from "./reveal";
import SectionHeading from "./section-heading";
import { IconBolt, IconBuilding, IconCard, IconCheck, IconRefresh, IconShield, IconSnow } from "./icons";

const STEPS = [
  { label: "Order placed", time: "Today · 9:41 AM", done: true },
  { label: "Reviewed by a licensed pharmacist", time: "Today · 9:43 AM", done: true },
  { label: "Cold-packed & dispatched", time: "Today · 11:05 AM", done: true },
  { label: "Out for delivery", time: "Today · 1:02 PM", done: false },
];

const CARDS = [
  {
    icon: IconBolt,
    title: "Same-day delivery",
    text: "Order by 2 PM and it's at your door by 6 PM in 40+ metro areas — tracked live, every step.",
    tint: "bg-amber-50 text-amber-600",
  },
  {
    icon: IconSnow,
    title: "Cold-chain guaranteed",
    text: "2–8°C products ship in validated insulated packaging with live temperature telemetry on every parcel.",
    tint: "bg-cyan-50 text-cyan-600",
  },
  {
    icon: IconRefresh,
    title: "Auto-refills on autopilot",
    text: "Set it once — we restock, remind you, and deliver before you ever run out of what matters.",
    tint: "bg-teal-50 text-teal-600",
  },
  {
    icon: IconCard,
    title: "Insurance & HSA ready",
    text: "We bill most major insurers directly and accept HSA/FSA cards right at checkout.",
    tint: "bg-indigo-50 text-indigo-600",
  },
  {
    icon: IconBuilding,
    title: "Hospital-grade procurement",
    text: "Bulk pricing, consolidated invoicing and a clean API your IT team will actually enjoy.",
    tint: "bg-violet-50 text-violet-600",
  },
];

export default function Features() {
  return (
    <section id="features" aria-label="Features" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Why Vitara"
          title={
            <>
              Everything a modern pharmacy <span className="text-gradient">should be</span> — and more
            </>
          }
          description="We rebuilt every step of the pharmacy experience around three things: speed, safety and delight."
        />

        <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* large feature card with live order mock */}
          <article
            data-reveal
            className="card-lift group relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-8 md:p-10 lg:col-span-2 lg:row-span-2"
          >
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-teal-200/50 to-indigo-200/50 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              aria-hidden="true"
            />
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
              <IconShield className="h-6 w-6" />
            </span>
            <h3 className="mt-6 font-heading text-2xl font-bold text-ink-900 md:text-3xl">
              Every order, pharmacist-verified
            </h3>
            <p className="mt-3 max-w-md leading-relaxed text-slate-600">
              No order leaves our pharmacy without a licensed pharmacist reviewing dosage, interactions and
              allergies. Safety isn't a checkbox — it's the whole workflow.
            </p>

            <div className="mt-8 max-w-md animate-float-slow rounded-2xl border border-slate-100 bg-white/90 p-5 shadow-[0_18px_44px_-22px_rgba(2,6,23,0.2)]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-bold text-ink-900">Order #VT-24815</p>
                <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-bold text-teal-700">
                  <IconCheck className="h-3 w-3" /> Pharmacist verified
                </span>
              </div>
              <ol className="mt-4 space-y-3">
                {STEPS.map((step) => (
                  <li key={step.label} className="flex items-center gap-3">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        step.done ? "bg-teal-500 text-white" : "border-2 border-dashed border-indigo-300 text-transparent"
                      }`}
                    >
                      <IconCheck className="h-3.5 w-3.5" />
                    </span>
                    <span className={`text-sm font-medium ${step.done ? "text-ink-900" : "text-slate-500"}`}>
                      {step.label}
                    </span>
                    <span className="ml-auto text-xs text-slate-400">{step.time}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-teal-500 to-indigo-500" />
              </div>
            </div>
          </article>

          {CARDS.map((card) => (
            <article
              key={card.title}
              data-reveal
              className="card-lift rounded-[2rem] border border-slate-200/80 bg-white p-7 md:p-8"
            >
              <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${card.tint}`}>
                <card.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold text-ink-900">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.text}</p>
            </article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
