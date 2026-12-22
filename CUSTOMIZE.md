# Customizing this site for a clinic

Work down this list. Save a file and the running site updates by itself.

## 1. The clinic (`src/config/site.ts`)

Name, address, phone, hours, first-visit price, menu links and booking times. The first
visit's length and price are typed once and appear everywhere.

- **Closed days:** remove a weekday from `slots`, or add a date to `closedDates`.
- **Existing booking system:** paste its link into `externalUrl`. Every booking button on
  the site then goes there.

## 2. Colors (`src/config/palettes.ts`)

Set `palette` in `site.ts` to `gulf`, `grove`, `orchid` or `cobalt`. For the clinic's own
brand, copy a block, rename it and change the values. Then run `npm test`: it fails if any
text would be hard to read.

## 3. Logo and typeface

The logo is the clinic's name in text. To use an image, replace `<ClinicName />` in
`src/components/layout/header.tsx` and `menu.tsx`, and on the booking page. The browser tab
icon is `src/app/icon.svg`.

For another typeface, put a `.woff2` file in `src/fonts` and point to it in
`src/app/layout.tsx`.

## 4. Photos (`src/config/images.ts`)

Put the new file in `public/images`, change `src`, and describe the picture in `alt`. If a
face gets cropped, adjust `focus`. Use photos at least 2000 pixels wide: the ones here are
smaller and were made for the demo.

## 5. Treatments (`src/content/treatments.ts`)

Add, remove or reprice treatments here. Give one a `page` block, like wrinkle relaxers has,
and it gets its own page with an optional price estimator.

## 6. Words (`src/content`)

One file per page. Replace the staff names in `about.ts` with real people and credentials.

## Before a real clinic goes live

- [ ] Replace every sample: phone numbers, email, address, parking, staff, prices.
- [ ] A licensed provider at the clinic approves all treatment, risk and aftercare wording.
- [ ] A lawyer reviews `src/content/privacy.ts`, and the site's claims against Florida
      advertising rules.
- [ ] **Booking requests contain a name, a phone number and a reason for visiting.** That can
      count as protected health information. Before turning on booking email, confirm the
      email provider will sign a business associate agreement, or use the clinic's own
      booking system through `externalUrl`.
- [ ] The built-in form sends a _request_. It doesn't check a calendar, so two people can ask
      for the same time, and somebody has to confirm by text.
- [ ] Replace the demo photos, or confirm you hold the rights to use them commercially.
- [ ] Set `DEMO_MODE=false` and `NEXT_PUBLIC_SITE_URL` where the site is hosted. That removes
      the panel and demo notes, and lets search engines in.
- [ ] Update the allowed sites in `next.config.ts` (`frame-ancestors`).
