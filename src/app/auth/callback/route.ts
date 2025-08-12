import { createClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')
  
  if (code) {
    const supabase = await createClient()
    const { error, data } = await supabase.auth.exchangeCodeForSession(code)
    console.log("error", error, data);

    if (!error) {
      // Make sure we have a session before redirecting
      const { data: { session } } = await supabase.auth.getSession()
      if (session) {
        const userId = session.user.id;
        const providerAccessToken = session.provider_token;
        const providerRefreshToken = session.provider_refresh_token;
        // save the access and refresh tokens
        // Save the tokens in the database
        //TODO" maybe use the /google/route for this
        const { error: updateError } = await supabase
          .from('google')
          .upsert({
            user_id: userId,
            access_token: providerAccessToken,
            refresh_token: providerRefreshToken,
            expires_at: new Date(session.expires_at!).toISOString(),
            updated_at: new Date().toISOString()
          }, {
            onConflict: 'user_id'
          });

        if (updateError) {
          console.error('Error saving tokens:', updateError);
        }

        return NextResponse.redirect(new URL('/app/profile', request.url))
      }
    }
  }

  // Return the user to an error page with some instructions
  return NextResponse.redirect(new URL('/auth/auth-code-error', request.url))
}
