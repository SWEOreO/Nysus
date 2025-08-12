"use client";

import { createClient } from "@/utils/supabase/client";
import { AuthChangeEvent, User } from "@supabase/supabase-js";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

interface UserContextType {
  userId: string | null;
  userName: string | null;
  userEmail: string | null;
  userRole: string | null;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Cache user data in localStorage
const CACHE_KEY = "user_data_cache";
const CACHE_DURATION = 1000 * 60 * 5; // 5 minutes

interface CachedData {
  data: UserContextType;
  timestamp: number;
}

export function UserProvider({
  children,
  initialUser: user,
}: {
  children: React.ReactNode;
  initialUser: User | null;
}) {
  const [userData, setUserData] = useState<UserContextType>({
    userId: user?.id ?? null,
    userName: user?.user_metadata?.display_name ?? null,
    userEmail: user?.email ?? null,
    userRole: user?.role ?? null,
  });

  const supabase = createClient();

  const fetchUserInfo = useCallback(
    async (force = false) => {
      try {
        // Check cache first
        const cached = localStorage.getItem(CACHE_KEY);
        if (!force && cached) {
          const { data, timestamp }: CachedData = JSON.parse(cached);
          if (Date.now() - timestamp < CACHE_DURATION) {
            setUserData(data);
            return;
          }
        }

        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user) {
          const newData: UserContextType = {
            userId: user.id,
            userName:
              user.user_metadata?.display_name ||
              user.user_metadata?.full_name ||
              null,
            userEmail: user.email ?? null,
            userRole: user.role ?? null,
          };

          setUserData(newData);

          // Update cache
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              data: newData,
              timestamp: Date.now(),
            }),
          );
        }
      } catch (error) {
        console.error("Error fetching user info:", error);
      }
    },
    [user],
  );

  useEffect(() => {
    fetchUserInfo();

    // Only listen for auth state changes
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event: AuthChangeEvent) => {
        if (["SIGNED_IN", "SIGNED_OUT", "USER_UPDATED"].includes(event)) {
          fetchUserInfo(true);
        }
      },
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [fetchUserInfo]);

  return (
    <UserContext.Provider value={userData}>{children}</UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
