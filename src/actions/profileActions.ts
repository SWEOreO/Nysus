'use server'

import { Database } from "@/types/supabase";
import { createClient } from "@/utils/supabase/server";

export type ProfileType = Database['public']['Tables']['profiles']['Row'];

/**
 * Fetches the current user's profile from the database
 * @returns The user's profile data or null if not found
 */
export async function getCurrentUserProfile(): Promise<ProfileType | null> {
  try {
    const supabase = await createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError || !user) {
      console.error("Error fetching current user:", userError);
      return null;
    }

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error) {
      console.error("Error fetching profile:", error);
      return null;
    }

    return data;
  } catch (error) {
    console.error("Unexpected error in getCurrentUserProfile:", error);
    return null;
  }
}

/**
 * Updates the current user's profile
 * @param profileData Partial profile data to update
 * @returns The updated profile or null if the operation failed
 */
export async function updateUserProfile(
  profileData: Partial<Database['public']['Tables']['profiles']['Update']>
): Promise<ProfileType | null> {
  try {
    const supabase = await createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError || !user) {
      console.error("Error fetching current user:", userError);
      return null;
    }

    const { data, error } = await supabase
      .from('profiles')
      .update({ ...profileData, updated_at: new Date().toISOString() })
      .eq('id', user.id)
      .select()
      .single();

    if (error) {
      console.error("Error updating profile:", error);
      return null;
    }

    return data;
  } catch (error) {
    console.error("Unexpected error in updateUserProfile:", error);
    return null;
  }
}

/**
 * Uploads a profile photo for the current user
 * @param file The image file to upload
 * @returns The URL of the uploaded photo or null if the operation failed
 */
export async function uploadProfilePhoto(file: File): Promise<string | null> {
  try {
    const supabase = await createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError || !user) {
      console.error("Error fetching current user:", userError);
      return null;
    }

    const { data, error } = await supabase
      .storage
      .from('profile-photos')
      .upload(`${user.id}/${file.name}`, file, {
        upsert: true
      });

    if (error) {
      console.error("Error uploading profile photo:", error);
      return null;
    }

    // Get the public URL
    const { data: { publicUrl } } = supabase.storage
      .from('profile-photos')
      .getPublicUrl(data.path);

    // Update the profile with the full URL
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ 
        avatar_url: publicUrl,
        updated_at: new Date().toISOString()
      })
      .eq('id', user.id);

    if (updateError) {
      console.error("Error updating profile with new avatar:", updateError);
      return null;
    }

    return publicUrl;
  } catch (error) {
    console.error("Unexpected error in uploadProfilePhoto:", error);
    return null;
  }
}

/**
 * Changes the username for the current user
 * @param newUsername The new username to set
 * @returns The updated profile or null if the operation failed, with an optional error message
 */
export async function changeUsername(
  newUsername: string
): Promise<{ profile: ProfileType | null; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError || !user) {
      console.error("Error fetching current user:", userError);
      return { profile: null, error: "Unable to authenticate user" };
    }

    // Check if username is already taken
    const { data: existingUser, error: checkError } = await supabase
      .from('profiles')
      .select('id')
      .eq('username', newUsername)
      .neq('id', user.id) // Exclude current user
      .maybeSingle();

    if (checkError) {
      console.error("Error checking username availability:", checkError);
      return { profile: null, error: "Error checking username availability" };
    }

    if (existingUser) {
      return { profile: null, error: "Username is already taken" };
    }

    // Update the username
    const { data, error } = await supabase
      .from('profiles')
      .update({ 
        username: newUsername,
        updated_at: new Date().toISOString()
      })
      .eq('id', user.id)
      .select()
      .single();

    if (error) {
      console.error("Error updating username:", error);
      return { profile: null, error: "Failed to update username" };
    }

    return { profile: data };
  } catch (error) {
    console.error("Unexpected error in changeUsername:", error);
    return { profile: null, error: "An unexpected error occurred" };
  }
}

