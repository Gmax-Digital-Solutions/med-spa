import type { Metadata } from "next";
import { firstVisit, site } from "@/config/site";
import { visit } from "@/content/visit";
import { ClinicCity } from "@/components/demo/clinic";
import { Closing } from "@/components/layout/closing";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Photo } from "@/components/ui/photo";

const { contact } = site;

export const metadata: Metadata = {
  title: "Visit",
  description: `Where to find us in ${contact.city}, when we’re open, and what to do before you come.`,
};

const maps =
  contact.mapsUrl ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${contact.city}, ${contact.state}`)}`;
const tel = (number: string) => `tel:+1${number.replace(/\D/g, "")}`;

export default function VisitPage() {
  return (
    <>
      <main id="main">
        <section className="bg-sun">
          <Header />
          <div className="wrap pt-[clamp(40px,6vw,88px)] pb-[clamp(36px,4.4vw,60px)]">
            <h1 data-m="rise" data-d="150" className="text-page whitespace-pre-line">
              {visit.headline}
            </h1>
          </div>
        </section>
        <Photo image="reception" first className="h-[clamp(340px,50vw,740px)]" />

        <section
          aria-label="Find and contact us"
          className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-10 py-[clamp(56px,7vw,100px)]"
        >
          <div>
            <h2 className="text-card">Find us</h2>
            <p className="mt-2">
              {contact.street}
              <br />
              <ClinicCity />
              <br />
              <a href={maps} className="inline-block py-2.5 underlined">
                Open in Maps
              </a>
            </p>
          </div>
          <div>
            <h2 className="text-card">Hours</h2>
            <p className="mt-2">
              {[...site.hours, site.closed].map((h) => (
                <span key={h} className="block">
                  {h}
                </span>
              ))}
            </p>
          </div>
          <div>
            <h2 className="text-card">Talk to us</h2>
            <p className="mt-2">
              <a href={tel(contact.phone)} className="inline-block py-1 underlined">
                {contact.phone}
              </a>
              <br />
              <a href={`mailto:${contact.email}`} className="inline-block py-1 underlined">
                {contact.email}
              </a>
              <br />
              {visit.phoneNote}
            </p>
          </div>
          <div>
            <h2 className="text-card">Parking and access</h2>
            <p className="mt-2">
              {site.access.map((a) => (
                <span key={a} className="block">
                  {a}
                </span>
              ))}
            </p>
          </div>
        </section>

        <section className="bg-mist">
          <div className="wrap py-[clamp(56px,7vw,104px)]">
            <h2 data-m="rise" className="max-w-[9em] text-section">
              {visit.roomsTitle}
            </h2>
            <div className="mt-11 flex flex-wrap items-end gap-5">
              {visit.rooms.map((room, i) => (
                <figure
                  key={room.image}
                  className={`min-w-0 ${i ? "flex-[1_1_300px]" : "flex-[1.5_1_340px]"}`}
                >
                  <Photo
                    image={room.image}
                    className={`rounded-panel ${i ? "h-[clamp(280px,34vw,470px)]" : "h-[clamp(280px,40vw,560px)]"}`}
                    sizes="(min-width: 760px) 60vw, 100vw"
                  />
                  <figcaption className="mt-3 text-small">{room.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap flex flex-wrap gap-x-18 gap-y-8 py-[clamp(56px,7vw,104px)]">
          <h2 data-m="rise" className="min-w-0 flex-[1_1_340px] text-section">
            {visit.beforeTitle}
          </h2>
          <ul className="flex flex-[1.1_1_340px] list-disc flex-col gap-3.5 pl-[22px] text-lead">
            {visit.before.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
        <Closing title={visit.closing.title} text={firstVisit} />
      </main>
      <Footer />
    </>
  );
}
