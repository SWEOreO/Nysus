'use server'

import { EmailTemplate } from '@/components/Email';
import { sendEmail } from '@/lib/email';
import { createClient } from "@/utils/supabase/server";

export type JoinFormData = {
  email: string;
  firstName: string;
  lastName: string;
  jobTitle: string | null;
  companyName: string;
  companySize: string;
  eventsPerYear: string | null;
  eventType: string | null;
  averageAttendees: string | null;
  sellsTickets: string;
  revenueRange: string | null;
  paymentProcessor: string | null;
  painPoint: string | null;
  interestedInBeta: boolean;
  preferredContact: string | null;
  marketingConsent: boolean;
  referralSource: string | null;
}

type JoinFormResponse = {
  success: boolean;
  message: string;
}

export async function submitJoinForm(data: JoinFormData): Promise<JoinFormResponse> {
  try {
    const supabase = await createClient();
    
    // Insert data into join_form_submissions table
    const { error } = await supabase
      .from('join_form_submissions')
      .insert([
        {
          email: data.email,
          first_name: data.firstName,
          last_name: data.lastName,
          job_title: data.jobTitle,
          company_name: data.companyName,
          company_size: data.companySize,
          events_per_year: data.eventsPerYear,
          event_type: data.eventType,
          average_attendees: data.averageAttendees,
          sells_tickets: data.sellsTickets,
          revenue_range: data.revenueRange,
          payment_processor: data.paymentProcessor,
          pain_point: data.painPoint,
          interested_in_beta: data.interestedInBeta,
          preferred_contact: data.preferredContact,
          marketing_consent: data.marketingConsent,
          referral_source: data.referralSource,
          created_at: new Date().toISOString()
        }
      ])

    if (error) {
      console.error('Error submitting join form:', error)
      throw new Error(error.message);
    }

    // Send email notification
    try {
      await sendEmail({
        template: EmailTemplate.JOIN_FORM,
        to: ['contact@nysus.app', 'Jeremygiuntoli99@gmail.com'],
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        message: `
          Company: ${data.companyName}\n
          Size: ${data.companySize}\n
          Role: ${data.jobTitle}\n
          Events/Year: ${data.eventsPerYear}\n
          Event Type: ${data.eventType}\n
          Pain Point: ${data.painPoint}\n
          Beta Interest: ${data.interestedInBeta ? 'Yes' : 'No'}\n
          Contact Preference: ${data.preferredContact}
        `
      });
    } catch (emailError) {
      console.error('Error sending join form email:', emailError);
      // Don't return error - form submission was successful
    }

    return {
      success: true,
      message: 'Join request submitted successfully'
    }

  } catch (error: any) {
    console.error('Error in submitJoinForm:', error)
    throw new Error(error?.message ?? "An unexpected error occurred");
  }
} 