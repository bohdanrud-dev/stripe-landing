import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";

export const runtime = "nodejs";

/**
 * Stripe calls this endpoint after payment. The signature check makes sure
 * the event really comes from Stripe before we fulfil the order.
 * Local testing: `stripe listen --forward-to localhost:3000/api/webhook`
 */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = req.headers.get("stripe-signature");
  if (!secret || !signature) return NextResponse.json({ error: "Missing signature" }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(await req.text(), signature, secret);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.payment_status === "paid") {
      // Fulfilment goes here: send the download link, create the account, etc.
      console.log(
        `Paid: ${session.metadata?.plan} · ${session.customer_details?.email} · ${(session.amount_total ?? 0) / 100} ${session.currency}`,
      );
    }
  }

  return NextResponse.json({ received: true });
}
