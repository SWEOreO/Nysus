import AppLayout from "@/components/Layouts/AppLayout";
import MessagesSectionNew from "@/components/MessagesSection";
import { Metadata } from "next";

const title = "Nysus Pro | Messages";
const description =
  "Nysus Pro messaging app. Communicate with your team, clients, and others in our secure messager.";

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
export default function MessagingPage() {
  return (
    <AppLayout>
      <MessagesSectionNew />
    </AppLayout>
  );
}
