import Events from "@/components/Events";
import AppLayout from "@/components/Layouts/AppLayout";
import { EventsProvider } from "@/context/providers/EventsProvider";
import { Metadata } from "next";
const title = "Nysus Pro | App";
const description =
  "Nysus Pro App Editor. Collaborate with your team and share your ideas.";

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

export default async function AppPage() {
  return (
    <AppLayout hasEventBg>
      <EventsProvider>
        <Events />
      </EventsProvider>
    </AppLayout>
  );
}
