"use client";
import { useIssueStore } from "@/context/providers/IssuesProvider";
import { useTeam } from "@/context/providers/TeamProvider";
import { AppContainer, Box, Button, devices, H1, Main, P } from "@/styles";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import styled from "styled-components";
import TasksSection from "./components/TasksSection/TasksSection";

export default function TasksPage() {
  const { selectedTeam, userEmail } = useTeam();
  const router = useRouter();
  const setTeamId = useIssueStore((state) => state.setTeamId);

  useEffect(() => {
    if (selectedTeam?.id) {
      setTeamId(selectedTeam.id);
    }
  }, [selectedTeam?.id, setTeamId]);

  if (!selectedTeam || !userEmail) {
    return (
      <AppContainer>
        <Main>
          <Box
            style={{
              textAlign: "center",
              maxWidth: "400px",
              margin: "auto",
              marginTop: "100px",
            }}
          >
            <H1>Select or Create a Team</H1>
            <P style={{ margin: "20px 0" }}>
              You need to be part of a team to create and manage tasks.
            </P>
            <Button
              onClick={() => router.push("/app/team")}
              style={{ width: "200px" }}
            >
              Go to Teams
            </Button>
          </Box>
        </Main>
      </AppContainer>
    );
  }

  return (
    <Row>
      <TasksSection />
    </Row>
  );
}

const Row = styled(Box)`
  width: 100%;
  display: flex;
  flex-flow: column;

  @media ${devices.tablet} {
    flex-flow: row;
    align-items: flex-start;
  }
`;
