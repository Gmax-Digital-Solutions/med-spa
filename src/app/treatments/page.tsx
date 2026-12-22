import type { Metadata } from "next";
import { firstVisit } from "@/config/site";
import { treatmentsPage as page } from "@/content/treatments";
import { Closing } from "@/components/layout/closing";
import { Footer } from "@/components/layout/footer";
import { SplitHero } from "@/components/layout/split-hero";
import { TreatmentList } from "@/components/treatments/treatment-list";

export const metadata: Metadata = { title: "Treatments and prices", description: page.intro };

export default function TreatmentsPage() {
  return (
    <>
      <main id="main">
        <SplitHero title={page.headline} text={page.intro} image="treatmentRoom" tone="coral" />
        <TreatmentList />
        <Closing
          title={page.closing.title}
          text={`${page.closing.text} ${firstVisit}`}
          tone="sun"
        />
      </main>
      <Footer />
    </>
  );
}
