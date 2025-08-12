import JoinForm from "@/components/JoinForm";
import { Metadata } from "next";

const title = "Nysus Pro | Join Beta";
const description =
  "Join the Nysus Pro beta program and help shape the future of event booking. Get early access to our revolutionary platform built specifically for event professionals.";

const images = "https://www.nysus.app/images/social.png";

export const metadata: Metadata = {
  title,
  description,
  robots: {
    index: false,
    follow: false,
  },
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

export default function JoinPage() {
  return <JoinForm />;
}
