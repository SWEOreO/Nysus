import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      email,
      name,
      companyName,
      companySize,
      location,
      jobTitle,
      howDidYouHearAboutUs,
      interestedFeatures,
      additionalComments,
      subscribeToNewsletter,
    } = body;

    // Basic server-side validation
    if (!email || !name || !companyName || !companySize) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('waitlist')
      .insert([
        {
          email,
          name,
          company_name: companyName,
          company_size: companySize,
          location,
          job_title: jobTitle,
          how_did_you_hear_about_us: howDidYouHearAboutUs,
          interested_features: interestedFeatures,
          additional_comments: additionalComments,
          subscribe_to_newsletter: subscribeToNewsletter,
        }
      ])
      .select()
      .single();

    if (error) {
      // Handle duplicate email error
      if (error.code === '23505') {
        return NextResponse.json(
          { message: "This email is already registered on the waitlist" },
          { status: 400 }
        );
      }
      throw error;
    }

    return NextResponse.json(
      { message: "Successfully joined waitlist", data },
      { status: 200 }
    );
  } catch (error) {
    console.error("Waitlist submission error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
} 