"use client";

import Input from "@/components/Input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { useTeam } from "@/context/providers/TeamProvider";
import { Box } from "@/styles";
import { Button } from "@/styles/buttons";
import { colors } from "@/styles/colors";
import { fontSizes, fontWeights } from "@/styles/fontStyles";
import { H2 } from "@/styles/text";
import { Plus } from "lucide-react";
import { useState } from "react";
import styled from "styled-components";
import { createTeam } from "./actions";

interface Team {
  id: string;
  name: string;
}

interface TeamSelectorProps {
  showCreateTeam?: boolean;
  setShowCreateTeam?: (a: any) => void;
}

const Container = styled(Box)`
  flex: 1 1 auto;
`;
export default function TeamSelector({
  showCreateTeam,
  setShowCreateTeam,
}: TeamSelectorProps) {
  const [newTeamName, setNewTeamName] = useState("");
  const [isCreatingTeam, setIsCreatingTeam] = useState(false);

  const {
    teams,
    setTeams,
    teamsLoading,
    selectedTeamId,
    selectedTeam,
    setSelectedTeamId: onTeamSelect,
    userEmail,
  } = useTeam();

  const handleTeamSelect = (teamId: string) => {
    onTeamSelect(teamId);
  };

  const handleCreateTeam = async () => {
    if (!newTeamName.trim()) return;

    setIsCreatingTeam(true);
    try {
      const result = await createTeam(newTeamName, userEmail!);
      if (result.success && result.team) {
        setTeams([...teams, result.team]);
        handleTeamSelect(result.team.id);
        setShowCreateTeam?.(false);
        setNewTeamName("");
      }
    } catch (error) {
      console.error("Error creating team:", error);
    } finally {
      setIsCreatingTeam(false);
    }
  };

  if (!userEmail) {
    return null;
  }
  if (showCreateTeam) {
    return (
      <Container className="space-y-2">
        <div className="flex gap-2">
          <Input
            placeholder="Enter team name"
            value={newTeamName}
            onChange={(e) => setNewTeamName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleCreateTeam();
              }
            }}
          />
          <Button
            onClick={handleCreateTeam}
            disabled={isCreatingTeam || !newTeamName.trim()}
          >
            Create
          </Button>
        </div>
        <Button
          style={{
            background: "#4b79bf0d",
            color: colors.appBlackText,
            width: "100%",
          }}
          onClick={() => setShowCreateTeam?.(false)}
        >
          Cancel
        </Button>
      </Container>
    );
  }

  if (
    teams.length === 0 &&
    !showCreateTeam &&
    !teamsLoading &&
    !selectedTeamId
  ) {
    return (
      <Container className="space-y-4">
        <p className="text-sm text-muted-foreground">
          You don&apos;t have access to any teams yet.
        </p>
        <Button
          onClick={() => setShowCreateTeam?.(true)}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Plus className="w-4 h-4 mr-2" />
          Create a Team
        </Button>
      </Container>
    );
  }

  console.log(
    teamsLoading,
    "teams loading",
    teams,
    selectedTeamId,
    selectedTeam
  );

  return (
    <Container className="space-y-2" style={{ flex: "1 1 auto" }}>
      <Select
        value={selectedTeamId ? selectedTeamId : undefined}
        onValueChange={handleTeamSelect}
        disabled={teamsLoading}
      >
        <SelectTrigger
          style={{
            width: "100%",
            minWidth: 120,
            fontSize: fontSizes.medium,
            padding: 12,
            border: "none",
            outline: "none",
            height: "auto",
            background: "#00000005",
          }}
        >
          <H2
            style={{
              fontWeight: fontWeights.bold,
              textAlign: "left",
            }}
          >
            {selectedTeam?.name || "Select a team"}
          </H2>
        </SelectTrigger>
        <SelectContent>
          {teams.map((team) => (
            <SelectItem key={team.id} value={team.id}>
              {team.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Container>
  );
}
