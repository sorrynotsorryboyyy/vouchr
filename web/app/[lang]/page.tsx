import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks, Themes, Features, Faq } from "@/components/Sections";
import { WaitlistForm } from "@/components/WaitlistForm";
import { Footer } from "@/components/Footer";
import { NetworkStats } from "@/components/NetworkStats";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <Header dict={dict} lang={lang} />
      <main>
        <Hero dict={dict} lang={lang} />
        <HowItWorks dict={dict} />
        <Themes dict={dict} />
        <Features dict={dict} />
        <section id="waitlist" className="scroll-mt-20 bg-surface-2/60 py-20">
          <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{dict.waitlist.title}</h2>
              <p className="mt-3 text-lg text-muted">{dict.waitlist.subtitle}</p>
              <NetworkStats dict={dict} lang={lang} className="mt-4 justify-center" />
            </div>
            <div className="mt-10">
              <WaitlistForm dict={dict} lang={lang} />
            </div>
          </div>
        </section>
        <Faq dict={dict} />
      </main>
      <Footer dict={dict} lang={lang} />
    </>
  );
}
