import { NextResponse } from "next/server";
import { ContactSchema } from "@/lib/contact";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const parsed = ContactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }
  const { name, email, message } = parsed.data;
  // Here the message would be emailed (Resend, SMTP) or saved to a CRM.
  console.log(`Contact form: ${name} <${email}>: ${message.slice(0, 200)}`);
  return NextResponse.json({ ok: true });
}
