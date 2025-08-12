'use server'

import { createClient } from "@/utils/supabase/server";

export async function getMoodBoard(moodboardId: string) {
  try {
    const supabase = await createClient();
    
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      throw new Error("Unauthorized");
    }

    const { data, error } = await supabase
      .from("moodboards")
      .select(`
        id,
        title,
        description,
        team_id,
        created_by,
        created_at,
        moodboard_files (*)
      `)
      .eq("id", moodboardId)
      .single();

    if (error || !data) {
      throw new Error(error?.message || "Moodboard not found");
    }

    return {
      ...data,
      userId: user.id,
      pins: data.moodboard_files || [],
      teamId: data.team_id,
    };
  } catch (error) {
    console.error("Error in getMoodBoard:", error);
    throw error;
  }
}

export async function getMoodBoardPreview(moodboardId: string) {
  try {
    const supabase = await createClient();
    
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      throw new Error("Unauthorized");
    }

    const { data, error } = await supabase
      .from("moodboards")
      .select(`
        id,
        title,
        description,
        team_id,
        created_by,
        created_at,
        moodboard_files (*)
      `)
      .eq("id", moodboardId)
      .single();

    if (error || !data) {
      throw new Error(error?.message || "Moodboard not found");
    }

    // Limit the moodboard_files to 6 items after fetching
    const limitedFiles = data.moodboard_files ? data.moodboard_files.slice(0, 6) : [];

    return {
      ...data,
      userId: user.id,
      pins: limitedFiles,
      teamId: data.team_id,
    };
  } catch (error) {
    console.error("Error in getMoodBoardPreview:", error);
    throw error;
  }
}

export async function deletePin(moodboardId: string, fileId: string) {
  try {
    const supabase = await createClient();
    
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      throw new Error("Unauthorized");
    }

    // Delete the record from moodboard_files
    const { error } = await supabase
      .from("moodboard_files")
      .delete()
      .eq("id", fileId)
      .eq("moodboard_id", moodboardId);

    if (error) {
      throw new Error(error.message);
    }

    return { success: true };
  } catch (error) {
    console.error("Error in deletePin:", error);
    throw error;
  }
}

export async function editMoodboardTitle(moodboardId: string, newTitle: string) {
  try {
    const supabase = await createClient();
    
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      throw new Error("Unauthorized");
    }

    // Update the moodboard title
    const { error } = await supabase
      .from("moodboards")
      .update({ title: newTitle })
      .eq("id", moodboardId);

    if (error) {
      throw new Error(error.message);
    }

    return { success: true };
  } catch (error) {
    console.error("Error in editMoodboardTitle:", error);
    throw error;
  }
} 

export async function editMoodboardDescription(moodboardId: string, newDescription: string) {
  try {
    const supabase = await createClient();
    
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      throw new Error("Unauthorized");
    }

    // Update the moodboard description
    const { error } = await supabase
      .from("moodboards")
      .update({ description: newDescription })
      .eq("id", moodboardId);

    if (error) {
      throw new Error(error.message);
    }

    return { success: true };
  } catch (error) {
    console.error("Error in editMoodboardDescription:", error);
    throw error;
  }
}

export async function fetchMoodboards(selectedTeamId: string) {
  const supabase = await createClient();

  try {
    // Use left join but still limit files to 6 per moodboard
    const { data, error } = await supabase
      .from("moodboards")
      .select(
        `
          id,
          title,
          team_id,
          created_by,
          created_at,
          moodboard_files(*).limit(6)
        `
      )
      .eq("team_id", selectedTeamId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching moodboards:", error);
      return;
    }

    const transformedData = data?.map((moodboard: any) => ({
      ...moodboard,
      preview_images: moodboard.moodboard_files || [],
    }));

    return transformedData;
  } catch (error) {
    console.error("Unexpected error fetching moodboards:", error);
    throw error;
  }
}

export async function deleteMoodboard(moodboardId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("moodboards")
    .delete() 
    .eq("id", moodboardId);

  if (error) {
    console.error("Error deleting moodboard:", error);
    throw error;
  } 

  return { success: true };
}

export async function createMoodboard(title: string, teamId: string, userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("moodboards")
    .insert({
        created_by: userId,
        team_id: teamId,
        title: title,
      })
      .select()
      .single()


  if (error) {
    console.error("Error creating moodboard:", error);
    throw error;
  }

  return data
}
