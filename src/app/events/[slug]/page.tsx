import NysusEventsPage from "@/components/NysusEventsPage";
import { createClient } from "@supabase/supabase-js";
import { Metadata } from "next";

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const title = "Nysus Pro Presents -  R2R Tour";
const description = "R2R tour. Pull up.";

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

export async function generateStaticParams() {
  const { data: events, error } = await supabase
    .from("events")
    .select("url_slug")
    .eq("is_visible", true);

  if (error) {
    console.error("Error fetching events for static params:", error);
    return [];
  }

  return (events ?? []).map((event) => ({
    slug: String(event.url_slug),
  }));
}

export async function generateMetadata({ params }: any) {
  const { slug } = await params;
  const { data: event, error } = await supabase
    .from("events")
    .select("*")
    .eq("url_slug", slug)
    .eq("is_visible", true)
    .single();

  if (error || !event) {
    // Return default metadata if event not found
    return metadata;
  }

  const newTitle = "Nysus Pro Events | " + event.title;

  const info = {
    title: newTitle,
    images: event.image_url,
    description: event.description,
  };

  return {
    ...metadata,
    ...info,
    openGraph: {
      type: "website",
      ...info,
    },
    twitter: {
      card: "summary_large_image",
      site: "@site",
      ...info,
    },
  };
}

async function getEvent(slug: string) {
  // Fetch the event data from Supabase

  const { data: event, error } = await supabase
    .from("events")
    .select("*")
    .eq("url_slug", slug)
    .eq("is_visible", true)
    .single();

  if (error || !event) {
    throw new Error("Event not found");
  }

  // Check if the event already has a Stripe payment link
  if (event.stripe_payment_link) {
    // Return the event and the existing payment link
    return { event, paymentLink: event.stripe_payment_link };
  }

  // // If no payment link exists, generate a new one
  // const paymentLink = await generateStripePaymentLink(event);

  // // Store the new payment link in the database
  // const { error: updateError } = await supabase
  //   .from("events")
  //   .update({ stripe_payment_link: paymentLink })
  //   .eq("id", event.id);

  // if (updateError) {
  //   throw new Error("Failed to update payment link in database");
  // }

  return { event };
}

export default async function NysusEvents({ params }: any) {
  const { slug } = await params;
  const event = await getEvent(slug);

  return <NysusEventsPage event={event?.event} />;
}

// Enable ISR (Revalidate every 60*5 seconds)
export const revalidate = 300;
