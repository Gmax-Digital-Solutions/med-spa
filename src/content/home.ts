import type { Feeling } from "./treatments";

export const home = {
  hero: {
    title: "You, on your best day.",
    text: "Walk into the room without thinking about your skin. That’s what we’re here for.",
  },
  laugh: {
    title: "Still laugh like this.",
    text: "Your face tells people who you are. We work lightly, so friends notice you look well and can’t quite say why.",
  },
  finder: {
    title: "How do you want to feel?",
    cta: "Talk to us about it",
    /** `treatment` is the slug passed to the booking form. */
    answers: {
      Rested: {
        feel: "For when you slept fine and people still ask if you’re tired.",
        how: "We’d usually look at wrinkle relaxers first. They soften frown lines and crow’s feet, and wear off over three to four months.",
        treatment: "wrinkle-relaxers",
      },
      "Bare-faced": {
        feel: "For mornings when sunscreen is all you want to put on.",
        how: "We’d usually look at light therapy for sun spots. It isn’t suitable for tanned or very dark skin, so we check yours first.",
        treatment: "light-therapy",
      },
      Calm: {
        feel: "For the heat, the wine, the big meeting, and skin that stays quiet.",
        how: "We’d usually look at vascular laser for redness and small visible vessels. It often takes more than one visit.",
        treatment: "vascular-laser",
      },
      "Myself again": {
        feel: "For when the mirror hasn’t caught up with how you feel.",
        how: "We’d usually look at a small amount of hyaluronic acid filler, which restores lost shape and fades gradually.",
        treatment: "filler",
      },
      Smooth: {
        feel: "For sitting close, in good light, without turning your head.",
        how: "We’d usually look at microneedling for acne scars and texture. Skin changes slowly, over several months.",
        treatment: "microneedling",
      },
      Carefree: {
        feel: "For saying yes to the beach without planning ahead.",
        how: "We’d usually look at laser hair removal. Expect six to eight visits, with less regrowth each time.",
        treatment: "laser-hair-removal",
      },
    } satisfies Record<Feeling, { feel: string; how: string; treatment: string }>,
  },
  care: {
    title: "Nothing happens until you feel sure.",
    text: [
      "The first visit is a conversation. You’ll know who is treating you, what it costs and what could go wrong before you decide.",
      "A physician approves every plan. If something isn’t right for you, we’ll say so.",
    ],
  },
  space: {
    title: "An hour that belongs to you.",
    text: "Quiet rooms, soft light, and nobody rushing you out the door.",
    questions: [
      {
        q: "Will people be able to tell?",
        a: "We start with less and look again two weeks later. Adding a little is easy. Undoing too much isn’t.",
      },
      {
        q: "Do you treat every skin tone?",
        a: "Yes. Some lasers aren’t safe for every skin tone, or for a fresh tan, so we choose the treatment after looking at your skin.",
      },
      {
        q: "What if I’m pregnant or breastfeeding?",
        a: "We’ll wait on injectables and lasers, and talk through what can be done in the meantime.",
      },
    ],
  },
  finale: { title: "Come as you are.", cta: "Book a first conversation" },
};
