import AppLayout from "@/components/Layouts/AppLayout";
import { Metadata } from "next";
import TeamSection from "./TeamSection";

const title = "Nysus Pro | App - Team";
const description = "Nysus Pro app team page. Manage your team.";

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
export default function TeamPage() {
  return (
    <AppLayout>
      <TeamSection />
    </AppLayout>
  );
}
