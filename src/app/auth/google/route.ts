import { createClient } from "@/utils/supabase/server";
import { google } from "googleapis";
import { NextResponse } from "next/server";

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`
);

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    // Get the current tokens from the database
    const { data: googleData, error: fetchError } = await supabase
      .from('google')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (fetchError || !googleData?.refresh_token) {
      return NextResponse.json({ error: 'No Google tokens found' }, { status: 404 });
    }

    // Check if the current token is still valid
    const currentTime = Date.now();
    const tokenExpiryTime = new Date(googleData.expires_at).getTime();
    
    // If token is still valid (with 5-minute buffer), return the existing token
    if (tokenExpiryTime > currentTime + 5 * 60 * 1000) {
      return NextResponse.json({
        message: 'Using existing valid token',
        access_token: googleData.access_token
      });
    }

    // Set the refresh token
    oauth2Client.setCredentials({
      refresh_token: googleData.refresh_token
    });

    // Refresh the access token
    const { credentials } = await oauth2Client.refreshAccessToken();
    const { access_token, expiry_date } = credentials;

    // Update the tokens in the database
    const { error: updateError } = await supabase
      .from('google')
      .upsert({
        user_id: user.id,
        access_token,
        refresh_token: googleData.refresh_token, // Keep existing refresh token
        expires_at: new Date(expiry_date!).toISOString(),
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'user_id'
      });

    if (updateError) {
      console.error('Error updating tokens:', updateError);
      return NextResponse.json(
        { error: 'Failed to update tokens' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: 'Tokens refreshed successfully'
    });
  } catch (error) {
    console.error('Token refresh error:', error);
    return NextResponse.json(
      { error: 'Failed to refresh tokens' },
      { status: 500 }
    );
  }
}
