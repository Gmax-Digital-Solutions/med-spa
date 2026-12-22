import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { images } from "@/config/images";
import { palettes, type Palette } from "@/config/palettes";
import { home } from "@/content/home";
import { feelings, findTreatment, treatments } from "@/content/treatments";
import { bookingSchema, lookedAt } from "@/lib/booking";
import { openDays } from "@/lib/open-days";

const light = (hex: string) =>
  [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a: string, b: string) => {
  const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe("colours", () => {
  const pairs: [keyof Palette | "white", keyof Palette | "white"][] = [
    ["ink", "white"],
    ["ink", "mist"],
    ["ink", "sun"],
    ["ink", "coral"],
    ["ink", "sea"],
    ["slate", "white"],
    ["slate", "mist"],
    ["link", "white"],
    ["link", "mist"],
    ["sun", "ink"],
  ];
  for (const p of Object.values(palettes))
    it.each(pairs)(`${p.label}: %s on %s is readable`, (a, b) => {
      const hex = (k: keyof Palette | "white") => (k === "white" ? "#FFFFFF" : p[k]);
      expect(contrast(hex(a), hex(b))).toBeGreaterThanOrEqual(4.5);
    });
});

describe("content", () => {
  it.each(Object.values(images))("$src exists", ({ src }) =>
    expect(existsSync(`public${src}`)).toBe(true),
  );
  it("has a treatment for every feeling", () => {
    for (const f of feelings) {
      expect(treatments.some((t) => t.feelings.includes(f))).toBe(true);
      expect(findTreatment(home.finder.answers[f].treatment)).toBeDefined();
    }
  });
  it("uses each treatment slug once", () =>
    expect(new Set(treatments.map((t) => t.slug)).size).toBe(treatments.length));
});

describe("booking", () => {
  const booking = {
    slots: { 2: ["9:00 am"], 6: ["10:15 am"] },
    timeZone: "America/New_York",
    daysShown: 3,
    closedDates: ["2027-01-19"],
  };
  const options = booking as unknown as Parameters<typeof openDays>[1];

  it("skips closed days and holidays", () =>
    expect(openDays(new Date("2027-01-11T15:00:00Z"), options).map((d) => d.id)).toEqual([
      "2027-01-12",
      "2027-01-16",
      "2027-01-23",
    ]));
  it("uses the clinic’s date, not the server’s", () =>
    // 3 am UTC on Tuesday is still Monday evening in Florida, so Tuesday is tomorrow.
    expect(openDays(new Date("2027-01-12T03:00:00Z"), options)[0].id).toBe("2027-01-12"));

  const day = openDays()[0];
  const good = {
    topic: "redness" as const,
    day: day.id,
    time: day.times[0],
    name: "Ana",
    phone: "+1 (941) 555-0142",
  };
  it("accepts a good request and tidies the number", () =>
    expect(bookingSchema.parse(good).phone).toBe("9415550142"));
  it.each([
    ["no name", { name: "  " }],
    ["short number", { phone: "555" }],
    ["a time we don’t offer", { time: "3:00 am" }],
    ["a past day", { day: "2020-01-07" }],
  ])("refuses %s", (_, change) =>
    expect(bookingSchema.safeParse({ ...good, ...change }).success).toBe(false),
  );

  it("carries the estimate over", () => {
    expect(lookedAt("wrinkle-relaxers", "frown.crows")?.text).toContain("About $550.");
    expect(lookedAt("<script>")).toBeNull();
  });
});
