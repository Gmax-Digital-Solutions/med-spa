/** Demo unless DEMO_MODE is exactly "false", so a missing setting can never look live. */
export const isDemo = process.env.DEMO_MODE !== "false";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);
