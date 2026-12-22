import { Fragment } from "react";
import Link from "next/link";
import { firstVisit, site } from "@/config/site";
import { home } from "@/content/home";
import { treatments } from "@/content/treatments";
import { bookingHref } from "@/lib/booking-link";
import { ClinicCity } from "@/components/demo/clinic";
import { FeelingFinder } from "@/components/home/feeling-finder";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ButtonLink } from "@/components/ui/button-link";
import { Line } from "@/components/ui/line";
import { Photo, SettlingPhoto } from "@/components/ui/photo";

const answerRow = "text-[20px] font-semibold py-4";

export default function HomePage() {
  return (
    <>
      <main id="main">
        <section className="relative flex min-h-[max(560px,min(max(60vw,700px),900px,100svh))] flex-col justify-between overflow-hidden bg-ink text-white">
          <SettlingPhoto image="hero" />
          <div
            aria-hidden="true"
            className="absolute inset-0 [background:linear-gradient(to_top_right,color-mix(in_srgb,var(--c-ink)_94%,transparent)_8%,transparent_52%),linear-gradient(to_top,color-mix(in_srgb,var(--c-ink)_60%,transparent),transparent_34%)]"
          />
          <Header onPhoto />
          <div className="relative wrap pb-[clamp(80px,6vw,88px)]">
            <h1 data-m="rise" data-d="250" className="max-w-[5.3em] text-hero">
              {home.hero.title}
            </h1>
            <p
              data-m="fade"
              data-d="650"
              className="mt-[clamp(18px,2vw,28px)] max-w-[25em] text-[clamp(19px,1.7vw,24px)] leading-[1.4]"
            >
              {home.hero.text}
            </p>
          </div>
        </section>

        <section className="flex flex-wrap bg-coral">
          <Photo
            image="laugh"
            className="min-h-[clamp(380px,50vw,760px)] min-w-0 flex-[1.9_1_380px] max-sm:flex-[1_1_100%]"
            sizes="(min-width: 760px) 66vw, 100vw"
          />
          <div className="flex min-w-0 flex-[1_1_340px] flex-col justify-end gap-5 px-[clamp(20px,3.4vw,52px)] py-[clamp(40px,4vw,60px)]">
            <h2 data-m="rise" className="text-section">
              {home.laugh.title}
            </h2>
            <p data-m="fade" data-d="250" className="text-lead">
              {home.laugh.text}
            </p>
          </div>
        </section>

        <section className="bg-mist">
          <FeelingFinder />
        </section>

        <section className="bg-ink text-white">
          <Photo image="care" className="h-[clamp(320px,54vw,800px)]" />
          <div className="wrap flex flex-wrap gap-x-18 gap-y-9 pt-[clamp(44px,5vw,72px)] pb-[clamp(56px,7vw,96px)]">
            <h2 data-m="rise" className="min-w-0 flex-[1.2_1_340px] text-section">
              {home.care.title}
            </h2>
            <div
              data-m="fade"
              data-d="200"
              className="flex min-w-0 flex-[1_1_340px] flex-col gap-4.5 text-lead"
            >
              {home.care.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
              <p>
                <a href={site.licenseLookup.url} className="underlined text-sun hover:text-white">
                  {site.licenseLookup.label}
                </a>
              </p>
            </div>
          </div>
        </section>

        <section>
          <Photo image="gardenLounge" className="h-[clamp(340px,56vw,840px)]" />
          <div className="wrap flex flex-wrap items-start gap-x-18 gap-y-7 pt-[clamp(36px,4vw,56px)] pb-[clamp(64px,8vw,112px)]">
            <h2 data-m="rise" className="min-w-0 flex-[1.2_1_340px] text-section">
              {home.space.title}
            </h2>
            <div className="min-w-0 flex-[1_1_340px]">
              <p className="text-lead">{home.space.text}</p>
              <div className="mt-6 mb-8 flex flex-wrap gap-x-12 gap-y-4">
                <p>
                  {site.contact.street}
                  <br />
                  <ClinicCity />
                </p>
                <p>
                  {site.hours.map((h) => (
                    <span key={h} className="block">
                      {h}
                    </span>
                  ))}
                </p>
              </div>
              <Line />
              <details>
                <summary className={answerRow}>Treatments and prices</summary>
                <dl className="pb-2">
                  {treatments.map((t) => (
                    <div key={t.slug} className="flex justify-between gap-4 py-[7px]">
                      <dt>{t.name}</dt>
                      <dd className="font-semibold whitespace-nowrap">from ${t.from}</dd>
                    </div>
                  ))}
                </dl>
                <p className="pb-5">
                  <Link href="/treatments" className="underlined">
                    See every treatment
                  </Link>
                </p>
              </details>
              {home.space.questions.map((item, i) => (
                <Fragment key={item.q}>
                  <Line delay={(i + 1) * 110} />
                  <details>
                    <summary className={answerRow}>{item.q}</summary>
                    <p className="pb-5">{item.a}</p>
                  </details>
                </Fragment>
              ))}
              <Line delay={(home.space.questions.length + 1) * 110} />
            </div>
          </div>
        </section>

        <section className="bg-sun">
          <div className="wrap py-[clamp(72px,9vw,136px)]">
            <h2 data-m="rise" className="max-w-[7em] text-finale">
              {home.finale.title}
            </h2>
            <div className="mt-[clamp(28px,3vw,44px)] flex flex-wrap items-center gap-x-14 gap-y-6">
              <ButtonLink href={bookingHref()} size="large">
                {home.finale.cta}
              </ButtonLink>
              <p className="text-lead">{firstVisit}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
