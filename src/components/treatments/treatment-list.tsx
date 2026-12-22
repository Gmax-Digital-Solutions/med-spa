"use client";

import { useState } from "react";
import Link from "next/link";
import { feelings, treatments, treatmentsPage, type Feeling } from "@/content/treatments";
import { bookingHref } from "@/lib/booking-link";
import { useSwap } from "@/components/motion/use-swap";

export function TreatmentList() {
  const [feeling, setFeeling] = useState<Feeling | null>(null);
  const rows = useSwap<HTMLUListElement>(feeling);
  const shown = treatments.filter((t) => !feeling || t.feelings.includes(feeling));

  return (
    <section className="wrap py-[clamp(56px,7vw,96px)]">
      <div role="group" aria-label="How do you want to feel?" className="flex flex-wrap gap-2.5">
        {[null, ...feelings].map((f) => (
          <button
            key={f ?? "all"}
            type="button"
            aria-pressed={f === feeling}
            onClick={() => setFeeling(f)}
            className="choice px-4 py-[9px]"
          >
            {f ?? "Everything"}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {shown.length} {shown.length === 1 ? "treatment" : "treatments"} shown
      </p>
      <ul ref={rows} className="mt-8 border-b border-rule">
        {shown.map((t) => (
          <li
            key={t.slug}
            className="flex flex-wrap items-baseline gap-x-12 gap-y-3 border-t border-rule py-[26px]"
          >
            <div className="min-w-0 flex-[1.5_1_320px]">
              <h2 className="text-row">{t.name}</h2>
              <p className="mt-2 max-w-[34em]">{t.summary}</p>
            </div>
            <div className="min-w-0 flex-[1_1_260px]">
              <p className="font-semibold">
                From ${t.from}, {t.time}
              </p>
              <p className="mt-0.5 text-small text-slate">{t.recovery}</p>
            </div>
            <Link
              href={t.page ? `/treatments/${t.slug}` : bookingHref({ treatment: t.slug })}
              className="min-w-[88px] py-2.5 underlined"
            >
              {t.page ? "Read more" : "Ask us"}
              <span className="sr-only"> about {t.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-[44em] text-small text-slate">{treatmentsPage.note}</p>
    </section>
  );
}
