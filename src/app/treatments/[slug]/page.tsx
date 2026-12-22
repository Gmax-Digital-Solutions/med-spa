import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findTreatment, treatments } from "@/content/treatments";
import { Closing } from "@/components/layout/closing";
import { Footer } from "@/components/layout/footer";
import { SplitHero } from "@/components/layout/split-hero";
import { PriceEstimator } from "@/components/treatments/price-estimator";
import { Line } from "@/components/ui/line";

type Props = { params: Promise<{ slug: string }> };

/* Every treatment with a `page` in src/content/treatments.ts gets one of these. */
export const dynamicParams = false;
export const generateStaticParams = () =>
  treatments.filter((t) => t.page).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const treatment = findTreatment((await params).slug);
  return { title: treatment?.name, description: treatment?.page?.intro };
}

const bars = ["bg-sun", "bg-coral", "bg-sea", "bg-ink"];

export default async function TreatmentDetail({ params }: Props) {
  const treatment = findTreatment((await params).slug);
  if (!treatment?.page) notFound();
  const { page, slug } = treatment;

  return (
    <>
      <main id="main">
        <SplitHero
          title={page.headline}
          text={page.intro}
          image={page.image}
          focus="78% 0%"
          tone="sun"
          settle
        />

        {page.estimator && <PriceEstimator slug={slug} estimator={page.estimator} />}

        <section className="bg-mist">
          <div className="wrap py-[clamp(56px,7vw,96px)]">
            <h2 data-m="rise" className="text-sub">
              What happens, and when
            </h2>
            <ol className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-8">
              {page.timeline.map((step, i) => (
                <li key={step.when}>
                  <Line delay={i * 180} className={`mb-4.5 h-1.5 ${bars[i % bars.length]}`} />
                  <h3 className="text-card">{step.when}</h3>
                  <p className="mt-2">{step.what}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="wrap flex flex-wrap gap-x-18 gap-y-12 py-[clamp(56px,7vw,96px)]">
          <div className="min-w-0 flex-[1_1_340px]">
            <h2 data-m="rise" className="text-sub">
              When we’d say no
            </h2>
            <ul className="mt-5 flex list-disc flex-col gap-2.5 pl-[22px]">
              {page.refuse.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 flex-[1_1_340px]">
            <h2 data-m="rise" className="text-sub">
              Risks you should know
            </h2>
            <p className="mt-5">{page.risks}</p>
            <p className="mt-3.5 font-semibold">{page.urgent}</p>
          </div>
        </section>

        <Closing title="Not sure yet? Come and talk first." treatment={slug} />
      </main>
      <Footer />
    </>
  );
}
