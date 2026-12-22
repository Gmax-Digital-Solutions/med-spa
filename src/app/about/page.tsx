import type { Metadata } from "next";
import { Fragment } from "react";
import { site } from "@/config/site";
import { about } from "@/content/about";
import { Closing } from "@/components/layout/closing";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Line } from "@/components/ui/line";
import { Photo } from "@/components/ui/photo";

export const metadata: Metadata = { title: "About us", description: about.intro };

export default function AboutPage() {
  return (
    <>
      <main id="main">
        <section className="bg-mist">
          <Header />
          <div className="wrap flex flex-wrap items-end gap-x-16 gap-y-7 pt-[clamp(40px,6vw,96px)] pb-[clamp(40px,5vw,72px)]">
            <h1
              data-m="rise"
              data-d="150"
              className="min-w-0 flex-[1.7_1_340px] text-page whitespace-pre-line"
            >
              {about.headline}
            </h1>
            <p data-m="fade" data-d="500" className="flex-[1_1_320px] text-lead">
              {about.intro}
            </p>
          </div>
        </section>
        <Photo image="care" first className="h-[clamp(320px,54vw,800px)]" />

        <section className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-12 py-[clamp(64px,8vw,120px)]">
          {about.promises.map((p) => (
            <div key={p.title}>
              <h2 data-m="rise" className="text-sub">
                {p.title}
              </h2>
              <p className="mt-4 text-[19px]">{p.text}</p>
            </div>
          ))}
        </section>

        <section className="bg-ink text-white">
          <div className="wrap py-[clamp(64px,8vw,116px)]">
            <h2 data-m="rise" className="mb-[clamp(32px,4vw,56px)] max-w-[11em] text-section">
              {about.teamTitle}
            </h2>
            {about.team.map((person, i) => (
              <Fragment key={person.role}>
                <Line delay={i * 110} className="h-px bg-sea" />
                <div className="flex flex-wrap items-baseline gap-x-12 gap-y-2 py-7">
                  <h3 className="flex-[1.2_1_320px] text-sub">{person.role}</h3>
                  <p className="flex-[1_1_320px] text-[19px]">
                    <strong className="block font-semibold text-sun">{person.name}</strong>
                    {person.text}
                  </p>
                </div>
              </Fragment>
            ))}
            <p className="mt-5">
              <a href={site.licenseLookup.url} className="underlined text-sun hover:text-white">
                {site.licenseLookup.label}
              </a>
            </p>
          </div>
        </section>
        <Photo image="lounge" className="h-[clamp(320px,52vw,780px)]" />
        <Closing title={about.closing.title} text={about.closing.text} />
      </main>
      <Footer />
    </>
  );
}
