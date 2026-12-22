"use client";

import { useState } from "react";
import { paletteIds, palettes } from "@/config/palettes";
import { site } from "@/config/site";
import { resetTrial, setTrial, useTrial } from "./store";

/** Lets a visiting clinic see the site with its own name and colours. Demo only. */
export function Studio() {
  const trial = useTrial();
  const [open, setOpen] = useState(false);
  const [link, setLink] = useState("");

  async function share() {
    const url = new URL("/", window.location.origin);
    if (trial.clinic.trim()) url.searchParams.set("clinic", trial.clinic.trim());
    if (trial.city.trim()) url.searchParams.set("city", trial.city.trim());
    url.searchParams.set("palette", trial.palette);
    try {
      await navigator.clipboard.writeText(url.href);
      setLink("Link copied");
    } catch {
      setLink(url.href);
    }
  }

  if (!open)
    return (
      <button
        type="button"
        data-demo-banner=""
        onClick={() => setOpen(true)}
        className="fixed bottom-4 left-4 z-40 lift rounded-press border-2 border-ink bg-white px-4 py-2.5 text-fine font-semibold text-ink"
      >
        Demo site. Make it yours
      </button>
    );

  return (
    <section
      aria-label="Make it yours"
      data-demo-banner=""
      data-lenis-prevent=""
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      className="fixed bottom-4 left-4 z-40 max-h-[calc(100dvh-32px)] w-[min(340px,calc(100vw-32px))] overflow-y-auto rounded-panel border-2 border-ink bg-white p-5 text-fine text-ink"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-card">See it as your clinic</h2>
        <button type="button" onClick={() => setOpen(false)} className="-mt-1 py-2 underlined">
          Close
        </button>
      </div>
      <label className="mt-3 block font-semibold">
        Clinic name
        <input
          autoFocus
          type="text"
          maxLength={28}
          value={trial.clinic}
          placeholder={site.name}
          onChange={(e) => setTrial({ clinic: e.target.value })}
          className="field placeholder:text-slate"
        />
      </label>
      <label className="mt-3 block font-semibold">
        City
        <input
          type="text"
          maxLength={28}
          value={trial.city}
          placeholder={`${site.contact.city}, ${site.contact.state}`}
          onChange={(e) => setTrial({ city: e.target.value })}
          className="field placeholder:text-slate"
        />
      </label>
      <div role="group" aria-label="Colors" className="mt-4">
        <p className="font-semibold">Colors</p>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          {paletteIds.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={trial.palette === id}
              onClick={() => setTrial({ palette: id })}
              className="flex choice items-center gap-2.5 px-2.5"
            >
              <span aria-hidden="true" className="flex overflow-hidden rounded-[2px]">
                {(["ink", "sun", "coral", "sea"] as const).map((k) => (
                  <span key={k} className="h-6 w-2.5" style={{ background: palettes[id][k] }} />
                ))}
              </span>
              {palettes[id].label}
            </button>
          ))}
        </div>
      </div>
      <a
        href={site.agency.url}
        target="_blank"
        rel="noopener"
        className="mt-5 block rounded-press bg-ink px-4 py-3 text-center font-semibold text-white"
      >
        Ask {site.agency.name} to build yours
      </a>
      <div className="mt-2 flex justify-between gap-4">
        <button type="button" onClick={share} className="py-2 underlined">
          Copy a link to this version
        </button>
        <button
          type="button"
          onClick={() => {
            resetTrial();
            setLink("");
          }}
          className="py-2 underlined"
        >
          Start over
        </button>
      </div>
      <p role="status" className="break-all">
        {link}
      </p>
    </section>
  );
}
