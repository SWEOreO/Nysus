import Waitlist from "@/components/Waitlist/Waitlist";
import { Metadata } from "next";

const title = "Nysus Pro | Join the Waitlist";
const description =
  "Nysus Pro is a game changer. Join our waitlist to revolutionize how you plan, manage, and execute your experiences. Be the first to access our game-changing platform built specifically for the entertainment industry's finest minds. For Producers, by Producers";

const images = "https://www.nysus.app/images/social.png";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: "website",
    title,
    description,
    images,
  },
  twitter: {
    title,
    description,
    card: "summary_large_image",
    site: "@site",
    images,
  },
};

export default function WaitlistPage() {
  return <Waitlist />;
}
