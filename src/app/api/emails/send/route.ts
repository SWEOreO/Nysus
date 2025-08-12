import { accessTokenKey } from "@/constants";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
const { google } = require("googleapis");

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const createEmail = async ({
  to,
  subject,
  body,
}: {
  to: string;
  subject: string;
  body: string;
}) => {
  const emailLines = [`To: ${to}`, `Subject: ${subject}`, "", body];

  console.log(emailLines);

  const email = emailLines.join("\n");

  const res = Buffer.from(email)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  return res;
};

const sendMassEmail = async (
  accessToken: string,
  emailList: Record<string, string>, // @email -> email text
  subject: string,
  google_id: any,
  batchSize: number = 10, // Set the batch size
  failureThreshold: number = 0.3 // Fail if more than 30% emails fail
) => {
  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({ access_token: accessToken });

  const gmail = google.gmail({ version: "v1", auth: oauth2Client });

  // Email details
  const recipients = Object.keys(emailList);
  let totalFailures = 0;

  // Send emails in batches
  for (let i = 0; i < recipients.length; i += batchSize) {
    const batchRecipients = recipients.slice(i, i + batchSize);

    const results = await Promise.allSettled(
      batchRecipients.map(async (recipient) => {
        const rawMessage = await createEmail({
          to: recipient,
          subject: subject,
          body: emailList[recipient],
        });

        try {
          const res = await gmail.users.messages.send({
            userId: "me",
            resource: {
              raw: rawMessage,
            },
          });

          const messageId = res.data.id; // Capture the message ID
          // Log the email in Supabase
          await supabase.from("email_log").insert({
            google_id,
            recipient_email: recipient,
            subject: subject,
            message_id: messageId,
          });
        } catch (error) {
          console.error(`Failed to send email to ${recipient}:`, error);
          throw new Error(`Email to ${recipient} failed`);
        }
      })
    );

    // Handle failed promises in the batch
    results.forEach((result) => {
      if (result.status === "rejected") {
        totalFailures++;
      }
    });

    // Check if the failure threshold is exceeded
    if (totalFailures / recipients.length > failureThreshold) {
      throw new Error(
        "Failure threshold exceeded. Stopping email sending process."
      );
    }

    // Optional: Add a delay between batches to avoid hitting rate limits
    await new Promise((resolve) => setTimeout(resolve, 2000)); // 1-second delay
  }

  if (totalFailures > 0) {
    console.warn(`${totalFailures} emails failed out of ${recipients.length}`);
  }

  return { totalFailures };
};

export async function POST(req: NextRequest) {
  try {
    const { emailList, subject } = await req.json();

    const accessToken = req.cookies.get(accessTokenKey);
    if (!accessToken) {
      return NextResponse.json(
        { error: "No access token provided" },
        { status: 401 }
      );
    }

    const oauth2Client = new google.auth.OAuth2();
    oauth2Client.setCredentials({ access_token: accessToken.value });

    // Verify the access token by fetching user info
    const oauth2 = google.oauth2("v2");
    const userInfo = await oauth2.userinfo.get({
      auth: oauth2Client,
    });

    const user = userInfo.data;

    const googleEmail = user.email;

    // Check if the email domain is a Google Workspace domain
    const isGoogleWorkspace = googleEmail.endsWith("@gmail.com") === false;

    console.log(`Is Google Workspace: ${isGoogleWorkspace}`);

    // Fetch the Supabase user ID using the email from Google
    const { data: userData, error: userError } = await supabase
      .from("users")
      .select("google_id")
      .eq("email", googleEmail)
      .single();

    if (userError || !userData) {
      console.error("Error fetching user:", userError);
      return NextResponse.json(
        { error: "User not found in Supabase" },
        { status: 404 }
      );
    }

    // Update user's email_monitoring to true
    const { error: updateError } = await supabase
      .from("users")
      .update({ email_monitoring: true })
      .eq("google_id", userData.google_id);

    if (updateError) {
      console.error("Error updating user monitoring status:", updateError);
      return NextResponse.json(
        { error: "Failed to update user monitoring status" },
        { status: 500 }
      );
    }

    const emailRes = await sendMassEmail(
      accessToken.value,
      emailList,
      subject,
      userData.google_id
    );

    const totalFailures = emailRes.totalFailures;

    return NextResponse.json(
      { message: "Emails sent successfully", totalFailures },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending emails:", error);
    return NextResponse.json(
      { error: "Failed to send emails", errorStatus: error },
      { status: 500 }
    );
  }
}
