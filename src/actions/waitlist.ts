'use server'

import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Define a schema for validation
const waitlistSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
  companyName: z.string().min(1),
  companySize: z.string().min(1),
  location: z.string().optional(),
  jobTitle: z.string().optional(),
  howDidYouHearAboutUs: z.string().optional(),
  interestedFeatures: z.array(z.string()).optional(),
  additionalComments: z.string().optional(),
  subscribeToNewsletter: z.boolean().optional(),
});

export async function joinWaitlist(formData: FormData | Record<string, any>) {
  try {
    // Handle both FormData and direct object submission
    const rawData = formData instanceof FormData 
      ? Object.fromEntries(formData.entries())
      : formData;
    
    // Parse and validate the input
    const result = waitlistSchema.safeParse(rawData);
    
    if (!result.success) {
      return { 
        success: false, 
        message: "Missing or invalid fields", 
        errors: result.error.flatten().fieldErrors 
      };
    }
    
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
    } = result.data;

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
        return {
          success: false,
          message: "This email is already registered on the waitlist"
        };
      }
      throw error;
    }

    return {
      success: true,
      message: "Successfully joined waitlist",
      data
    };
  } catch (error) {
    console.error("Waitlist submission error:", error);
    return {
      success: false,
      message: "Internal server error"
    };
  }
} 