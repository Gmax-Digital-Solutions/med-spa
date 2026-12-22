"use client";

import { useState } from "react";
import { site } from "@/config/site";
import { aftercare } from "@/content/aftercare";
import { useSwap } from "@/components/motion/use-swap";

export function AftercareGuide() {
  const [name, setName] = useState(aftercare.guides[0].name);
  const guide = aftercare.guides.find((g) => g.name === name)!;
  const panels = useSwap<HTMLDivElement>(name);

  return (
    <section className="wrap py-[clamp(56px,7vw,100px)]">
      <h2 data-m="rise" className="text-section">
        {aftercare.question}
      </h2>
      <div role="group" aria-label="Choose your treatment" className="mt-8 flex flex-wrap gap-2.5">
        {aftercare.guides.map((g) => (
          <button
            key={g.name}
            type="button"
            aria-pressed={g.name === name}
            onClick={() => setName(g.name)}
            className="choice px-4 py-[9px]"
          >
            {g.name}
          </button>
        ))}
      </div>
      <div
        ref={panels}
        aria-live="polite"
        className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(min(100%,290px),1fr))] gap-4"
      >
        <div className="rounded-panel bg-mist p-7">
          <h3 className="text-card">Today</h3>
          <p className="mt-3">{guide.today}</p>
        </div>
        <div className="rounded-panel bg-mist p-7">
          <h3 className="text-card">The next few days</h3>
          <p className="mt-3">{guide.next}</p>
        </div>
        <div className="rounded-panel bg-ink p-7 text-white">
          <h3 className="text-card text-sun">Get help</h3>
          <p className="mt-3">{guide.call}</p>
          <p className="mt-3 font-semibold">{guide.urgent}</p>
        </div>
      </div>
      <p className="mt-6 max-w-[46em] text-small text-slate">
        Clinic line: {site.contact.phone}. After hours: {site.contact.afterHoursPhone}.{" "}
        {aftercare.note}
      </p>
    </section>
  );
}
