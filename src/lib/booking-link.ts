import { site } from "@/config/site";

/** Where booking buttons go: the clinic's own booking system, or the built-in form. */
export function bookingHref(about?: { treatment?: string; areas?: string[] }) {
  if (site.booking.externalUrl) return site.booking.externalUrl;
  const query = new URLSearchParams();
  if (about?.treatment) query.set("treatment", about.treatment);
  if (about?.areas?.length) query.set("areas", about.areas.join("."));
  return query.size ? `/booking?${query}` : "/booking";
}
