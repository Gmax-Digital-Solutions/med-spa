# Breezeway: demo med spa website built by GMAX Digital Solutions

Breezeway Skin Clinic is a **fictional** clinic. This is a portfolio demo of a med spa
website for Florida, built so it can become a real clinic's site by editing a few files.

> **All content is sample data.** Prices, contact details, staff and policies are invented,
> and the pictures are illustrative. Footers say so, and search engines are kept out.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

**Windows:** double-click `start.cmd`. It installs what's needed the first time, then opens
the site at <http://localhost:3010>.

**Any computer:**

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. If another project is using that port, the terminal
shows the address it chose instead.

## Make it a client's

See [CUSTOMIZE.md](CUSTOMIZE.md). In short:

| To change                                 | Edit                        |
| ----------------------------------------- | --------------------------- |
| Name, address, hours, booking times, menu | `src/config/site.ts`        |
| Colors                                    | `src/config/palettes.ts`    |
| Photos                                    | `src/config/images.ts`      |
| Treatments and prices                     | `src/content/treatments.ts` |
| Wording of each page                      | `src/content/*.ts`          |

## The "Make it yours" panel

While `DEMO_MODE` is on, visitors can type their clinic's name and city and switch colors.
It changes only what they see. You can send someone a ready-made version:

```text
https://your-demo-address/?clinic=Harbor+Skin&city=Tampa,+Florida&palette=grove
```

`palette` is `gulf`, `grove`, `orchid` or `cobalt`.

## Stack

Next.js 16 (App Router, Server Actions), React 19, TypeScript, Tailwind CSS 4, GSAP with
ScrollTrigger, Lenis smooth scroll, Zod, and Resend for optional booking email. Vitest and ESLint for checks.
There is no database.

| Command             | What it does                                                      |
| ------------------- | ----------------------------------------------------------------- |
| `npm run dev`       | Runs the site while you edit                                      |
| `npm test`          | Checks color contrast, that every photo exists, and booking rules |
| `npm run typecheck` | Catches mistakes in the config and content files                  |
| `npm run lint`      | Code checks                                                       |
| `npm run build`     | Builds the live version                                           |

## Credits

Familjen Grotesk is used under the SIL Open Font License (`src/fonts/LICENSE.txt`).
