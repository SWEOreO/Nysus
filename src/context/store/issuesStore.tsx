import { sendTaskAssignmentEmail } from "@/components/TasksPage/actions";
import { IssueType } from "@/types";
import { createClient } from "@/utils/supabase/client";
import { Dayjs } from "dayjs";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type State = IssueType & {
  issueList: IssueType[];
  teamId: string | null;
};

type Actions = {
  setTitle: (text: string) => void;
  setDescription: (text: string) => void;
  submitNewIssue: () => void;
  setStatus: (status: any) => void;
  softReset: () => void;
  updateIssue: (issue: IssueType) => void;
  updateIssueList: (issueList: IssueType[]) => void;
  deleteIssue: (taskId: string) => void;
  setDueDate: (dueDate: Dayjs | null) => void;
  updateAssignee: (
    assigneeEmail: string | undefined,
    taskId: string,
    teamName: string,
  ) => void;
  updateIssueTitle: (title: string, taskId: string) => void;
  updateIssueDescription: (description: string, taskId: string) => void;
  updateIssueStatus: (status: any, taskId: string) => void;
  updateIssueDueDate: (dueDate: Dayjs | null, taskId: string) => void;
  setTeamId: (teamId: string | null) => void;
};

const closeState = {
  id: "0",
  status: {},
  title: "",
  description: "",
  dueDate: null,
  teamId: null,
  assignedTo: undefined,
  display_order: 0,
};

const initialState: State = {
  ...closeState,
  issueList: [],
};

export type IssuesStore = State & Actions;

const omittedKeys = ["status", "title", "descirption"];

// Helper to convert DB status to UI status
const mapDbStatusToUiStatus = (dbStatus: string): any => {
  const statusMap: Record<string, any> = {
    todo: { text: "To Do", icon: 1 },
    in_progress: { text: "In Progress", icon: 2 },
    done: { text: "Done", icon: 3 },
    not_doing: { text: "Not Doing", icon: 4 },
  };
  return statusMap[dbStatus];
};

// Helper to convert UI status to DB status
const mapUiStatusToDbStatus = (uiStatus: any): string => {
  const statusMap: Record<string, string> = {
    "To Do": "todo",
    "In Progress": "in_progress",
    Done: "done",
    "Not Doing": "not_doing",
  };
  return statusMap[uiStatus.text];
};

