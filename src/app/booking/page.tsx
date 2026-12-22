import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isDemo } from "@/config/env";
import { site } from "@/config/site";
import { lookedAt } from "@/lib/booking";
import { openDays } from "@/lib/open-days";
import { BookingForm } from "@/components/booking/booking-form";
import { ClinicName, DemoNote } from "@/components/demo/clinic";
import { Photo } from "@/components/ui/photo";

export const metadata: Metadata = {
  title: "Book a first conversation",
  description: `${site.booking.minutes} minutes, $${site.booking.price}, taken off your first treatment.`,
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function BookingPage({ searchParams }: Props) {
  if (site.booking.externalUrl) redirect(site.booking.externalUrl);
  const query = await searchParams;
  const one = (key: string) => (typeof query[key] === "string" ? query[key] : undefined);
  const looked = lookedAt(one("treatment"), one("areas"));

  return (
    <main id="main" className="min-h-dvh bg-mist">
      <header className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-[18px]">
        <Link href="/" className="text-[26px] font-bold tracking-[-0.03em]">
          <ClinicName />
        </Link>
        <Link href="/" className="py-2.5 text-small underlined">
          Back to the site
        </Link>
      </header>
      <div className="wrap flex flex-wrap items-start gap-x-18 gap-y-10 pt-[clamp(24px,4vw,56px)] pb-18">
        <div className="min-w-0 flex-[1_1_320px]">
          <h1
            data-m="rise"
            data-d="150"
            className="text-[clamp(44px,5.6vw,76px)] leading-[0.98] tracking-[-0.045em]"
          >
            Let’s start with a conversation
          </h1>
          <p className="mt-5 max-w-[25em] text-lead">
            {site.booking.minutes} minutes, ${site.booking.price}. We take it off your first
            treatment.
          </p>
          <p className="mt-3.5 max-w-[27em]">
            You can move or cancel up to 24 hours before, at no charge.
          </p>
          <Photo
            image="gardenLounge"
            focus="12% 50%"
            delay={350}
            first
            className="mt-8 h-[clamp(240px,34vw,480px)] rounded-panel max-sm:hidden"
            sizes="(min-width: 760px) 40vw, 100vw"
          />
        </div>
        <div className="min-w-0 flex-[1.5_1_340px] rounded-panel bg-white p-[clamp(20px,3.4vw,44px)] max-sm:flex-[1_1_100%]">
          <BookingForm
            days={openDays()}
            topic={looked?.topic ?? "not-sure"}
            about={looked?.text ?? ""}
          />
        </div>
      </div>
      {isDemo && (
        <p className="wrap max-w-[1360px] pb-24 text-fine text-slate">
          Nothing is really booked or sent from this page. <DemoNote />
        </p>
      )}
    </main>
  );
}
