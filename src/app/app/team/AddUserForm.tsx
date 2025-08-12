"use client";

import Input from "@/components/Input";
import { CardContent, CardHeader } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useUser } from "@/context/providers/UserProvider";
import { Box, Button, H3 } from "@/styles";
import { devices } from "@/styles/constants";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import styled from "styled-components";
import { addUser } from "./actions";

const StyledRow = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;

  @media ${devices.tablet} {
    flex-direction: row;
  }
`;

export default function AddUserForm({
  onUserAdded,
  teamId,
}: {
  onUserAdded: () => void;
  teamId: string;
}) {
  const { userEmail, userName } = useUser();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"member" | "admin">("member");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const result = await addUser(
      email,
      teamId,
      role,
      userEmail || "",
      userName || ""
    );
    if (result.success) {
      setEmail("");
      setRole("member");
      setError("");
      onUserAdded();
    } else {
      setError(result.error || "Failed to add user");
    }
    setIsLoading(false);
  };

  return (
    <Box>
      <CardHeader>
        <H3>Invite Team Member</H3>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleAddUser} className="space-y-4">
          <StyledRow>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              disabled={isLoading}
            />
            <Select
              value={role}
              onValueChange={(value: string) =>
                setRole(value as "member" | "admin")
              }
              disabled={isLoading}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="member">Member</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </StyledRow>

          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Adding...
              </>
            ) : (
              "Invite Member"
            )}
          </Button>
          {error && <p className="text-red-500 mt-2">{error}</p>}
        </form>
      </CardContent>
    </Box>
  );
}
