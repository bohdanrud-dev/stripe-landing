import Link from "next/link";
import { stripe } from "@/lib/stripe";

export const dynamic = "force-dynamic";

export default async function Success({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  let email: string | null = null;
  let paid = false;

  if (session_id) {
    try {
      const session = await stripe().checkout.sessions.retrieve(session_id);
      paid = session.payment_status === "paid";
      email = session.customer_details?.email ?? null;
    } catch {
      // unknown or invalid session id: show the generic message
    }
  }

  return (
    <main className="hero">
      <h1>{paid ? "Thank you for your purchase!" : "Almost there"}</h1>
      <p>
        {paid
          ? `We've sent your download link${email ? ` to ${email}` : ""}.`
          : "We couldn't confirm the payment yet. If you were charged, you'll receive an email shortly."}
      </p>
      <Link className="btn" href="/">
        Back to the homepage
      </Link>
    </main>
  );
}
