import type { ImageKey } from "@/config/images";

/**
 * The treatment menu. Prices here feed the home page, the treatments page and the
 * booking form, so each one is typed once. Add `page` to give a treatment its own page.
 */
export const feelings = [
  "Rested",
  "Bare-faced",
  "Calm",
  "Myself again",
  "Smooth",
  "Carefree",
] as const;
export type Feeling = (typeof feelings)[number];

export const topics = [
  { id: "fine-lines", label: "Fine lines" },
  { id: "sun-spots", label: "Sun spots" },
  { id: "redness", label: "Redness" },
  { id: "lost-volume", label: "Lost volume" },
  { id: "acne-scars", label: "Acne scars" },
  { id: "unwanted-hair", label: "Unwanted hair" },
  { id: "not-sure", label: "I’m not sure" },
] as const;
export type TopicId = (typeof topics)[number]["id"];

export type TreatmentPage = {
  headline: string;
  intro: string;
  image: ImageKey;
  estimator?: {
    title: string;
    intro: string;
    note: string;
    areas: { id: string; name: string; where: string; price: number; chosen?: boolean }[];
  };
  timeline: { when: string; what: string }[];
  refuse: string[];
  risks: string;
  urgent: string;
};

export type Treatment = {
  slug: string;
  name: string;
  summary: string;
  /** Starting price in dollars. */
  from: number;
  time: string;
  recovery: string;
  feelings: Feeling[];
  topic: TopicId;
  page?: TreatmentPage;
};

export const treatments: Treatment[] = [
  {
    slug: "wrinkle-relaxers",
    name: "Wrinkle relaxers",
    summary: "Softens frown lines, forehead lines and crow’s feet.",
    from: 260,
    time: "about 20 minutes",
    recovery: "Most people go straight back to work.",
    feelings: ["Rested"],
    topic: "fine-lines",
    page: {
      headline: "Look as rested as you feel.",
      intro:
        "Wrinkle relaxers soften the lines made by frowning, squinting and raising your brows. Your face still moves. It just creases less.",
      image: "hero",
      estimator: {
        title: "Work out your price",
        intro:
          "Choose the areas that bother you. You pay per area, so there’s no guessing about units.",
        note: "An estimate, including your two-week review. Your injector confirms the price after seeing you, before anything starts.",
        areas: [
          { id: "forehead", name: "Forehead", where: "Lines across the brow", price: 280 },
          {
            id: "frown",
            name: "Frown lines",
            where: "Between the eyebrows",
            price: 260,
            chosen: true,
          },
          {
            id: "crows",
            name: "Crow’s feet",
            where: "Outer corners of both eyes",
            price: 290,
            chosen: true,
          },
          { id: "lip", name: "Lip flip", where: "Along the upper lip", price: 140 },
        ],
      },
      timeline: [
        {
          when: "The day itself",
          what: "The injections take around ten minutes. Small bumps settle within the hour. Skip the gym until tomorrow.",
        },
        {
          when: "Days 3 to 7",
          what: "Lines begin to soften. One side can settle before the other, which is normal.",
        },
        {
          when: "Week 2",
          what: "You see the full effect. Come in for your review and we’ll adjust if needed.",
        },
        {
          when: "Months 3 to 4",
          what: "Movement returns gradually. Repeat it, or don’t. Your lines won’t be worse for stopping.",
        },
      ],
      refuse: [
        "You’re pregnant or breastfeeding",
        "You have a condition that affects nerves or muscles, such as myasthenia gravis",
        "You have a skin infection where we’d inject",
        "You’ve reacted to a botulinum toxin product before",
      ],
      risks:
        "Bruising and a mild headache are the most common. A drooping eyelid can happen and usually clears within weeks.",
      urgent:
        "Rarely, the effect spreads beyond the treated area. If you have trouble swallowing, speaking or breathing, call 911.",
    },
  },
  {
    slug: "filler",
    name: "Hyaluronic acid filler",
    summary: "Restores shape to cheeks, lips and folds, a little at a time.",
    from: 750,
    time: "about 45 minutes",
    recovery: "Allow a few days of swelling.",
    feelings: ["Myself again"],
    topic: "lost-volume",
  },
  {
    slug: "filler-dissolving",
    name: "Filler dissolving",
    summary: "Reduces hyaluronic acid filler you’re unhappy with, ours or not.",
    from: 250,
    time: "about 30 minutes",
    recovery: "Allow a day or two of swelling.",
    feelings: ["Myself again"],
    topic: "not-sure",
  },
  {
    slug: "light-therapy",
    name: "Light therapy (IPL)",
    summary: "Targets sun spots and uneven tone. Not for tanned or very dark skin.",
    from: 350,
    time: "about 30 minutes",
    recovery: "Spots darken before they fade.",
    feelings: ["Bare-faced"],
    topic: "sun-spots",
  },
  {
    slug: "vascular-laser",
    name: "Vascular laser",
    summary: "Reduces redness and small visible vessels.",
    from: 300,
    time: "about 30 minutes",
    recovery: "Allow one to three days of redness.",
    feelings: ["Calm"],
    topic: "redness",
  },
  {
    slug: "laser-hair-removal",
    name: "Laser hair removal",
    summary: "Reduces regrowth over six to eight visits.",
    from: 95,
    time: "15 to 60 minutes",
    recovery: "No time off needed.",
    feelings: ["Carefree"],
    topic: "unwanted-hair",
  },
  {
    slug: "microneedling",
    name: "Microneedling",
    summary: "Improves acne scars, pores and texture over several months.",
    from: 325,
    time: "about an hour",
    recovery: "Allow two to three days of redness.",
    feelings: ["Smooth"],
    topic: "acne-scars",
  },
  {
    slug: "chemical-peel",
    name: "Chemical peel",
    summary: "Lifts dullness and helps with breakouts.",
    from: 160,
    time: "about 30 minutes",
    recovery: "Allow up to a week of flaking.",
    feelings: ["Smooth", "Bare-faced"],
    topic: "not-sure",
  },
  {
    slug: "clinical-facial",
    name: "Clinical facial",
    summary: "Deep cleansing, extractions and hydration.",
    from: 140,
    time: "about an hour",
    recovery: "No time off needed.",
    feelings: ["Calm", "Bare-faced"],
    topic: "not-sure",
  },
];

export const treatmentsPage = {
  headline: "Start with the feeling.",
  intro:
    "You don’t need to know the name of a treatment. Tell us what you’d like to feel, and see what usually helps.",
  note: "Prices are starting points. You’ll have a written price before anything begins.",
  closing: {
    title: "Not sure? Most people aren’t.",
    text: "That’s what the first conversation is for.",
  },
};

export const findTreatment = (slug?: string) => treatments.find((t) => t.slug === slug);
