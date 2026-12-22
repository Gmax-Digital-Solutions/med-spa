import Link from "next/link";
import { isDemo } from "@/config/env";
import { site } from "@/config/site";
import { DemoNote } from "@/components/demo/clinic";

export function Footer() {
  const links = [...site.nav.filter((l) => l.href !== "/"), { label: "Privacy", href: "/privacy" }];
  return (
    <footer className="wrap flex flex-wrap justify-between gap-x-12 gap-y-3 pt-8 pb-24 text-fine text-slate">
      <nav aria-label="Footer" className="flex w-full flex-wrap gap-x-7 gap-y-1">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="py-2.5 text-small font-semibold text-ink hover:text-link"
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <p className="max-w-[40em]">
        Information here is general and isn’t medical advice. Results and recovery vary from person
        to person.
      </p>
      <p className="max-w-[32em]">
        {isDemo ? <DemoNote /> : `© ${new Date().getFullYear()} ${site.legalName}`}
      </p>
    </footer>
  );
}
