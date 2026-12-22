import { z } from "zod";
import { findTreatment, topics, type TopicId } from "@/content/treatments";
import { openDays } from "./open-days";

const topicIds = topics.map((t) => t.id) as [TopicId, ...TopicId[]];

export const bookingSchema = z
  .object({
    topic: z.enum(topicIds, "Choose what you’d like to talk about."),
    day: z.string(),
    time: z.string(),
    name: z
      .string()
      .trim()
      .min(1, "Add your name so we know who to expect.")
      .max(80, "That name is too long."),
    phone: z
      .string()
      .max(30, "Add a 10-digit mobile number so we can confirm.")
      .transform((v) => v.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, ""))
      .refine((v) => v.length === 10, "Add a 10-digit mobile number so we can confirm."),
    about: z.string().max(300).default(""),
  })
  .refine((b) => openDays().some((d) => d.id === b.day && d.times.includes(b.time)), {
    path: ["time"],
    message: "That time is no longer offered. Choose another one.",
  });

export type BookingInput = z.input<typeof bookingSchema>;
export type BookingResult = { ok: true } | { ok: false; field?: string; message: string };

/** Turns /booking?treatment=…&areas=… into a sentence for the form, ignoring anything unknown. */
export function lookedAt(treatmentSlug?: string, areaIds = "") {
  const treatment = findTreatment(treatmentSlug);
  if (!treatment) return null;
  const wanted = areaIds.split(".");
  const areas = treatment.page?.estimator?.areas.filter((a) => wanted.includes(a.id)) ?? [];
  const total = areas.reduce((sum, a) => sum + a.price, 0);
  return {
    topic: treatment.topic,
    text: areas.length
      ? `${treatment.name}: ${areas.map((a) => a.name.toLowerCase()).join(", ")}. About $${total}.`
      : `${treatment.name}.`,
  };
}
