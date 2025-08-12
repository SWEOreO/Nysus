"use server";

import { EmailTemplate } from "@/components/Email";
import { sendEmail } from '@/lib/email';
import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function addUser(
  email: string,
  teamId: string,
  role: "member" | "admin" = "member",
  inviterEmail: string,
  inviterName: string
) {
  try {
    // Normalize email to lowercase
    const normalizedEmail = email.toLowerCase();

    // Check if the email is already a team member
    const { data: existing, error: checkError } = await supabase
      .from('team_members')
      .select('email')
      .eq('team_id', teamId)
      .ilike('email', normalizedEmail)
      .single();

    if (checkError && checkError.code !== 'PGRST116') { // PGRST116 is "not found"
      throw checkError;
    }

    if (existing) {
      return {
        success: false,
        error: "This email is already a member of the team",
      };
    }

    // Get team details for the email
    const { data: team } = await supabase
      .from('teams')
      .select('name')
      .eq('id', teamId)
      .single();

    if (!team) throw new Error("Team not found");

    // Add debug logging
    console.log('Team details:', {
      teamId,
      teamName: team.name,
      inviterEmail,
      inviterName
    });

    // Add the email to team_members
    const { error: teamError } = await supabase
      .from('team_members')
      .insert([{
        team_id: teamId,
        email: normalizedEmail,
        role: role
      }]);

    if (teamError) throw teamError;

    // Check if the user already exists
    const { data: { users }, error: userCheckError } = await supabase.auth.admin.listUsers();
    
    if (userCheckError) throw userCheckError;

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {

      console.log("Sending email to", email);
      try {
        await sendEmail({
          template: EmailTemplate.TEAM_INVITE,
          firstName: existingUser.user_metadata?.first_name,
          to: email,
          teamName: team.name,
          inviterName,
          teamId,
        });
      } catch (error) {
        console.error("Error sending email:", error);
        throw new Error('Failed to send email invitation');
      }
    } else {
      // New user - send regular invitation
      const { error: emailError } = await supabase.auth.admin.inviteUserByEmail(email, {
        data: {
          teamId,
          inviterTeamName: team.name,
          role,
          inviterEmail,
          inviterName,
        },
      });

      if (emailError) throw emailError;
    }

    return { success: true };
  } catch (error: unknown) {
    console.error("Error adding user:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

// get team members
export async function getUsers(teamId: string) {
  try {
    const { data: teamMembers, error: teamError } = await supabase
      .from('team_members')
      .select('email, role')
      .eq('team_id', teamId);

    if (teamError) throw teamError;

    // Get user details from auth.users for any registered users
    const { data: { users: authUsers }, error: authError } = await supabase.auth.admin.listUsers();
    if (authError) throw authError;

    // Combine the data
    const combinedUsers = teamMembers.map(member => {
      // Look for any user with this email who has signed in
      const authUser = authUsers.find(u => 
        u.email === member.email && 
        u.last_sign_in_at !== null
      );

      return {
        email: member.email,
        role: member.role,
        isRegistered: !!authUser,
        display_name: authUser?.user_metadata?.display_name || null
      };
    });

    return {
      success: true,
      users: combinedUsers,
    };
  } catch (error: unknown) {
    console.error(error);
    return { error: error instanceof Error ? error.message : "Unknown error" };
  }
}

export async function updateUserRole(email: string, teamId: string, newRole: "member" | "admin" | "contractor") {
  try {
    const { error } = await supabase
      .from('team_members')
      .update({ role: newRole })
      .eq('team_id', teamId)
      .eq('email', email);

    if (error) throw error;

    return { success: true };
  } catch (error: unknown) {
    console.error("Error updating user role:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export async function getFiles() {
  try {
    const { data, error } = await supabase.storage.from("document").list("", {
      sortBy: { column: "created_at", order: "desc" },
    });

    if (error) {
      console.error("Supabase error:", error);
      throw error;
    }

    return { success: true, files: data || [] };
  } catch (error: unknown) {
    console.error("Error in getFiles:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
      files: [],
    };
  }
}

export async function deleteFile(fileName: string) {
  try {
    // Delete the file from the storage bucket
    const { error: storageError } = await supabase.storage
      .from("document")
      .remove([fileName]);

    if (storageError) throw storageError;

    // Delete all entries from the document table that have this filename as their URL
    const { error: dbError } = await supabase
      .from("document")
      .delete()
      .eq("url", fileName);

    if (dbError) throw dbError;

    revalidatePath("/configure");
    return { success: true };
  } catch (error: unknown) {
    console.error("Error deleting file:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export async function getTeamsForUser(userEmail: string) {
  try {
    // Get teams where user is a member using their email
    const { data: memberTeams, error: memberError } = await supabase
      .from('teams')
      .select(`
        id,
        name,
        email_domain_whitelist,
        team_members!inner (
          email
        )
      `)
      .eq('team_members.email', userEmail);

    if (memberError) throw memberError;

    // Get teams where user's email domain is whitelisted
    const userDomain = userEmail.split('@')[1];
    const { data: whitelistedTeams, error: whitelistError } = await supabase
      .from('teams')
      .select('id, name, email_domain_whitelist')
      .contains('email_domain_whitelist', [userDomain]);

    if (whitelistError) throw whitelistError;

    // Combine and deduplicate teams
    const allTeams = [...memberTeams, ...whitelistedTeams];
    const uniqueTeams = Array.from(new Map(allTeams.map(team => [team.id, team])).values());

    return { success: true, teams: uniqueTeams };
  } catch (error: unknown) {
    console.error('Error fetching teams:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export async function createTeam(name: string, userEmail: string) {
  try {
    // Create the team
    const { data: team, error: teamError } = await supabase
      .from('teams')
      .insert([{ name }])
      .select()
      .single();

    if (teamError) throw teamError;

    // Add the creator as an admin team member using their email
    const { error: memberError } = await supabase
      .from('team_members')
      .insert([{
        team_id: team.id,
        email: userEmail,
        role: 'admin'
      }]);

    if (memberError) throw memberError;

    return { success: true, team };
  } catch (error: unknown) {
    console.error('Error creating team:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export async function updateTeam(teamId: string, data: { name?: string, email_domain_whitelist?: string[] }) {
  try {
    const { error } = await supabase
      .from('teams')
      .update(data)
      .eq('id', teamId);

    if (error) throw error;

    return { success: true };
  } catch (error: unknown) {
    console.error('Error updating team:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export async function getTeamDetails(teamId: string) {
  try {
    const { data, error } = await supabase
      .from('teams')
      .select('*')
      .eq('id', teamId)
      .single();

    if (error) throw error;

    return { success: true, team: data };
  } catch (error: unknown) {
    console.error('Error fetching team details:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export async function removeTeamMember(email: string, teamId: string) {
  try {
    const { error } = await supabase
      .from('team_members')
      .delete()
      .eq('team_id', teamId)
      .eq('email', email);

    if (error) throw error;

    return { success: true };
  } catch (error: unknown) {
    return { error: error instanceof Error ? error.message : "Unknown error" };
  }
}

export async function deleteTeam(teamId: string) {
  try {
    // Delete all team members first (due to foreign key constraint)
    const { error: memberError } = await supabase
      .from('team_members')
      .delete()
      .eq('team_id', teamId);

    if (memberError) throw memberError;

    // Delete the team
    const { error: teamError } = await supabase
      .from('teams')
      .delete()
      .eq('id', teamId);

    if (teamError) throw teamError;

    return { success: true };
  } catch (error: unknown) {
    console.error('Error deleting team:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
