"use client";

import { CardContent } from "@/components/ui/card";
import { useTeam } from "@/context/providers/TeamProvider";
import { useUser } from "@/context/providers/UserProvider";
import {
  Box,
  colors,
  Flex,
  fontSizes,
  H1,
  MaxWidthWrapper,
  messagesPadding,
  NiceButton,
  P,
  zIndexes,
} from "@/styles";
import { Plus } from "lucide-react";
import { useState } from "react";
import styled from "styled-components";
import AddUserForm from "./AddUserForm";
import TeamEditor from "./TeamEditor";
import TeamSelector from "./TeamSelector";
import UserList from "./UserList";

const Header = styled(Box)`
  padding: 24px 16px 12px;
  top: 0;
  position: sticky;
  z-index: ${zIndexes.overlay};
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);

  background: #ffffff7a;
`;
export default function TeamSection() {
  const [userListKey, setUserListKey] = useState(0);
  const [showCreateTeam, setShowCreateTeam] = useState(false);
  const [teamSelectorKey, setTeamSelectorKey] = useState(0);
  const { userEmail } = useUser();
  const { selectedTeamId, setSelectedTeamId, userRole, teams, selectedTeam } =
    useTeam();

  const refreshUserList = () => {
    setUserListKey((prevKey) => prevKey + 1);
  };

  const handleTeamDeleted = async (teamid?: string) => {
    setTeamSelectorKey((prev) => prev + 1);
    const filteredTeams = teams.filter((team) => team.id !== teamid);
    const firstTeamId = filteredTeams.length > 0 ? filteredTeams[0].id : null;
    await setSelectedTeamId(firstTeamId);
    //todo: find a workaroudn for this
    window.location.reload();
  };

  console.log(selectedTeamId, "let me try", teams, selectedTeam);
  return (
    <div style={{ color: colors.appBlack, overflowY: "scroll", width: "100%" }}>
      <MaxWidthWrapper
        style={{
          paddingLeft: messagesPadding,
          paddingRight: messagesPadding,
          marginLeft: 0,
        }}
      >
        <Header>
          <H1 style={{ fontSize: fontSizes.medium }}>Team Settings</H1>
        </Header>
        <Box>
          <Flex style={{ padding: 24, paddingBottom: 12 }}>
            {userEmail && userEmail !== "" && (
              <TeamSelector
                key={teamSelectorKey}
                showCreateTeam={showCreateTeam}
                setShowCreateTeam={setShowCreateTeam}
              />
            )}
            <Box style={{ marginLeft: "auto" }}>
              <NiceButton
                onClick={() => setShowCreateTeam(true)}
                style={{ background: "transparent" }}
              >
                <Flex $gap="0px" $align="center">
                  <Plus className="w-4 h-4 mr-2" />
                  {/* TODO: make a modal for this...... */}
                  <P> Create New Team</P>
                </Flex>
              </NiceButton>
            </Box>
          </Flex>
          {selectedTeamId !== "" && (
            <CardContent className="flex flex-col space-y-6">
              {selectedTeamId && userRole === "member" && (
                <div className="text-sm text-muted-foreground">
                  You are a member of this team. Only team administrators can
                  manage team settings.
                </div>
              )}
              {selectedTeamId && userRole === "admin" && (
                <>
                  <TeamEditor
                    teamId={selectedTeamId}
                    onTeamDeleted={handleTeamDeleted}
                  />
                  <div className="my-8">
                    <hr className="border-t border-gray-200" />
                  </div>
                  <AddUserForm
                    onUserAdded={refreshUserList}
                    teamId={selectedTeamId}
                  />
                  <div className="my-8">
                    <hr className="border-t border-gray-200" />
                  </div>
                  <UserList key={userListKey} teamId={selectedTeamId} />
                </>
              )}
            </CardContent>
          )}
        </Box>
      </MaxWidthWrapper>
    </div>
  );
}
