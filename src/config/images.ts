/**
 * Every photo on the site. To swap one, put the new file in public/images and change
 * `src`, then update `alt` to describe what is in it. `focus` is the point that stays
 * in view when the photo is cropped (across, then down).
 */
export type SitePhoto = { src: string; alt: string; focus: string; filter?: string };

export const images = {
  hero: {
    src: "/images/hero.jpg",
    alt: "A woman with dark hair in a yellow dress, smiling calmly in late sun beside a breeze-block wall",
    focus: "76% 30%",
  },
  laugh: {
    src: "/images/laugh.jpg",
    alt: "A silver-haired woman laughing with her head back against a sunlit coral wall",
    focus: "38% 0%",
  },
  care: {
    src: "/images/care.jpg",
    alt: "A client sitting in a yellow chair, relaxed and smiling as a clinician listens to her",
    focus: "68% 30%",
  },
  gardenLounge: {
    src: "/images/garden-lounge.jpg",
    alt: "Sunlight through a white breeze-block wall onto a terrazzo floor, with a yellow chair and palms outside",
    focus: "30% 50%",
  },
  lounge: {
    src: "/images/lounge.jpg",
    alt: "A quiet lounge with cream seating, a curved reception desk and warm shelf lighting",
    focus: "50% 60%",
  },
  reception: {
    src: "/images/reception.jpg",
    alt: "A sunlit reception desk in speckled stone with palms and a softly lit curved wall",
    focus: "50% 62%",
  },
  treatmentRoom: {
    src: "/images/treatment-room.jpg",
    alt: "A calm treatment room with a cream recliner under a softly lit arch",
    focus: "50% 60%",
  },
  droplet: {
    src: "/images/droplet.jpg",
    alt: "Pale petals suspended inside a clear, glowing droplet",
    focus: "50% 50%",
  },
  water: {
    src: "/images/water.jpg",
    alt: "Clear droplets floating in soft sea-green light",
    focus: "50% 40%",
    // The original is purple. Remove this line if you swap the photo.
    filter: "hue-rotate(-88deg)",
  },
} satisfies Record<string, SitePhoto>;

export type ImageKey = keyof typeof images;
