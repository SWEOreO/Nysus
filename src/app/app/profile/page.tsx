import { getCurrentUserProfile } from "@/actions/profileActions";
import AppLayout from "@/components/Layouts/AppLayout";
import ProfilePage from "@/components/ProfilePage/ProfilePage";
import { Metadata } from "next";

const title = "Nysus Pro | Profile";
const description = "Nysus Pro user profile page.";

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

export default async function Profile() {
  const profileData = await getCurrentUserProfile();

  return (
    <AppLayout $isDark>
      <ProfilePage profileData={profileData} />
    </AppLayout>
  );
}
