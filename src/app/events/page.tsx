import AllNysusEventsPage from "@/components/AllNysusEvents";
import { createClient } from "@supabase/supabase-js";
import { Metadata } from "next";

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const title = "Nysus Pro Events";
const description = "All of the Nysus Branded Events. All in one place.";

const images = "https://www.nysus.app/images/culture.jpg";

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

async function getEvents() {
  const { data: events, error } = await supabase
    .from("events")
    .select("*")
    .eq("is_visible", true)
    .not("url_slug", "is", null)
    .neq("url_slug", "");

  return { events, error };
}

export default async function NysusEvents() {
  const { events, error } = await getEvents();

  return <AllNysusEventsPage events={events ?? []} />;
}

// Enable ISR (Revalidate every 60* seconds)
export const revalidate = 240;
