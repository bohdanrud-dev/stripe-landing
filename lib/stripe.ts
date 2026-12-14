import Stripe from "stripe";

let client: Stripe | null = null;

/** Lazily creates the Stripe client so builds work without a key. */
export function stripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
  if (!key.startsWith("sk_test_") && process.env.NODE_ENV !== "production") {
    console.warn("Warning: using a non-test Stripe key in development");
  }
  return (client ??= new Stripe(key));
}

export function siteUrl(req: Request): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin;
}
