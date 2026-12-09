import { LogoMark, IconArrowUp, IconInstagram, IconLinkedIn, IconXSocial, IconYoutube } from "./icons";

const COLUMNS: { heading: string; links: string[] }[] = [
  { heading: "Product", links: ["Shop all", "Subscriptions", "For hospitals", "Mobile app", "Gift cards"] },
  { heading: "Company", links: ["About us", "Careers", "Press", "Sustainability", "Contact"] },
  { heading: "Resources", links: ["Help center", "Pharmacist blog", "Insurance guide", "API docs", "System status"] },
  { heading: "Legal", links: ["Privacy", "Terms", "HIPAA notice", "Pharmacy licenses", "Accessibility"] },
];

const SOCIALS = [
  { label: "Vitara on X", Icon: IconXSocial },
  { label: "Vitara on LinkedIn", Icon: IconLinkedIn },
  { label: "Vitara on Instagram", Icon: IconInstagram },
  { label: "Vitara on YouTube", Icon: IconYoutube },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-900/5 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5" aria-label="Vitara home">
              <LogoMark className="h-9 w-9" />
              <span className="font-heading text-2xl font-bold tracking-tight text-ink-900">Vitara</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
              The modern pharmacy for patients and hospitals — licensed, cold-chain safe and delivered with
              care, every single time.
            </p>
            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#top"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
            <ul className="mt-7 flex flex-wrap gap-2">
              {["HIPAA compliant", "GDPR ready", "ISO 27001", "Licensed pharmacy"].map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-500"
                >
                  {chip}
                </li>
              ))}
            </ul>
          </div>

          <nav className="grid grid-cols-2 gap-8 sm:grid-cols-4" aria-label="Footer">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">{col.heading}</h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#top"
                        className="text-sm font-medium text-slate-600 transition-colors hover:text-teal-700"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-slate-100 pt-8 sm:flex-row">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Vitara Health Inc. All rights reserved. Not medical advice — always
            consult your physician.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-teal-300 hover:text-teal-700"
          >
            Back to top
            <IconArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
