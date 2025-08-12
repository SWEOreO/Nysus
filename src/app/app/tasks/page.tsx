import AppLayout from "@/components/Layouts/AppLayout";
import IssuesPage from "@/components/TasksPage/TasksPage";
import { IssuesProvider } from "@/context/providers/IssuesProvider";
import { Metadata } from "next";

const title = "Nysus Pro | Issues";
const description = "Nysus Pro task page.";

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
export default function Tasks() {
  return (
    <AppLayout>
      <IssuesProvider>
        <IssuesPage />
      </IssuesProvider>
    </AppLayout>
  );
}
