import type { PaletteId } from "./palettes";

/**
 * START HERE. Everything that changes from one clinic to the next.
 * The wording of each page lives in src/content, photos in src/config/images.ts,
 * and colours in src/config/palettes.ts.
 */
export const site = {
  name: "Breezeway",
  /** Used in browser tabs and search results. */
  legalName: "Breezeway Skin Clinic",
  description:
    "A med spa in Sarasota, Florida. Light-handed skin treatments, planned with a physician and priced before you start.",
  palette: "gulf" as PaletteId,

  /** Gliding mouse-wheel scroll. Set to false for the browser's own. */
  smoothScroll: true,

  /* Sample contact details. The 555-01xx numbers are reserved for fiction. */
  contact: {
    phone: "(941) 555-0142",
    afterHoursPhone: "(941) 555-0143",
    email: "hello@example.com",
    street: "100 Sample Street",
    city: "Sarasota",
    state: "Florida",
    /** Leave empty to search for the city instead. */
    mapsUrl: "",
  },

  hours: ["Tuesday to Friday, 9 to 7", "Saturday, 9 to 3"],
  closed: "Closed Sunday and Monday",
  access: ["Free parking by the front door", "Step-free entrance and restroom"],

  /** The state register where people can check a clinician's license. */
  licenseLookup: {
    label: "Check any Florida license",
    url: "https://mqa-internet.doh.state.fl.us/MQASearchServices/Home",
  },

  booking: {
    /**
     * Already use Boulevard, Zenoti, Vagaro or similar? Paste the booking link here
     * and every booking button on the site goes there instead of the built-in form.
     */
    externalUrl: "",
    minutes: 45,
    price: 75,
    /** IANA time zone, so "tomorrow" means tomorrow at the clinic. */
    timeZone: "America/New_York",
    /** Holidays and other days off, as year-month-day. */
    closedDates: ["2026-12-24", "2026-12-25", "2027-01-01"],
    /** How many open days to offer. */
    daysShown: 5,
    /** Start times by weekday: 0 is Sunday, 6 is Saturday. Leave a day out to close it. */
    slots: {
      2: ["9:00 am", "11:30 am", "1:45 pm", "4:00 pm", "6:00 pm"],
      3: ["9:00 am", "11:30 am", "1:45 pm", "4:00 pm", "6:00 pm"],
      4: ["9:00 am", "11:30 am", "1:45 pm", "4:00 pm", "6:00 pm"],
      5: ["9:00 am", "11:30 am", "1:45 pm", "4:00 pm", "6:00 pm"],
      6: ["9:00 am", "10:15 am", "11:30 am", "1:45 pm"],
    } as Record<number, string[]>,
  },

  /** Shown in the full-screen menu and the footer. */
  nav: [
    { label: "Home", href: "/" },
    { label: "Treatments", href: "/treatments" },
    { label: "About us", href: "/about" },
    { label: "Visit", href: "/visit" },
    { label: "Aftercare", href: "/aftercare" },
  ],
  bookingLabel: "Come and talk",

  /** Who built it. Used by the demo notes and the "Make it yours" panel. */
  agency: { name: "GMAX", url: "https://gmaxdigitals.com" },
};

export const firstVisit = `${site.booking.minutes} minutes, $${site.booking.price}, taken off your first treatment.`;
