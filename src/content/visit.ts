import type { ImageKey } from "@/config/images";

export const visit = {
  headline: "Come in out\nof the sun.",
  phoneNote: "Calls answered during clinic hours",
  roomsTitle: "Quiet from the front door in",
  rooms: [
    { image: "gardenLounge", caption: "The garden lounge, for before" },
    { image: "treatmentRoom", caption: "Your room, with a door that closes" },
  ] satisfies { image: ImageKey; caption: string }[],
  beforeTitle: "Before you come",
  before: [
    "Bring a list of medicines and supplements you take.",
    "Tell us about allergies, past treatments and any chance you could be pregnant.",
    "Come without makeup if you can. We have a mirror and wipes if not.",
    "Don’t stop a prescribed medicine for us. Ask the doctor who prescribed it first.",
  ],
  closing: { title: "See you soon." },
};
