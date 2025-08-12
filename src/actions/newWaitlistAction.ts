'use server'
import { EmailTemplate } from '@/components/Email';
import { sendEmail } from '@/lib/email';
import { createClient } from '@/utils/supabase/server';

export async function subscribeToWaitlist(email: string) {
  if (!email) {
    return { error: "Email is required" };
  }

  try {
    const supabase = await createClient();

    const { error } = await supabase
      .from("new_waitlist")
      .upsert([{ email }], {
      });

    if (error) {
      return { error: error.message ?? "Failed to subscribe" };
    }

     const res = await sendEmail({
        template: EmailTemplate.WAITLIST,
        email,
        to: "contact@nysus.app",
      });
   
      console.log(res);

    return { success: true };
  } catch (error) {
    return { error: 'Internal server error' };
  }
}