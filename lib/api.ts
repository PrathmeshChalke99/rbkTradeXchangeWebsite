/** Base URL of the RBK TradeXchange backend. Override with NEXT_PUBLIC_API_URL for staging. */
export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://api.rbktradexchange.com/api/auth";

export type WebsiteEnquiryPayload = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  business_activity: string;
  financing: string;
};

/** POST /website-enquiry. Resolves with the server message; throws Error(message) on failure. */
export async function submitWebsiteEnquiry(
  payload: WebsiteEnquiryPayload,
): Promise<string> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}/website-enquiry`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("Couldn't reach the server. Check your connection and try again.");
  }
  let body: { message?: string } | null = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }
  if (!res.ok) {
    throw new Error(body?.message || "Something went wrong. Please try again.");
  }
  return body?.message || "Inquiry submitted successfully";
}
