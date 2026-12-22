/**
 * Colour sets. Pick one in site.ts, or copy a block here and change the values.
 * `npm test` checks that every pairing the site uses stays readable (WCAG AA).
 */
export type Palette = {
  label: string;
  /** Darkest colour: text, dark sections, main buttons. */
  ink: string;
  /** Mid tone: the finder's background and thin rules on dark. */
  sea: string;
  /** Palest tint: quiet sections. */
  mist: string;
  /** The one bright colour: booking, chosen answers, prices. */
  sun: string;
  /** Warm second colour for large areas. */
  coral: string;
  /** Supporting text on white or mist. */
  slate: string;
  /** Hairlines only, never text. */
  rule: string;
  /** The breeze-block pattern. */
  lattice: string;
  /** Link hover. */
  link: string;
};

const sets = {
  gulf: {
    label: "Gulf",
    ink: "#12303A",
    sea: "#6DB9C1",
    mist: "#DDEFEE",
    sun: "#FFC93F",
    coral: "#FF9C96",
    slate: "#3F5A62",
    rule: "#BCD3D3",
    lattice: "#F6FBFA",
    link: "#0B6470",
  },
  grove: {
    label: "Grove",
    ink: "#1D3526",
    sea: "#8FBF8A",
    mist: "#E4F0DE",
    sun: "#FFB45C",
    coral: "#F7A8B4",
    slate: "#465C4C",
    rule: "#C3D6BC",
    lattice: "#F8FCF6",
    link: "#2B6B3F",
  },
  orchid: {
    label: "Orchid",
    ink: "#3A1B40",
    sea: "#BE9BDB",
    mist: "#F2E8F6",
    sun: "#FFC36E",
    coral: "#FF9FB2",
    slate: "#64496B",
    rule: "#DCC8E3",
    lattice: "#FDFAFE",
    link: "#7A2F8C",
  },
  cobalt: {
    label: "Cobalt",
    ink: "#15224F",
    sea: "#7FA8EE",
    mist: "#E2EAFB",
    sun: "#FFD23F",
    coral: "#FF9E80",
    slate: "#465179",
    rule: "#BFCDEC",
    lattice: "#F8FAFF",
    link: "#2747B0",
  },
} satisfies Record<string, Palette>;

export type PaletteId = keyof typeof sets;
export const palettes: Record<PaletteId, Palette> = sets;
export const paletteIds = Object.keys(sets) as PaletteId[];

const swatches = [
  "ink",
  "sea",
  "mist",
  "sun",
  "coral",
  "slate",
  "rule",
  "lattice",
  "link",
] as const;

const block = (selector: string, p: Palette) =>
  `${selector}{${swatches.map((k) => `--c-${k}:${p[k]}`).join(";")}}`;

/** CSS for the page head: the chosen set, plus the others when the demo panel can switch. */
export function paletteCss(active: PaletteId, includeAll: boolean) {
  const css = [block(":root", palettes[active])];
  if (includeAll)
    css.push(...paletteIds.map((id) => block(`:root[data-palette="${id}"]`, palettes[id])));
  return css.join("");
}
