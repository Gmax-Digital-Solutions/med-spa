"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { topics, type TopicId } from "@/content/treatments";
import type { OpenDay } from "@/lib/open-days";
import { requestBooking } from "@/app/booking/actions";

const heading = "mb-3.5 text-[24px] leading-tight font-semibold tracking-[-0.02em]";

/** Keeps "11:30" and "am" on one line. */
const unsplit = (time: string) => time.replace(" ", "\u00a0");

type Props = { days: OpenDay[]; topic: TopicId; about: string };

export function BookingForm({ days, topic: firstTopic, about }: Props) {
  const [topic, setTopic] = useState<TopicId>(firstTopic);
  const [day, setDay] = useState(days[0]);
  const [time, setTime] = useState(day.times[1] ?? day.times[0]);
  const [error, setError] = useState<{ field?: string; message: string } | null>(null);
  const [done, setDone] = useState(false);
  const [sending, start] = useTransition();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (done) result.current?.focus();
  }, [done]);

  function pickDay(next: OpenDay) {
    setDay(next);
    if (!next.times.includes(time)) setTime(next.times[1] ?? next.times[0]);
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const website = String(new FormData(event.currentTarget).get("website") ?? "");
    setError(null);
    start(async () => {
      try {
        const answer = await requestBooking({
          topic,
          day: day.id,
          time,
          name,
          phone,
          about,
          website,
        });
        if (answer.ok) return setDone(true);
        setError(answer);
        form.current?.querySelector<HTMLInputElement>(`input[name="${answer.field}"]`)?.focus();
      } catch {
        setError({ message: "We couldn’t send that. Check your connection and try again." });
      }
    });
  }

  if (done) {
    const label = topics.find((t) => t.id === topic)!.label.toLowerCase();
    return (
      <div className="flex flex-col items-start gap-4.5 py-6">
        <svg width="96" height="96" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="48" className="fill-sun" />
          <path d="M28 52l15 15 30-33" className="fill-none stroke-ink" strokeWidth="8" />
        </svg>
        <h2 ref={result} tabIndex={-1} className="text-sub outline-none">
          {day.weekday}, {day.date} at {unsplit(time)}. Thank you.
        </h2>
        <p className="max-w-[28em] text-lead">
          We’ll text you to confirm. We’ll talk about{" "}
          {topic === "not-sure" ? "what you’d like to change" : label}. Bring a list of any
          medicines you take, and come without makeup if you can.
        </p>
        <button
          type="button"
          onClick={() => setDone(false)}
          className="choice px-5 py-3 font-semibold"
        >
          Change this request
        </button>
      </div>
    );
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className="flex flex-col gap-[34px]">
      {about && (
        <p className="rounded-panel bg-mist px-5 py-4">
          <span className="font-semibold">You were looking at</span> {about}
        </p>
      )}
      <fieldset>
        <legend className={heading}>What would you like to talk about?</legend>
        <div className="flex flex-wrap gap-2.5">
          {topics.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={t.id === topic}
              onClick={() => setTopic(t.id)}
              className="choice px-4 py-[9px]"
            >
              {t.label}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className={heading}>Which day suits you?</legend>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(92px,1fr))] gap-2.5">
          {days.map((d) => (
            <button
              key={d.id}
              type="button"
              aria-pressed={d.id === day.id}
              onClick={() => pickDay(d)}
              className="choice px-1.5 py-2.5 leading-tight"
            >
              <span className="block text-fine">{d.short}</span>
              <span className="block text-[21px] font-semibold">{d.date}</span>
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className={heading}>What time?</legend>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(104px,1fr))] gap-2.5">
          {day.times.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={t === time}
              onClick={() => setTime(t)}
              className="choice px-1.5 py-[9px]"
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-4.5">
        <label className="min-w-0 font-semibold">
          Your name
          <input
            name="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={error?.field === "name"}
            aria-describedby="booking-error"
            className="field"
          />
        </label>
        <label className="min-w-0 font-semibold">
          Mobile number
          <input
            name="phone"
            type="tel"
            autoComplete="tel-national"
            maxLength={30}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={error?.field === "phone"}
            aria-describedby="booking-error"
            className="field"
          />
        </label>
      </div>
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div>
        <button
          type="submit"
          disabled={sending}
          className="w-full rounded-press bg-ink px-5 py-[17px] text-[20px] font-semibold text-white disabled:opacity-70"
        >
          {sending ? "Sending" : `Request ${day.weekday} at ${unsplit(time)}`}
        </button>
        <p
          id="booking-error"
          role="alert"
          className="mt-3 min-h-[1.5em] text-small font-semibold text-error"
        >
          {error?.message}
        </p>
        <p className="text-fine text-slate">
          Please keep medical details for your visit. We’ll only text you about this appointment.
        </p>
      </div>
    </form>
  );
}
