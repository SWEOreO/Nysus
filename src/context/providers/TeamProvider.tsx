"use client";

import {
  getUserTeamDetails,
  updateUserCurrentTeamId,
} from "@/actions/teamActions";
import { getTeamsForUser, getUsers } from "@/app/app/team/actions";
import { Team, TeammatesType } from "@/types";
import { createClient } from "@/utils/supabase/client";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useUser } from "./UserProvider";

// Cache keys
const TEAM_CACHE_KEY = "team_data_cache";
const TEAMMATES_CACHE_KEY = "teammates_cache";
const CACHE_DURATION = 1000 * 60 * 3; // 3 minutes

interface CachedData<T> {
  data: T;
  timestamp: number;
}

interface TeamContextType {
  selectedTeamId: string | null;
  selectedTeam: Team | null;
  setSelectedTeamId: (id: string | null) => void;
  userEmail: string | null;
  userName: string | null;
  userRole: "admin" | "member" | "contractor" | null;
  teams: Team[];
  setTeams: (teams: Team[]) => void;
  teamsLoading: boolean;
  teammates: TeammatesType[];
  loadingTeammates: boolean;
  userId: string | null;
}

const TeamContext = createContext<TeamContextType | undefined>(undefined);

export function TeamProvider({
  children,
  initialTeamId,
  initialTeamDetails,
}: {
  children: React.ReactNode;
  initialTeamId: string | null;
  initialTeamDetails: Team | null;
}) {
  const { userEmail, userId, userName } = useUser();
  // State definitions
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(
    initialTeamId,
  );
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(
    initialTeamDetails,
  );
  const [teams, setTeams] = useState<Team[]>(
    selectedTeam ? [selectedTeam] : [],
  );
  const [teamsLoading, setTeamsLoading] = useState(false);
  const [userRole, setUserRole] = useState<
    "admin" | "member" | "contractor" | null
  >(null);
  const [teammates, setTeammates] = useState<TeammatesType[]>([]);
  const [loadingTeammates, setLoadingTeammates] = useState(false);

  // Handle team selection
  const handleSetSelectedTeamId = useCallback(
    async (id: string | null) => {
      if (!userId) return;

      if (!id) {
        await updateUserCurrentTeamId(userId, null);
        setSelectedTeam(null);
        setSelectedTeamId(null);
        setUserRole(null);
        setTeammates([]);
        return;
      }

      try {
        await updateUserCurrentTeamId(userId, id);
        setSelectedTeamId(id);

        const { team } = await getUserTeamDetails(userEmail!, userId, id);
        if (team) {
          setSelectedTeam(team);
        }
      } catch (error) {
        console.error("Error setting team:", error);
      }
    },
    [userId, userEmail],
  );

  const fetchTeammates = useCallback(async (teamId: string, force = false) => {
    try {
      // Check cache first
      const cacheKey = `${TEAMMATES_CACHE_KEY}_${teamId}`;
      const cached = localStorage.getItem(cacheKey);

      if (!force && cached) {
        const { data, timestamp }: CachedData<TeammatesType[]> =
          JSON.parse(cached);
        if (Date.now() - timestamp < CACHE_DURATION) {
          setTeammates(data);
          setLoadingTeammates(false);
          return;
        }
      }

      setLoadingTeammates(true);
      const res = await getUsers(teamId);
      if (res.success) {
        setTeammates(res.users);
        // Update cache
        localStorage.setItem(
          cacheKey,
          JSON.stringify({
            data: res.users,
            timestamp: Date.now(),
          }),
        );
      }
    } catch (error) {
      console.error("Error fetching teammates:", error);
    } finally {
      setLoadingTeammates(false);
    }
  }, []);

  const fetchUserRole = useCallback(
    async (teamId: string, email: string, force = false) => {
      try {
        const cacheKey = `team_role_${teamId}_${email}`;
        const cached = localStorage.getItem(cacheKey);

        if (!force && cached) {
          const { data, timestamp }: CachedData<string> = JSON.parse(cached);
          if (Date.now() - timestamp < CACHE_DURATION) {
            setUserRole(data as "admin" | "member" | "contractor" | null);
            return;
          }
        }

        const supabase = createClient();
        const { data } = await supabase
          .from("team_members")
          .select("role")
          .eq("team_id", teamId)
          .eq("email", email)
          .single();

        const role = data?.role ?? null;
        setUserRole(role);

        // Update cache
        localStorage.setItem(
          cacheKey,
          JSON.stringify({
            data: role,
            timestamp: Date.now(),
          }),
        );
      } catch (error) {
        console.error("Error fetching user role:", error);
        setUserRole(null);
      }
    },
    [],
  );

  // Load all teams for user
  const loadTeams = useCallback(async () => {
    if (!userEmail) return;

    try {
      // Check cache first
      const cached = localStorage.getItem(TEAM_CACHE_KEY);
      if (cached) {
        const { data, timestamp }: CachedData<Team[]> = JSON.parse(cached);
        if (Date.now() - timestamp < CACHE_DURATION) {
          setTeams(data);

          // Only set initial team if no team is selected
          if (data.length > 0 && !selectedTeamId) {
            handleSetSelectedTeamId(data[0].id);
          }
          return;
        }
      }

      setTeamsLoading(true);
      const result = await getTeamsForUser(userEmail);

      if (result.success && result.teams) {
        setTeams(result.teams);

        // Update cache
        localStorage.setItem(
          TEAM_CACHE_KEY,
          JSON.stringify({
            data: result.teams,
            timestamp: Date.now(),
          }),
        );

        // Only set initial team if no team is selected
        if (result.teams.length > 0 && !selectedTeamId) {
          handleSetSelectedTeamId(result.teams[0].id);
        }
      }
    } catch (error) {
      console.error("Error loading teams:", error);
    } finally {
      setTeamsLoading(false);
    }
  }, [userEmail, selectedTeamId, handleSetSelectedTeamId]);

  // Initial setup effect
  useEffect(() => {
    if (userEmail) {
      loadTeams();
    }
  }, [userEmail, loadTeams]);

  // Effect for fetching team-specific data when team changes
  useEffect(() => {
    if (selectedTeamId && userEmail) {
      fetchUserRole(selectedTeamId, userEmail);
      fetchTeammates(selectedTeamId);
    }
  }, [selectedTeamId, userEmail, fetchUserRole, fetchTeammates]);

  const contextValue = useMemo(
    () => ({
      selectedTeamId,
      selectedTeam,
      setSelectedTeamId: handleSetSelectedTeamId,
      userEmail,
      userName,
      userRole,
      teams,
      setTeams,
      teamsLoading,
      teammates,
      loadingTeammates,
      userId,
    }),
    [
      selectedTeamId,
      selectedTeam,
      handleSetSelectedTeamId,
      userEmail,
      userName,
      userRole,
      teams,
      setTeams,
      teamsLoading,
      teammates,
      loadingTeammates,
      userId,
    ],
  );

  return (
    <TeamContext.Provider value={contextValue}>{children}</TeamContext.Provider>
  );
}

export function useTeam() {
  const context = useContext(TeamContext);
  if (context === undefined) {
    throw new Error("useTeam must be used within a TeamProvider");
  }
  return context;
}
