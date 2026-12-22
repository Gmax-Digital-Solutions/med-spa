import { site } from "@/config/site";

export type OpenDay = {
  /** 2027-01-12 */
  id: string;
  /** Tue */
  short: string;
  /** Jan 12 */
  date: string;
  /** Tuesday */
  weekday: string;
  times: string[];
};

/** The next open days, starting tomorrow at the clinic. */
export function openDays(
  now = new Date(),
  { slots, timeZone, daysShown, closedDates } = site.booking,
): OpenDay[] {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone, dateStyle: "short" }).format(now);
  const day = new Date(`${today}T12:00:00Z`);
  const say = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(day);

  const found: OpenDay[] = [];
  for (let i = 0; i < 60 && found.length < daysShown; i++) {
    day.setUTCDate(day.getUTCDate() + 1);
    const times = slots[day.getUTCDay()];
    const id = day.toISOString().slice(0, 10);
    if (!times?.length || closedDates.includes(id)) continue;
    found.push({
      id,
      short: say({ weekday: "short" }),
      date: say({ month: "short", day: "numeric" }),
      weekday: say({ weekday: "long" }),
      times,
    });
  }
  return found;
}
