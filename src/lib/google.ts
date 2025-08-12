"use server";

const { google } = require("googleapis");

export async function fetchEmails(
  accessToken: string,
  maxResults: number = 10,
) {
  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({ access_token: accessToken });

  const gmail = google.gmail({ version: "v1", auth: oauth2Client });

  try {
    const response = await gmail.users.messages.list({
      userId: "me",
      maxResults: maxResults,
    });

    const messages = response.data.messages;
    if (messages && messages.length) {
      const emailDetails = await Promise.all(
        messages.map(async (message: any) => {
          const email = await gmail.users.messages.get({
            userId: "me",
            id: message.id as string,
          });

          const headers = email.data.payload?.headers;
          const subject = headers?.find(
            (header: any) => header.name === "Subject",
          )?.value;
          const from = headers?.find(
            (header: any) => header.name === "From",
          )?.value;
          const date = headers?.find(
            (header: any) => header.name === "Date",
          )?.value;

          return {
            id: email.data.id,
            threadId: email.data.threadId,
            snippet: email.data.snippet,
            subject,
            from,
            date,
          };
        }),
      );

      return emailDetails;
    }
    return [];
  } catch (error) {
    console.error("Error fetching emails:", error);
    throw error;
  }
}

// check if email is in the list of emails
export async function getEmailResponses(
  accessToken: string,
  emailList: string[],
) {
  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({ access_token: accessToken });

  const gmail = google.gmail({ version: "v1", auth: oauth2Client });

  // Construct a query to fetch only relevant emails
  const query = `subject:(Re:) (${emailList
    .map((e) => `from:${e}`)
    .join(" OR ")})`;

  try {
    const response = await gmail.users.messages.list({
      userId: "me",
      q: query,
      maxResults: 100, // Adjust as needed
    });

    const messages = response.data.messages || [];

    const emailResponses = await Promise.all(
      messages.map(async (message: any) => {
        const msg = await gmail.users.messages.get({
          userId: "me",
          id: message.id,
          format: "metadata",
          metadataHeaders: ["Subject", "From", "Date"],
        });

        const headers = msg.data.payload.headers;
        return {
          id: msg.data.id,
          threadId: msg.data.threadId,
          snippet: msg.data.snippet,
          subject: headers.find((h: { name: string }) => h.name === "Subject")
            ?.value,
          from: headers.find((h: { name: string }) => h.name === "From")?.value,
          date: headers.find((h: { name: string }) => h.name === "Date")?.value,
        };
      }),
    );

    return emailResponses;
  } catch (error) {
    console.error("Error fetching email responses:", error);
    throw error;
  }
}
