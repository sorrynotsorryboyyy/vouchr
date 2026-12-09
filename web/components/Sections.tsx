import type { Dictionary } from "@/dictionaries/fr";
import { Mascot } from "./Mascot";

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-lg text-muted">{subtitle}</p>}
    </div>
  );
}

const STEP_POSES = ["wave", "sit", "jump"] as const;

export function HowItWorks({ dict }: { dict: Dictionary }) {
  return (
    <section id="how" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle title={dict.how.title} subtitle={dict.how.subtitle} />
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {dict.how.steps.map((step, i) => (
            <li key={step.title} className="card relative rounded-3xl border-2 border-border bg-surface p-6 pt-8">
              <span className="absolute -top-4 left-6 grid h-9 w-9 place-items-center rounded-full bg-accent font-display font-bold text-accent-fg">
                {i + 1}
              </span>
              <Mascot pose={STEP_POSES[i % 3]} className="mx-auto h-24 w-24" />
              <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const THEME_COLORS = ["#ffd166", "#8fd3ff", "#ffb3c7", "#b8f2c9", "#d7c6ff", "#ffc8a2"];

export function Themes({ dict }: { dict: Dictionary }) {
  return (
    <section className="bg-surface-2/60 py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionTitle title={dict.themes.title} subtitle={dict.themes.subtitle} />
        <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
          {dict.themes.list.map((t, i) => (
            <li
              key={t}
              className="rounded-full px-4 py-2 font-display font-semibold text-[var(--ink)]"
              style={{ background: THEME_COLORS[i % THEME_COLORS.length] }}
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const FEATURE_ICONS = ["🎯", "🤫", "🛡️", "📈"];

export function Features({ dict }: { dict: Dictionary }) {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle title={dict.features.title} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dict.features.list.map((f, i) => (
            <div key={f.title} className="card rounded-3xl border-2 border-border bg-surface p-6">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-2xl" aria-hidden="true">
                {FEATURE_ICONS[i % FEATURE_ICONS.length]}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-muted">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ dict }: { dict: Dictionary }) {
  return (
    <section id="faq" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionTitle title={dict.faq.title} />
        <div className="mt-10 space-y-3">
          {dict.faq.list.map((item) => (
            <details key={item.q} className="card group rounded-2xl border-2 border-border bg-surface p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold">
                {item.q}
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand transition group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
