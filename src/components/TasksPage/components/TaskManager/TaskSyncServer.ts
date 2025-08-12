"use server";

import { IssueType, StatusType } from "@/types";
import { createClient } from "@/utils/supabase/server";

// Helper to convert DB status to UI status
const mapDbStatusToUiStatus = (dbStatus: string): StatusType => {
  const statusMap: Record<string, StatusType> = {
    todo: { text: "To Do", icon: 1 },
    in_progress: { text: "In Progress", icon: 2 },
    done: { text: "Done", icon: 3 },
    not_doing: { text: "Not Doing", icon: 4 },
  };
  return statusMap[dbStatus];
};

export async function loadTasksFromServer(
  teamId: string,
): Promise<IssueType[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tasks")
    .select(
      `
      *,
      profiles:assignee_id (
        id,
        email,
        avatar_url
      )
    `,
    )
    .eq("team_id", teamId)
    .order("display_order", { ascending: true });

  if (error) {
    console.error("Error loading tasks:", error);
    throw error;
  }

  return data.map((task) => ({
    id: task.id,
    title: task.title,
    display_order: task.display_order,
    description: task.description || "",
    status: mapDbStatusToUiStatus(task.status),
    dueDate: task.due_date ? task.due_date : null,
    assigneeId: task.profiles
      ? {
          name: task.profiles.email,
          avatar: task.profiles.avatar_url || "",
        }
      : undefined,
  }));
}
