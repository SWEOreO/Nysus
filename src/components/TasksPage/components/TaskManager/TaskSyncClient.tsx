import { useIssueStore } from "@/context/providers/IssuesProvider";
import { StatusType } from "@/types";
import { createClient } from "@/utils/supabase/client";
import { RealtimePostgresChangesPayload } from "@supabase/supabase-js";
import dayjs from "dayjs";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { loadTasksFromServer } from "./TaskSyncServer";

const supabase = createClient();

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

interface TaskSyncManagerProps {
  teamId: string;
}

export const TaskSyncManager = React.memo(function TaskSyncManager({
  teamId,
}: TaskSyncManagerProps) {
  const { updateIssueList, issueList } = useIssueStore((state) => state);
  const subscriptionRef = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const loadTasks = useCallback(async () => {
    if (isLoading) return;

    try {
      setIsLoading(true);
      const tasks = await loadTasksFromServer(teamId);
      // Convert ISO string dates back to dayjs objects on the client
      const processedTasks = tasks.map((task) => ({
        ...task,
        dueDate: task.dueDate ? dayjs(task.dueDate) : null,
      }));
      updateIssueList(processedTasks);
    } catch (error) {
      console.error("Error in loadTasks:", error);
    } finally {
      setIsLoading(false);
    }
  }, [teamId, updateIssueList, isLoading]);

  useEffect(() => {
    loadTasks();

    // Clean up previous subscription
    if (subscriptionRef.current) {
      subscriptionRef.current.unsubscribe();
      subscriptionRef.current = null;
    }

    // Create new subscription
    const channel = supabase.channel(`tasks_${teamId}`);
    subscriptionRef.current = channel
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "tasks",
          filter: `team_id=eq.${teamId}`,
        },
        (
          payload: RealtimePostgresChangesPayload<{
            id: string;
            [key: string]: any;
          }>,
        ) => {
          if (payload.eventType === "DELETE") {
            const newList = issueList.filter(
              (task) => task.id !== payload.old.id,
            );
            updateIssueList(newList);
          } else {
            loadTasks();
          }
        },
      )
      .subscribe();

    return () => {
      if (subscriptionRef.current) {
        subscriptionRef.current.unsubscribe();
        subscriptionRef.current = null;
      }
    };
  }, [teamId]); // Remove loadTasks and issueList from dependencies

  return null;
});
