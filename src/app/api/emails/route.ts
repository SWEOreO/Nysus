import { accessTokenKey } from "@/constants";
import { fetchEmails } from "@/lib/google";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const cookies = req.cookies;

    const access_token = cookies.get(accessTokenKey);

    if (!access_token) {
      return NextResponse.json(
        { error: "No access token provided" },
        { status: 401 }
      );
    }
    const emails = await fetchEmails(access_token?.value, 20); // Fetch 20 emails
    return NextResponse.json({ emails }, { status: 200 });
  } catch (error) {
    console.error("Error in email API route:", error);

    return NextResponse.json(
      //@ts-ignore
      { error: "Failed to fetch emails: " + error?.message },
      // @ts-ignore
      { status: error?.response?.status ?? 500 }
    );
  }
}
