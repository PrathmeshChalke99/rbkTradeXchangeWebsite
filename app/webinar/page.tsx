import type { Metadata } from "next";
import { StickyBar } from "@/components/webinar/hero";
import { Journey, ProCategories, ProFinalCta, ProHero, Ticker } from "@/components/webinar/pro";
import { Faq, Learn, Team } from "@/components/webinar/sections";
import { MotionRoot } from "@/components/webinar/ui";
import { webinar } from "@/lib/webinar-config";

export const metadata: Metadata = {
  title: "Trade Finance Webinar | RBK TradeXchange",
  description: `A live ${webinar.durationLabel} webinar on trade finance for importers and exporters: pre-shipment, post-shipment and LC finance. Seat fee ₹${webinar.fee} only.`,
};

export default function WebinarPage() {
  return (
    <MotionRoot>
      <ProHero />
      {/* <Ticker /> */}
      <ProCategories />
      <Journey />
      <Learn />
      <Team />
      <Faq />
      <ProFinalCta />
      <StickyBar />
    </MotionRoot>
  );
}
