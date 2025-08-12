"use client";

import Input from "@/components/Input";
import { toastSettings } from "@/constants";
import { Box, devices, Flex, P, SmallText } from "@/styles";
import { Button } from "@/styles/buttons";
import { colors } from "@/styles/colors";
import { Loader2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import styled from "styled-components";
import { deleteTeam, getTeamDetails, updateTeam } from "./actions";

const StyledRow = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
  padding: 8px;

  @media ${devices.tablet} {
    flex-direction: row;
  }
`;

interface TeamEditorProps {
  teamId: string;
  onTeamDeleted?: (a?: any) => void;
}

export default function TeamEditor({ teamId, onTeamDeleted }: TeamEditorProps) {
  const [teamName, setTeamName] = useState("");
  const [domains, setDomains] = useState<string[]>([]);
  const [newDomain, setNewDomain] = useState("");
  const [loading, setLoading] = useState(true);
  const [isUpdatingName, setIsUpdatingName] = useState(false);
  const [isUpdatingDomain, setIsUpdatingDomain] = useState(false);

  const router = useRouter();

  useEffect(() => {
    const loadTeamDetails = async () => {
      const result = await getTeamDetails(teamId);
      if (result.success && result.team) {
        setTeamName(result.team.name);
        setDomains(result.team.email_domain_whitelist || []);
      }
      setLoading(false);
    };

    loadTeamDetails();
  }, [teamId]);

  const handleUpdateTeam = useCallback(async () => {
    setIsUpdatingName(true);
    try {
      await updateTeam(teamId, {
        name: teamName,
        email_domain_whitelist: domains,
      });
      toast("Team Updated", {
        ...toastSettings,
      });
    } finally {
      setIsUpdatingName(false);
    }
  }, [teamId, teamName, domains]);

  const addDomain = useCallback(async () => {
    if (!newDomain) return;

    const domainRegex =
      /^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/;
    if (!domainRegex.test(newDomain)) {
      toast.error("Please enter a valid domain", {
        ...toastSettings,
      });
      return;
    }

    if (!domains.includes(newDomain)) {
      setIsUpdatingDomain(true);
      try {
        const updatedDomains = [...domains, newDomain];
        const result = await updateTeam(teamId, {
          email_domain_whitelist: updatedDomains,
        });

        if (result.success) {
          setDomains(updatedDomains);
          setNewDomain("");
          toast("Success", {
            ...toastSettings,
          });
        }
      } finally {
        setIsUpdatingDomain(false);
      }
    }
  }, [teamId, domains, newDomain]);

  const removeDomain = useCallback(
    async (domain: string) => {
      const updatedDomains = domains.filter((d) => d !== domain);
      const result = await updateTeam(teamId, {
        email_domain_whitelist: updatedDomains,
      });

      if (result.success) {
        setDomains(updatedDomains);
      }
    },
    [teamId, domains]
  );

  const handleDeleteTeam = useCallback(async () => {
    if (
      window.confirm(
        "Are you sure you want to delete this team? This action cannot be undone."
      )
    ) {
      const result = await deleteTeam(teamId);
      if (result.success) {
        onTeamDeleted?.(teamId);
      }
    }
  }, [teamId, onTeamDeleted]);

  if (loading) return <Loader2 className="h-4 w-4 animate-spin" />;

  return (
    <div
      className="space-y-6"
      style={{
        boxShadow:
          "rgb(255 255 255 / 25%) 0px 12px 22px -20px, rgb(255 255 255 / 0%) 0px 30px 60px -50px",
      }}
    >
      <StyledRow>
        <Box className="space-y-2" style={{ flex: "1" }}>
          <P>Team Name</P>
          <Flex $gap="8px" $dir="column">
            <Input
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Enter team name"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleUpdateTeam();
                }
              }}
            />
            <Button
              onClick={handleUpdateTeam}
              style={{ alignSelf: "flex-start" }}
              disabled={isUpdatingName}
            >
              {isUpdatingName ? "Updating..." : "Update"}
            </Button>
          </Flex>
        </Box>

        <Box className="space-y-2" style={{ flex: "1" }}>
          <P>Whitelisted Email Domains</P>
          <Flex $gap="8px" $dir="column">
            <Input
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value)}
              placeholder="example.com"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addDomain();
                }
              }}
            />
            <Button
              onClick={addDomain}
              style={{ alignSelf: "flex-start" }}
              disabled={isUpdatingDomain}
            >
              {isUpdatingDomain ? "Updating..." : "Add"}
            </Button>
          </Flex>

          <div className="flex flex-wrap gap-2 mt-2">
            {domains.map((domain) => (
              <Flex
                key={domain}
                style={{
                  padding: 8,
                  gap: 2,
                  borderRadius: 8,
                  background: colors.transGray,
                }}
              >
                <SmallText>{domain}</SmallText>
                <button
                  onClick={() => removeDomain(domain)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="w-3 h-3" />
                </button>
              </Flex>
            ))}
          </div>
        </Box>
      </StyledRow>
      <Box style={{ textAlign: "right" }}>
        <Button
          style={{
            color: colors.red,
            background: "transparent",
            marginLeft: "auto",
          }}
          onClick={handleDeleteTeam}
        >
          Delete Team
        </Button>
      </Box>
    </div>
  );
}
