import Link from "next/link";
import { site } from "@/config/site";
import { bookingHref } from "@/lib/booking-link";
import { ClinicName } from "@/components/demo/clinic";
import { ButtonLink } from "@/components/ui/button-link";
import { Menu } from "./menu";

/** `onPhoto` is for headers that sit on a dark photo. */
export function Header({ onPhoto = false }: { onPhoto?: boolean }) {
  return (
    <header
      className={`relative z-10 wrap flex items-center justify-between gap-2 py-[22px] ${onPhoto ? "text-white" : "text-ink"}`}
    >
      <Link
        href="/"
        className="line-clamp-2 min-w-0 text-[clamp(23px,2.4vw,28px)] leading-none font-bold tracking-[-0.03em]"
      >
        <ClinicName />
      </Link>
      <div className="flex shrink-0 items-center gap-[clamp(6px,1.4vw,20px)]">
        <Menu />
        <ButtonLink href={bookingHref()} tone={onPhoto ? "sun" : "ink"} size="small">
          {site.bookingLabel}
        </ButtonLink>
      </div>
    </header>
  );
}
