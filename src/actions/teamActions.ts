'use server'

import { createClient as createClientServer } from "@/utils/supabase/server";
import { createClient } from "@supabase/supabase-js";


const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function getCurrentUser() {
  try {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  } catch (error) {
    console.error("Error in getCurrentUser:", error);
    throw error;
  }
}

export async function getCurrentUserServer() {
  try {
    const supabase = await createClientServer(); // Use server-side client
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  } catch (error) {
    console.error("Error in getCurrentUser:", error);
    throw error;
  }
}


export async function getCurentUserAndTeamId() {
    try {
    const supabase = await createClientServer();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) throw error;

    return {teamId:  user?.user_metadata?.current_team_id || null,  user} ;
  } catch (error) {
    console.error("Error in getCurrentTeamId:", error);
    throw error;
  }
}

export async function getCurrentTeamId(): Promise<string | null> {
  try {
    const supabase = await createClientServer();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) throw error;

    return user?.user_metadata?.current_team_id || null;
  } catch (error) {
    console.error("Error in getCurrentTeamId:", error);
    throw error;
  }
}

export async function updateUserCurrentTeamId(userId: string | null, teamId: string | null) {
  //TODO: check if the user is even on the team
  const { data, error } = await supabase.auth.admin.updateUserById(userId ?? '', {
    user_metadata: { current_team_id: teamId }
  });

  if (error) throw error;
  return data;
}



//Todo: we dont need to get the user email or userid as params
export async function getUserTeamDetails(userEmail: string, userId: string, teamId: string | null) {  
  try {
    // If no team ID provided, get user's first team
    if (!teamId) {
      const { data: teamMembers, error: memberError } = await supabase
        .from('team_members')
        .select('team_id')
        .eq('email', userEmail)
        .limit(1)

      if (memberError) throw memberError
      
      if (!teamMembers?.length) {
        return { team: null }
      }
      
      teamId = teamMembers[0].team_id;
        // Update the user's metadata to include the current team.

    }

    // Get team details
    const { data: teams, error: teamError } = await supabase
      .from('teams')
      .select('id, name')
      .eq('id', teamId)
      .single()

    if (teamError) throw teamError

    if (!teams) {
      return { team: null }
    }

    // Get member count
    const { count, error: countError } = await supabase
      .from('team_members')
      .select('*', { count: 'exact', head: true })
      .eq('team_id', teams.id)

    if (countError) throw countError

    await updateUserCurrentTeamId(userId, teamId);
    return {
      team: {
        id: teams.id,
        name: teams.name,
        member_count: count || 0
      }
    }
  } catch (error) {
    console.error('Error in getUserTeamDetails:', error)
    throw error
  }
}

export async function getUserTeamDetailsWithoutUpdate(userEmail: string, userId: string| null, teamId: string | null) { 
  try {
    // If no team ID provided, get user's first team
    if (!teamId) {
      const { data: teamMembers, error: memberError } = await supabase
        .from('team_members')
        .select('team_id')
        .eq('email', userEmail)
        .limit(1)

      if (memberError) { 
        throw new Error(`Member Error: ${memberError.message}`);
       }
      
      if (!teamMembers?.length) {
        return { team: null }
      }
      
      teamId = teamMembers[0].team_id;
    }

    // Get team details
    const { data: teams, error: teamError } = await supabase
      .from('teams')
      .select('id, name')
      .eq('id', teamId)
      .single()

    if (teamError) { 
      throw teamError
    }

    if (!teams) {
      return { team: null }
    }

    // Get member count
    const { count, error: countError } = await supabase
      .from('team_members')
      .select('*', { count: 'exact', head: true })
      .eq('team_id', teams.id)

    if (countError)  { 
      console.error(countError)
      throw countError
    }

    return {
        id: teams.id ?? '',
        name: teams.name ?? '',
        member_count: count || 0
      
    }
  } catch (error) {
    console.error('Error in getUserTeamDetailsWithoutUpdate:', error)
   return {
        id: '',
        name:  '',
        member_count: 0
      
    }
  }
}