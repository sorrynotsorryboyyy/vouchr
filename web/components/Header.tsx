import Link from "next/link";
import type { Dictionary } from "@/dictionaries/fr";
import type { Locale } from "@/lib/i18n";
import { Logo } from "./Logo";
import { LangSwitch } from "./LangSwitch";

export function Header({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  return (
    <header className="sticky top-0 z-20 border-b border-border/60 bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={`/${lang}`} aria-label="Vouchr">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted md:flex">
          <a href="#how" className="hover:text-fg">{dict.nav.how}</a>
          <a href="#pricing" className="hover:text-fg">{dict.nav.pricing}</a>
          <a href="#faq" className="hover:text-fg">{dict.nav.faq}</a>
        </nav>
        <div className="flex items-center gap-3">
          <LangSwitch lang={lang} label={dict.footer.language} />
          <a
            href="#waitlist"
            className="btn btn-primary px-4 py-2 text-sm"
          >
            {dict.nav.cta}
          </a>
        </div>
      </div>
    </header>
  );
}
