"use client";

import { useState } from "react";
import type { TreatmentPage } from "@/content/treatments";
import { bookingHref } from "@/lib/booking-link";
import { useSwap } from "@/components/motion/use-swap";
import { ButtonLink } from "@/components/ui/button-link";

type Props = { slug: string; estimator: NonNullable<TreatmentPage["estimator"]> };

export function PriceEstimator({ slug, estimator }: Props) {
  const [on, setOn] = useState(() => estimator.areas.filter((a) => a.chosen).map((a) => a.id));
  const picked = estimator.areas.filter((a) => on.includes(a.id));
  const total = picked.reduce((sum, a) => sum + a.price, 0);
  const sum = useSwap<HTMLDivElement>(total);

  return (
    <section className="wrap flex flex-wrap gap-x-18 gap-y-12 py-[clamp(56px,7vw,96px)]">
      <div className="min-w-0 flex-[1.3_1_340px] max-sm:flex-[1_1_100%]">
        <h2 data-m="rise" className="text-sub">
          {estimator.title}
        </h2>
        <p className="mt-3.5 mb-6 max-w-[32em]">{estimator.intro}</p>
        <div role="group" aria-label={estimator.title} className="flex flex-col gap-2.5">
          {estimator.areas.map((a) => {
            const chosen = on.includes(a.id);
            return (
              <button
                key={a.id}
                type="button"
                aria-pressed={chosen}
                onClick={() => setOn(chosen ? on.filter((id) => id !== a.id) : [...on, a.id])}
                className="flex choice items-center gap-4.5 rounded-panel px-5 py-4 text-left"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 26 26"
                  aria-hidden="true"
                  className="flex-none"
                >
                  <rect
                    x="1.5"
                    y="1.5"
                    width="23"
                    height="23"
                    rx="3"
                    className="fill-white stroke-ink"
                    strokeWidth="2"
                  />
                  {chosen && (
                    <path d="M7 13.5l4 4 8-9" className="fill-none stroke-ink" strokeWidth="3" />
                  )}
                </svg>
                <span className="min-w-0 flex-1">
                  <span className="block text-[21px] leading-[1.25] font-semibold">{a.name}</span>
                  <span className="block text-small">{a.where}</span>
                </span>
                <span className="text-[21px] font-semibold">${a.price}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3.5 self-end rounded-panel bg-ink p-[clamp(24px,3vw,40px)] text-white">
        <div aria-live="polite" ref={sum}>
          <p className="text-[19px]">
            {picked.length
              ? picked.map((a) => a.name).join(", ")
              : "Choose an area to see your price"}
          </p>
          <p className="mt-3 text-[clamp(72px,9vw,120px)] leading-[0.95] font-semibold tracking-[-0.05em] text-sun">
            ${total}
          </p>
        </div>
        <p className="text-small">{estimator.note}</p>
        <ButtonLink
          tone="sun"
          className="mt-2.5"
          href={bookingHref({ treatment: slug, areas: picked.map((a) => a.id) })}
        >
          Book a consultation
        </ButtonLink>
      </div>
    </section>
  );
}
