import type { Metadata } from "next";
import { ShipHero } from "@/components/platform/heroes-ship";
import { ShipTracker } from "@/components/platform/ship-tracker";
import { AlertStack, ControlTower, HowSteps } from "@/components/platform/ship-showcase";
import { BrowserFrame, FocusShot } from "@/components/platform/frames";
import {
  Band,
  BandHeading,
  CapabilityRows,
  ClosingCta,
  SplitRow,
} from "@/components/platform/blocks";
import {
  BoxIcon,
  DocStackIcon,
  NetworkIcon,
  ShipIcon,
  SparkleIcon,
  SyncIcon,
} from "@/components/platform/icons";
import { shots } from "@/lib/platform-assets";

export const metadata: Metadata = {
  title: "Shipment Tracking | RBK TradeXchange",
  description:
    "Track a shipment by container number, bill of lading or booking number. See the route, vessel and every milestone to delivery.",
};

export default function ShipmentTrackingPage() {
  return (
    <>
      <ShipHero />

      <Band tone="white" id="track">
        <BandHeading
          eyebrow="Track now"
          title="Enter a number. See the journey."
          text="Choose how you want to search, then follow the route on the map."
        />
        <ShipTracker />
      </Band>

      <Band tone="paper" id="how">
        <BandHeading eyebrow="How it works" title="Three steps to your shipment's journey." center />
        <HowSteps />
      </Band>

      <Band tone="night" id="tower">
        <BandHeading
          dark
          eyebrow="Your control tower"
          title="Every shipment, at a glance."
          text="Filter containers, B/Ls and bookings and watch each milestone land. Example data shown."
        />
        <div className="grid items-start gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
          <ControlTower />
          <AlertStack />
        </div>
      </Band>

      <Band tone="white">
        <BandHeading
          eyebrow="Inside the portal"
          title="Tracking that stays with your trade."
        />
        <CapabilityRows
          cols={3}
          items={[
            { icon: BoxIcon, title: "Three ways to search", text: "Container, B/L or booking number." },
            { icon: ShipIcon, title: "Route and vessel", text: "See where the cargo is on the map." },
            { icon: SyncIcon, title: "Live milestones", text: "From booking to delivery, step by step." },
            { icon: SparkleIcon, title: "ETA you can plan on", text: "Know when it lands and prepare in time." },
            { icon: DocStackIcon, title: "Linked to documents", text: "Open the trade documents from the shipment." },
            { icon: NetworkIcon, title: "Your logistics partners", text: "Shipments tied to the partners in your network." },
          ]}
        />
      </Band>

      <Band tone="paper">
        <SplitRow
          eyebrow="Logistics network"
          title="Your logistics partners, in one place."
          text="Domestic and international transporters sit beside your buyers and suppliers, so every shipment has a clear owner."
          visual={
            <BrowserFrame url="dashboard.rbktradexchange.com">
              <FocusShot shot={shots.logistics} focus={0} aspect={4 / 3} />
            </BrowserFrame>
          }
        />
      </Band>

      <ClosingCta
        title="Follow every shipment with confidence."
        text="Log in to track your own containers, B/Ls and bookings."
        primary={{ label: "Log in to the portal", href: "https://dashboard.rbktradexchange.com/auth/login" }}
        secondary={{ label: "Talk to our team", href: "/contact" }}
      />
    </>
  );
}
