import { firstVisit } from "@/config/site";
import { bookingHref } from "@/lib/booking-link";
import { ButtonLink } from "@/components/ui/button-link";

/** The coloured band that ends most pages. */
export function Closing({
  title,
  text = firstVisit,
  tone = "coral",
  treatment,
}: {
  title: string;
  text?: string;
  tone?: "coral" | "sun";
  treatment?: string;
}) {
  return (
    <section className={tone === "sun" ? "bg-sun" : "bg-coral"}>
      <div className="wrap flex flex-wrap items-end justify-between gap-x-16 gap-y-7 py-[clamp(64px,8vw,116px)]">
        <h2 data-m="rise" className="max-w-[9em] flex-[1_1_340px] text-closing">
          {title}
        </h2>
        <div className="flex-[0_1_340px]">
          <p className="mb-5 text-lead">{text}</p>
          <ButtonLink href={bookingHref({ treatment })}>Book a first conversation</ButtonLink>
        </div>
      </div>
    </section>
  );
}
