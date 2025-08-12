"use client";

import { useUser } from "@/context/providers/UserProvider";
import { Database } from "@/types/supabase";
import { createClient } from "@/utils/supabase/client";
import { useEffect, useState } from "react";

type Notification = Database["public"]["Tables"]["notifications"]["Row"];

const POLL_INTERVAL = 10000; // Poll every 10 seconds

//TODO: fix this interaction, it doesnt update the messages notificitons on the frontnend
// this actually is a common theme, but that's perfectly fine.. there needs to be polishes
export function useNotifications() {
  const supabase = createClient();
  const { userId } = useUser();
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      if (!userId) {
        setUnreadCount(0);
        setNotifications([]);
        return;
      }

      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;

      setNotifications(data || []);
      // Calculate unread count from all notifications
      setUnreadCount(data?.filter((n: Notification) => !n.read).length || 0);
    } catch (error) {
      console.error("Error fetching notifications:", error);
      setNotifications([]);
      setUnreadCount(0);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();

    // Set up polling
    const pollInterval = setInterval(fetchNotifications, POLL_INTERVAL);

    return () => {
      clearInterval(pollInterval);
    };
  }, []);

  return {
    unreadCount,
    notifications,
    isLoading,
    refetch: fetchNotifications,
  };
}
