"use client";

import { CardContent, CardHeader } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Box, Flex, fonts, fontSizes, H3, P } from "@/styles";
import { Button } from "@/styles/buttons";
import { colors } from "@/styles/colors";
import { convertToRGBA } from "@/utils";
import { Loader2 } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { getUsers, removeTeamMember, updateUserRole } from "./actions";
type TeamMember = {
  email: string;
  role: "member" | "admin";
  isRegistered: boolean;
  display_name: string | null;
};

const UserRow = styled.div<{ isAdmin: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem;
  border-radius: 0.5rem;
  border: solid 1px ${({ isAdmin }) => (isAdmin ? colors.blue : "#0000000f")};
  background: ${({ isAdmin }) => (isAdmin ? colors.transBlue : "#39546f05")};
`;

export default function UserList({ teamId }: { teamId: string }) {
  const [users, setUsers] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [removingEmail, setRemovingEmail] = useState<string | null>(null);
  const [updatingEmail, setUpdatingEmail] = useState<string | null>(null);

  useEffect(() => {
    if (teamId) {
      fetchUsers();
    }
  }, [teamId]);

  const fetchUsers = useCallback(
    async (loadingState = true) => {
      setIsLoading(loadingState);
      const result = await getUsers(teamId);
      if (result.success) {
        setUsers(result.users);
      } else {
        console.error("Failed to fetch users");
      }
      setIsLoading(false);
    },
    [teamId]
  );

  const changeUserRole = useCallback(
    async (email: string, newRole: "member" | "admin") => {
      setUpdatingEmail(email);
      const result = await updateUserRole(email, teamId, newRole);
      if (result.success) {
        await fetchUsers(false);
      } else {
        console.error("Failed to update user role");
      }
      setUpdatingEmail(null);
    },
    [teamId, fetchUsers]
  );

  const removeUser = useCallback(
    async (email: string) => {
      setRemovingEmail(email);
      const result = await removeTeamMember(email, teamId);
      if (result.success) {
        await fetchUsers();
      } else {
        console.error("Failed to remove user from team");
      }
      setRemovingEmail(null);
    },
    [teamId, fetchUsers]
  );

  const sortedUsers = useMemo(() => {
    return [...users].sort((a, b) => {
      if (a.role === b.role) return 0;
      return a.role === "admin" ? -1 : 1;
    });
  }, [users]);
  return (
    <Box className="mt-4">
      <CardHeader>
        <H3>Team Members</H3>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center items-center">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : (
          <Flex $dir="column" $gap="6px">
            {sortedUsers.map((user) => (
              <UserRow key={user.email} isAdmin={user.role === "admin"}>
                <Box>
                  <P>{user.display_name || user.email}</P>
                  {user.display_name && (
                    <div className="text-sm text-gray-500">{user.email}</div>
                  )}
                  {!user.isRegistered && (
                    <span
                      style={{
                        background: convertToRGBA(colors.purple, 0.1),
                        padding: 4,
                        fontFamily: fonts.mono,
                        color: colors.purple,
                        borderRadius: 4,
                        fontSize: fontSizes.small,
                      }}
                    >
                      Pending registration
                    </span>
                  )}
                </Box>
                <div className="flex items-center gap-2">
                  <Select
                    value={user.role}
                    onValueChange={(newRole: string) =>
                      changeUserRole(user.email, newRole as "member" | "admin")
                    }
                    disabled={updatingEmail === user.email}
                  >
                    <SelectTrigger className="w-[120px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="member">Member</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="contractor">Contractor</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    style={{ background: colors.red }}
                    onClick={() => removeUser(user.email)}
                    disabled={removingEmail === user.email}
                  >
                    {removingEmail === user.email ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      "Remove"
                    )}
                  </Button>
                </div>
              </UserRow>
            ))}
          </Flex>
        )}
      </CardContent>
    </Box>
  );
}