export const createIssuesStore = (init = initialState) => {
  const supabase = createClient();

  return create(
    persist<IssuesStore>(
      (set, get) => ({
        ...init,
        setTitle: (title: string) => set({ title }),

        setDescription: (description: string) => set({ description }),
        setStatus: (status: any) => set({ status }),
        submitNewIssue: async () => {
          const currentTeamId = get().teamId;
          const newIssue = {
            title: get().title,
            description: get().description,
            status: mapUiStatusToDbStatus(get().status),
            due_date: get().dueDate?.toISOString(),
            team_id: currentTeamId,
            assignee_id: get().assigneeId?.id,
          };

          const { data, error } = await supabase
            .from("tasks")
            .insert(newIssue)
            .select()
            .single();

          if (error) {
            console.error("Error creating task:", error);
            return;
          }

          set({
            ...closeState,
            teamId: currentTeamId,
            title: "",
          });
        },
        //TODO: this should be by id instead of number. whcih it is
        //also, the index isnt even used. which makes sense
        updateIssue: async (issue: IssueType) => {
          const { error } = await supabase
            .from("tasks")
            .update({
              title: issue.title,
              description: issue.description,
              status: mapUiStatusToDbStatus(issue.status),
              due_date: issue.dueDate?.toISOString(),
              assignee_id: issue.assigneeId?.id,
            })
            .eq("id", issue.id);

          if (error) {
            console.error("Error updating task:", error);
            return;
          }

          // Local state will be updated via realtime subscription
        },
        updateIssueTitle: async (title: string, taskId: string) => {
          const { error } = await supabase
            .from("tasks")
            .update({ title })
            .eq("id", taskId);

          if (error) {
            console.error("Error updating title:", error);
            return;
          }

          const newList = get().issueList.map((issue) =>
            issue.id === taskId ? { ...issue, title } : issue,
          );
          set({ issueList: newList });
        },
        updateAssignee: async (
          assigneeEmail: string | undefined,
          taskId: string,
          teamName: string,
        ) => {
          // Get current user first
          const {
            data: { user },
          } = await supabase.auth.getUser();
          if (!user) {
            console.error("No authenticated user found");
            return;
          }

          if (!assigneeEmail) {
            // Handle unassignment
            const { error } = await supabase
              .from("tasks")
              .update({ assignee_id: null })
              .eq("id", taskId);

            if (error) {
              console.error("Error updating assignee:", error);
              return;
            }

            const newList = get().issueList.map((issue) =>
              issue.id === taskId ? { ...issue, assigneeId: undefined } : issue,
            );
            set({ issueList: newList });
            return;
          }

          // Get the current team ID
          const currentTeamId = get().teamId;

          // Get task details first
          const { data: task, error: taskError } = await supabase
            .from("tasks")
            .select("*")
            .eq("id", taskId)
            .single();

          if (taskError) {
            console.error("Error finding task:", taskError);
            return;
          }

          // Get team details
          const { data: team, error: teamError } = await supabase
            .from("teams")
            .select("name")
            .eq("id", currentTeamId)
            .single();

          if (teamError) {
            console.error("Error finding team:", teamError);
            return;
          }

          // Get profile with first_name
          const { data: profile, error: profileError } = await supabase
            .from("profiles")
            .select("id, avatar_url, email, first_name")
            .eq("email", assigneeEmail)
            .single();

          if (profileError || !profile) {
            console.error("Error finding profile:", profileError);
            return;
          }

          // Update the task with the profile ID
          const { error: updateError } = await supabase
            .from("tasks")
            .update({ assignee_id: profile.id })
            .eq("id", taskId);

          if (updateError) {
            console.error("Error updating assignee:", updateError);
            return;
          }

          // Only create notification if assigning to someone else
          if (user.email !== assigneeEmail) {
            // Create in-app notification
            const { error: notificationError } = await supabase
              .from("notifications")
              .insert({
                user_id: profile.id,
                type: "task_assigned",
                title: "New Task Assigned",
                message: `You have been assigned to "${
                  task.title || "Untitled Task"
                }" in team ${team.name}`,
                payload: {
                  task_id: taskId,
                  task_title: task.title || "Untitled Task",
                  team_id: currentTeamId,
                  team_name: team.name,
                  due_date: task.due_date,
                },
                read: false,
              });

            if (notificationError) {
              console.error("Error creating notification:", notificationError);
            }

            // Send email notification
            try {
              await sendTaskAssignmentEmail(
                assigneeEmail,
                profile.first_name,
                task.title,
                team.name,
                task.due_date || new Date().toISOString(),
                "A team member",
                teamName,
              );
            } catch (error) {
              console.error("Error sending email notification:", error);
            }
          }

          // Update local state
          const newList = get().issueList.map((issue) =>
            issue.id === taskId
              ? {
                  ...issue,
                  assigneeId: {
                    name: assigneeEmail,
                    avatar: profile.avatar_url || "",
                  },
                }
              : issue,
          );
          set({ issueList: newList });
        },
        updateIssueDescription: async (description: string, taskId: string) => {
          const { error } = await supabase
            .from("tasks")
            .update({ description })
            .eq("id", taskId);

          if (error) {
            console.error("Error updating description:", error);
            return;
          }

          const newList = get().issueList.map((issue) =>
            issue.id === taskId ? { ...issue, description } : issue,
          );
          set({ issueList: newList });
        },
        updateIssueStatus: async (status: any, taskId: string) => {
          const { error } = await supabase
            .from("tasks")
            .update({ status: mapUiStatusToDbStatus(status) })
            .eq("id", taskId);

          if (error) {
            console.error("Error updating status:", error);
            return;
          }

          const newList = get().issueList.map((issue) =>
            issue.id === taskId ? { ...issue, status } : issue,
          );
          set({ issueList: newList });
        },
        updateIssueDueDate: async (dueDate: Dayjs | null, taskId: string) => {
          const { error } = await supabase
            .from("tasks")
            .update({ due_date: dueDate?.toISOString() })
            .eq("id", taskId);

          if (error) {
            console.error("Error updating due date:", error);
            return;
          }

          const newList = get().issueList.map((issue) =>
            issue.id === taskId ? { ...issue, dueDate } : issue,
          );
          set({ issueList: newList });
        },

        updateIssueList: (issueList: IssueType[]) => {
          set({ issueList });
        },
        setDueDate: (dueDate: Dayjs | null) => set({ dueDate }),

        partialize: (state: any) =>
          Object.fromEntries(
            // omits
            Object.entries(state).filter(([key]) => !omittedKeys.includes(key)),
          ),
        deleteIssue: async (taskId: string) => {
          const { error } = await supabase
            .from("tasks")
            .delete()
            .eq("id", taskId);

          if (error) {
            console.error("Error deleting task:", error);
            return;
          }

          // Local state will be updated via realtime subscription
        },

        reset: () => set(initialState),
        softReset: () => {
          const currentTeamId = get().teamId;
          set({
            ...closeState,
            teamId: currentTeamId,
            title: "",
          });
        },
        setTeamId: (teamId: string | null) => set({ teamId }),
      }),
      {
        name: "issues",
      },
    ),
  );
};
