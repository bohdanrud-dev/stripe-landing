import { NextResponse } from "next/server";
import { getPlan } from "@/lib/plans";
import { siteUrl, stripe } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const plan = getPlan(body?.plan);
  if (!plan) return NextResponse.json({ error: "Unknown plan" }, { status: 400 });

  try {
    const base = siteUrl(req);
    const session = await stripe().checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: plan.price,
            product_data: { name: `Focus Planner — ${plan.name}`, description: plan.description },
          },
        },
      ],
      metadata: { plan: plan.id },
      allow_promotion_codes: true,
      success_url: `${base}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/#pricing`,
    });
    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not start checkout" }, { status: 500 });
  }
}
