/**
 * Trade Finance webinar: the one place to edit the date, fee and payment link.
 */
export const webinar = {
  title: "Trade Finance Webinar",
  /** ISO date with the Indian offset. Edit this to your real webinar time. */
  startsAt: "2026-12-20T18:00:00+05:30",
  durationLabel: "90 min",
  durationLong: "90 Minutes",
  modeLabel: "Live online",
  /** fee in INR (shown on the page; the amount itself is set on your Cashfree Payment Form) */
  fee: 99,
  currency: "INR",
  /** used only by the optional /api/webinar routes */
  orderPrefix: "RBKWEB",
  /** Your Cashfree Payment Form link (Cashfree dashboard > Payment Forms). Set NEXT_PUBLIC_CASHFREE_FORM_URL. */
  paymentFormUrl: process.env.NEXT_PUBLIC_CASHFREE_FORM_URL ?? "",
} as const;

const fmt = (o: Intl.DateTimeFormatOptions) =>
  new Date(webinar.startsAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", ...o });

/** e.g. "Sun, 20 Dec 2026, 6:00 pm IST" */
export function webinarDateLabel() {
  return (
    fmt({ weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true }) +
    " IST"
  );
}

/** e.g. "Sun, 20 Dec" */
export const webinarDay = () => fmt({ weekday: "short", day: "numeric", month: "short" });

/** e.g. "6:00 PM" */
export const webinarTime = () =>
  fmt({ hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase();
