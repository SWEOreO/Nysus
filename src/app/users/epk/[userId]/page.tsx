import EPKView from "@/components/EPK/EPKView";
import { createClient } from "@/utils/supabase/server";
import { Metadata } from "next";
const title = "Nysus Pro";
const description = "Nysus Pro";

const images = "https://www.nysus.app/images/wedding.jpg";

const metadata: Metadata = {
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

export async function generateMetadata({ params }: any) {
  const { userId } = await params;
  const supabase = await createClient();

  const cleanedUserid = decodeURIComponent(userId);
  const username = cleanedUserid.startsWith("@")
    ? cleanedUserid.substring(1)
    : cleanedUserid;

  const { data: userData, error: userError } = await supabase
    .from("profiles")
    .select("id, first_name, last_name")
    .eq("username", username)
    .single();

  if (userError || !userData) {
    return null;
  }

  const { data: epkData, error: epkError } = await supabase
    .from("epks")
    .select("description, banner_image, profile_image")
    .eq("user_id", userData.id)
    .single();

  if (epkError || !epkData) {
    return null;
  }

  const newTitle = "Nysus Pro | @" + username;
  const newDescription =
    epkData?.description ??
    userData?.first_name + " " + userData?.last_name + " | " + username;
  const newImages =
    epkData?.banner_image ??
    epkData?.profile_image ??
    "https://www.nysus.app/images/wedding.jpg";

  return {
    ...metadata,
    title: newTitle,
    description: newDescription,
    images: newImages,
    openGraph: {
      ...metadata.openGraph,
      title: newTitle,
      description: newDescription,
      images: newImages,
    },
  };
}

export default async function EPKPage({ params }: { params: any }) {
  const { userId } = await params;
  const cleanedUserid = decodeURIComponent(userId);
  const username = cleanedUserid.startsWith("@")
    ? cleanedUserid.substring(1)
    : cleanedUserid;

  return <EPKView username={username} />;
}
