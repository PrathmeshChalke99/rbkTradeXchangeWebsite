import { NextResponse } from "next/server";
import { z } from "zod";
import { webinar } from "@/lib/webinar-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  email: z.string().trim().email("Enter a valid email").max(120),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, "").replace(/^(\+91|91)(?=\d{10}$)/, ""))
    .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number")),
  company: z.string().trim().max(120).optional(),
});

function cashfreeBase() {
  return process.env.CASHFREE_ENV === "production"
    ? "https://api.cashfree.com/pg"
    : "https://sandbox.cashfree.com/pg";
}

export async function POST(req: Request) {
  const appId = process.env.CASHFREE_APP_ID;
  const secret = process.env.CASHFREE_SECRET_KEY;
  if (!appId || !secret) {
    return NextResponse.json(
      { error: "Payments are not configured yet. Please contact us." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Check your details." },
      { status: 400 },
    );
  }
  const { name, email, phone, company } = parsed.data;

  const origin = (process.env.SITE_URL || new URL(req.url).origin).replace(/\/$/, "");
  const orderId = `${webinar.orderPrefix}_${Date.now()}_${Math.random()
    .toString(36)
    .slice(2, 8)}`;

  const res = await fetch(`${cashfreeBase()}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-version": "2023-08-01",
      "x-client-id": appId,
      "x-client-secret": secret,
    },
    body: JSON.stringify({
      order_id: orderId,
      // the amount is fixed here on the server
      order_amount: webinar.fee,
      order_currency: webinar.currency,
      customer_details: {
        customer_id: `web_${phone}`,
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
      },
      order_meta: { return_url: `${origin}/webinar?order_id={order_id}` },
      order_note: company ? `Trade Finance Webinar · ${company}` : "Trade Finance Webinar",
      order_tags: { product: "trade-finance-webinar", company: company ?? "" },
    }),
    cache: "no-store",
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.payment_session_id) {
    console.error("Cashfree order error", res.status, data?.message ?? data);
    return NextResponse.json(
      { error: "We could not start the payment. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({
    orderId: data.order_id as string,
    paymentSessionId: data.payment_session_id as string,
    mode: process.env.CASHFREE_ENV === "production" ? "production" : "sandbox",
  });
}
