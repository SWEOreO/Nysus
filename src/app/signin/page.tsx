import SignInPage from "@/components/SignInPage";
import { Metadata } from "next";

const title = "Nysus Pro | Sign In";
const description =
  "Event Planning is hard. Make your life easier with our PM tool that solves all your planning needs. Made specifically for luxury event planners and teams.";

const images = "https://www.nysus.app/images/wedding.jpg";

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
export default async function SignIn() {
  return <SignInPage />;
}
