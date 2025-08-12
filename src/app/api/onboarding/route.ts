import { Database } from "@/types/supabase";
import { createClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";

type ProfileInsert = Database['public']['Tables']['profiles']['Insert'];

export async function POST(req: Request) {
  
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    // Parse FormData
    const formData = await req.formData();
    console.log('API Route: Received form data:', {
      fields: Array.from(formData.entries()).map(([key]) => key),
      hasPhoto: formData.has('profilePhoto')
    });
    
    // Create profile data object with correct field mappings
    const profileData: ProfileInsert = {
      id: user.id,
      first_name: formData.get('firstName')?.toString() || null,
      last_name: formData.get('lastName')?.toString() || null,
      email: formData.get('email')?.toString() || null,
      company_name: formData.get('companyName')?.toString() || null,
      job_title: formData.get('jobTitle')?.toString() || null,
      location: formData.get('location')?.toString() || null,
      phone_number: formData.get('phoneNumber')?.toString() || null,
      instagram_handle: formData.get('instagramHandle')?.toString()?.replace('@', '') || null,
      bio: formData.get('bio')?.toString() || null,
      updated_at: new Date().toISOString(),
      onboarded: true,
    };

    console.log('API Route: Prepared profile data:', profileData);

    // Handle profile photo if present
    const profilePhoto = formData.get('profilePhoto') as File | null;
    if (profilePhoto) {
      console.log('API Route: Uploading profile photo');
      const { data: uploadData, error: uploadError } = await supabase
        .storage
        .from('profile-photos')
        .upload(`${user.id}/${profilePhoto.name}`, profilePhoto);

      if (uploadError) {
        console.error('API Route: Error uploading photo:', uploadError);
        return NextResponse.json(
          { error: "Failed to upload profile photo" },
          { status: 500 }
        );
      }

      profileData.avatar_url = uploadData.path;
      console.log('API Route: Photo uploaded successfully:', uploadData.path);
    }

    // Update user profile in database
    console.log('API Route: Updating profile in database');
    const { data, error } = await supabase
      .from('profiles')
      .upsert(profileData)
      .select()
      .single();

    if (error) {
      console.error('API Route: Error updating profile:', error);
      return NextResponse.json(
        { error: "Failed to update profile" },
        { status: 500 }
      );
    }

    console.log('API Route: Profile updated successfully');

    // Update the onboarding cookie
    const response = NextResponse.json({ success: true, data });
    response.cookies.set('onboarding_status', 'true', {
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: '/',
    });

    return response;

  } catch (error) {
    console.error('API Route: Server error:', error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
} 