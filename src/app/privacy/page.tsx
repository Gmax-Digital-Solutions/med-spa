import type { Metadata } from "next";
import { privacy } from "@/content/privacy";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

export const metadata: Metadata = { title: "Privacy", description: privacy.intro };

export default function PrivacyPage() {
  return (
    <>
      <main id="main">
        <section className="bg-mist">
          <Header />
          <div className="wrap py-[clamp(40px,5vw,72px)]">
            <h1 data-m="rise" data-d="150" className="max-w-[7.4em] text-page">
              {privacy.headline}
            </h1>
            <p data-m="fade" data-d="500" className="mt-7 max-w-[32em] text-lead">
              {privacy.intro}
            </p>
          </div>
        </section>
        <section className="wrap py-[clamp(40px,5vw,72px)]">
          {privacy.sections.map((s) => (
            <div
              key={s.title}
              className="flex flex-wrap gap-x-12 gap-y-2 border-t border-rule py-[26px]"
            >
              <h2 className="flex-[1_1_280px] text-card">{s.title}</h2>
              <p className="max-w-[40em] flex-[1.9_1_340px]">{s.text}</p>
            </div>
          ))}
          <p className="border-t border-rule pt-[26px] text-small text-slate">
            {privacy.draftNote}
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
