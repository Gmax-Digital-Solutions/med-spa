"use server";

import { Resend } from "resend";
import { isDemo } from "@/config/env";
import { site } from "@/config/site";
import { topics } from "@/content/treatments";
import { bookingSchema, type BookingInput, type BookingResult } from "@/lib/booking";

const callUs = `We couldn’t send that. Please call us on ${site.contact.phone}.`;

export async function requestBooking(
  input: BookingInput & { website?: string },
): Promise<BookingResult> {
  // A hidden field that people never see. Only bots fill it in.
  if (input?.website) return { ok: true };

  const parsed = bookingSchema.safeParse(input);
  if (!parsed.success) {
    const [issue] = parsed.error.issues;
    return { ok: false, field: String(issue.path[0] ?? ""), message: issue.message };
  }
  if (isDemo) return { ok: true };

  const { RESEND_API_KEY, RESEND_FROM_EMAIL, BOOKING_NOTIFICATION_EMAIL } = process.env;
  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL || !BOOKING_NOTIFICATION_EMAIL) {
    console.error("Booking email isn’t set up. See .env.example.");
    return { ok: false, message: callUs };
  }

  const b = parsed.data;
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: RESEND_FROM_EMAIL,
      to: BOOKING_NOTIFICATION_EMAIL,
      subject: `Booking request: ${b.day} at ${b.time}`,
      text: [
        `Name: ${b.name}`,
        `Mobile: ${b.phone}`,
        `Asked for: ${b.day} at ${b.time}`,
        `Wants to talk about: ${topics.find((t) => t.id === b.topic)?.label}`,
        b.about && `Was looking at: ${b.about}`,
      ]
        .filter(Boolean)
        .join("\n"),
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  } catch (error) {
    console.error(
      "Booking email failed:",
      error instanceof Error ? error.message : "unknown error",
    );
    return { ok: false, message: callUs };
  }
}
