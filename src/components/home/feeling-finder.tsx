"use client";

import { useState } from "react";
import { home } from "@/content/home";
import { feelings, type Feeling } from "@/content/treatments";
import { bookingHref } from "@/lib/booking-link";
import { useSwap } from "@/components/motion/use-swap";
import { ButtonLink } from "@/components/ui/button-link";

/* A breeze-block wall, four across and three down. The sun moves behind the chosen block. */
const spots: Record<number, Feeling> = {
  1: feelings[0],
  3: feelings[1],
  4: feelings[2],
  6: feelings[3],
  9: feelings[4],
  11: feelings[5],
};
const petals = [0, 5, 7, 10];
const PETAL =
  "M-.5-.5H100.5V100.5H-.5ZM9 9C32 9 46 23 46 46C23 46 9 32 9 9ZM91 9C68 9 54 23 54 46C77 46 91 32 91 9ZM9 91C32 91 46 77 46 54C23 54 9 68 9 91ZM91 91C68 91 54 77 54 54C77 54 91 68 91 91Z";
const RING =
  "M-.5-.5H100.5V100.5H-.5ZM46 9A41 41 0 0 0 9 46H30A20 20 0 0 1 46 30ZM54 9A41 41 0 0 1 91 46H70A20 20 0 0 0 54 30ZM9 54A41 41 0 0 0 46 91V70A20 20 0 0 1 30 54ZM91 54A41 41 0 0 1 54 91V70A20 20 0 0 0 70 54Z";

export function FeelingFinder() {
  const [at, setAt] = useState(1);
  const answer = home.finder.answers[spots[at]];
  const words = useSwap<HTMLDivElement>(at);

  return (
    <div className="wrap flex flex-wrap items-center gap-x-18 gap-y-10 py-[clamp(64px,8vw,120px)]">
      <div className="min-w-0 flex-[1_1_340px]">
        <h2 data-m="rise" className="text-section">
          {home.finder.title}
        </h2>
        <div ref={words} aria-live="polite" className="mt-8">
          <p className="min-h-[3.75em] max-w-[19em] text-[clamp(24px,2.2vw,30px)] leading-[1.25] font-medium tracking-[-0.02em]">
            {answer.feel}
          </p>
          <p className="mt-3.5 min-h-[4.5em] max-w-[30em] text-small">{answer.how}</p>
        </div>
        <ButtonLink href={bookingHref({ treatment: answer.treatment })} className="mt-3.5">
          {home.finder.cta}
        </ButtonLink>
      </div>

      <div
        data-m="sunrise"
        className="relative min-w-0 flex-[1.25_1_340px] overflow-hidden rounded-panel bg-sea"
      >
        <div data-sun="" aria-hidden="true" className="absolute inset-0">
          <div
            className="finder-sun absolute aspect-square w-[58%] -translate-1/2 rounded-full bg-sun"
            style={{
              left: `${((at % 4) + 0.5) * 25}%`,
              top: `${(Math.floor(at / 4) + 0.5) * 33.333}%`,
            }}
          />
        </div>
        <div role="group" aria-label={home.finder.title} className="relative grid grid-cols-4">
          {Array.from({ length: 12 }, (_, i) =>
            spots[i] ? (
              <button
                key={i}
                type="button"
                aria-pressed={i === at}
                onClick={() => setAt(i)}
                className="flex aspect-square min-w-0 items-end bg-ink p-[7%] text-left text-[clamp(15px,1.9vw,25px)] leading-[1.05] font-semibold tracking-[-0.02em] text-white -outline-offset-6 hover:text-sun aria-pressed:bg-transparent aria-pressed:text-ink"
              >
                {spots[i]}
              </button>
            ) : (
              <svg key={i} viewBox="0 0 100 100" aria-hidden="true" className="block size-full">
                <path
                  className="fill-lattice"
                  fillRule="evenodd"
                  d={petals.includes(i) ? PETAL : RING}
                />
              </svg>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
