import OnboardingPage from "@/components/OnboardingPage";
import { Metadata } from "next";

const title = "Nysus Pro | App - Welcome";
const description = "";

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

//TODO: fix this in the future;
export default async function Onboarding() {
  // const supabase = await createClient();
  // const {
  //   data: { user },
  // } = await supabase.auth.getUser();

  // if (!user) {
  //   redirect("/signin");
  // }

  // // Check if user is already onboarded and if welcome email was sent
  // const { data: profile } = await supabase
  //   .from("profiles")
  //   .select("*")
  //   .eq("id", user?.id)
  //   .single();

  // // If already onboarded, redirect to app
  // if (profile?.onboarded) {
  //   redirect("/app/profile");
  // }

  // // Send welcome email if not sent yet
  // if (profile && !profile.welcome_email_sent) {
  //   try {
  //     await sendEmail({
  //       template: EmailTemplate.WELCOME,
  //       to: user.email!,
  //       firstName: user.user_metadata?.first_name || null,
  //     });

  //     // Update the profile to mark email as sent
  //     await supabase
  //       .from("profiles")
  //       .update({ welcome_email_sent: true })
  //       .eq("id", user.id);
  //   } catch (error) {
  //     console.error("Failed to send welcome email:", error);
  //     // Don't block the page load if email fails
  //   }
  // }

  return <OnboardingPage  />;
}
