import { NextResponse } from "next/server";
import { webinar } from "@/lib/webinar-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const orderId = new URL(req.url).searchParams.get("order_id") ?? "";
  // only our own webinar orders, and only safe characters
  if (!new RegExp(`^${webinar.orderPrefix}_[A-Za-z0-9_-]{6,40}$`).test(orderId)) {
    return NextResponse.json({ error: "Invalid order." }, { status: 400 });
  }
  const appId = process.env.CASHFREE_APP_ID;
  const secret = process.env.CASHFREE_SECRET_KEY;
  if (!appId || !secret) {
    return NextResponse.json({ error: "Payments are not configured." }, { status: 503 });
  }
  const base =
    process.env.CASHFREE_ENV === "production"
      ? "https://api.cashfree.com/pg"
      : "https://sandbox.cashfree.com/pg";

  const res = await fetch(`${base}/orders/${encodeURIComponent(orderId)}`, {
    headers: {
      "x-api-version": "2023-08-01",
      "x-client-id": appId,
      "x-client-secret": secret,
    },
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }
  // PAID | ACTIVE (not paid yet) | EXPIRED | TERMINATED ...
  return NextResponse.json({
    orderId,
    status: data.order_status as string,
    name: data.customer_details?.customer_name ?? null,
  });
}
