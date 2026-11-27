/**
 * Site-wide configuration.
 *
 * The production URL falls back to the Vercel domain below.
 * Set NEXT_PUBLIC_SITE_URL in Vercel to override it (for example, with a custom domain).
 */

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://abdullahalshahed.vercel.app"
).replace(/\/$/, "");

export const siteName = "MD. Abdullah Al Shahed — Portfolio";
