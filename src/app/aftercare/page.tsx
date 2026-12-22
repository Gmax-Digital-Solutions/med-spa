import type { Metadata } from "next";
import { aftercare } from "@/content/aftercare";
import { AftercareGuide } from "@/components/aftercare/aftercare-guide";
import { Closing } from "@/components/layout/closing";
import { Footer } from "@/components/layout/footer";
import { SplitHero } from "@/components/layout/split-hero";
import { Photo } from "@/components/ui/photo";

export const metadata: Metadata = { title: "Aftercare", description: aftercare.intro };

export default function AftercarePage() {
  return (
    <>
      <main id="main">
        <SplitHero title={aftercare.headline} text={aftercare.intro} image="droplet" tone="sun" />
        <AftercareGuide />
        <section className="bg-mist">
          <Photo image="water" className="h-[clamp(280px,40vw,580px)]" />
          <div className="wrap flex flex-wrap gap-x-18 gap-y-8 pt-[clamp(48px,6vw,88px)] pb-[clamp(56px,7vw,104px)]">
            <h2 data-m="rise" className="min-w-0 flex-[1_1_340px] text-section">
              {aftercare.dailyTitle}
            </h2>
            <div className="flex min-w-0 flex-[1.1_1_340px] flex-col gap-4.5 text-lead">
              {aftercare.daily.map((d) => (
                <p key={d.when}>
                  <strong className="font-semibold">{d.when}</strong> {d.text}
                </p>
              ))}
            </div>
          </div>
        </section>
        <Closing title={aftercare.closing.title} text={aftercare.closing.text} />
      </main>
      <Footer />
    </>
  );
}
