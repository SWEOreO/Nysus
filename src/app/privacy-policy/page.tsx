import PrivacyPolicy from "@/components/PrivacyPolicy";
import { Metadata } from "next";

const title = "Nysus Pro | Privacy Policy";
const description =
  "Event Planning is hard. Make your life easier with our PM tool that solves all your planning needs. Made specifically for luxury event planners and teams.";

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
export default function PrivacyPolicyPage() {
  return <PrivacyPolicy />;
}
