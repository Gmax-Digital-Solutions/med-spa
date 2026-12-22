"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/config/site";
import { bookingHref } from "@/lib/booking-link";
import { ClinicName } from "@/components/demo/clinic";
import { useSwap } from "@/components/motion/use-swap";

export function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const links = useSwap<HTMLElement>(open);
  const close = () => dialog.current?.close();
  const item =
    "text-[clamp(44px,min(6.4vw,11vh),84px)] leading-[1.08] font-semibold tracking-[-0.05em] hover:text-sun";

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        className="px-2 py-3 text-small font-semibold"
      >
        Menu
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        data-lenis-prevent=""
        onClose={() => setOpen(false)}
        className="menu m-0 h-dvh w-screen overflow-y-auto bg-ink text-white"
      >
        <div className="wrap pt-[22px] pb-12">
          <div className="flex items-center justify-between gap-4">
            <span className="min-w-0 truncate text-[28px] font-bold tracking-[-0.03em]">
              <ClinicName />
            </span>
            <button
              type="button"
              onClick={close}
              className="rounded-press border-2 border-white px-[18px] py-2.5 text-small font-semibold"
            >
              Close
            </button>
          </div>
          <nav ref={links} aria-label="Main" className="mt-10 flex flex-col items-start">
            {site.nav.map((l) => (
              <Link key={l.href} href={l.href} onClick={close} className={item}>
                {l.label}
              </Link>
            ))}
            <Link
              href={bookingHref()}
              onClick={close}
              className={`${item} text-sun hover:text-white`}
            >
              {site.bookingLabel}
            </Link>
          </nav>
        </div>
      </dialog>
    </>
  );
}
