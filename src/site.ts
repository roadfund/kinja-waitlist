// The public address of the site, used for share previews and canonical links.
// Deployed builds, previews included, point at the live domain so shared links and canonicals never
// carry a *.vercel.app address. NEXT_PUBLIC_SITE_URL overrides it; local dev uses localhost.
const productionUrl = "https://waitlist.kinja.app";

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL) return productionUrl;
  return "http://localhost:3000";
}

export const site = {
  name: "Kinja",
  url: resolveSiteUrl(),
  title: "Kinja: the operating system for Africa's agricultural value chains",
  description: "Kinja records every purchase and handoff of your produce, from the farmer to the buyer. Join the waitlist for early access.",
} as const;
