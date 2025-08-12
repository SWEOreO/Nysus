"use client";
import { useTeam } from "@/context/providers/TeamProvider";
import { useUser } from "@/context/providers/UserProvider";
import { logout } from "@/lib/logout";
import {
  Box,
  colors,
  Flex,
  fontSizes,
  fontWeights,
  StyledA,
  Text,
} from "@/styles";
import type { MenuProps } from "antd";
import { Dropdown } from "antd";
import { useMemo } from "react";
import { FaChevronDown } from "react-icons/fa6";
import styled from "styled-components";

const Container = styled(Flex)`
  cursor: pointer;
  gap: 12px;
`;

export const LetterContainer = styled(Flex).attrs({ as: "a" })`
  padding: 12px;
  border-radius: 38px;
  height: 38px;
  width: 38px;
  font-weight: ${fontWeights.semiBold};
  font-size: ${fontSizes.default};
  align-items: center;
  justify-content: center;
  color: ${colors.appBlackText};
  background: ${colors.white};
`;

const StyledText = styled(Text)`
  font-size: ${fontSizes.mediumSmall};
  font-weight: ${fontWeights.light};
  color: rgba(255, 255, 255, 0.5);
`;

const StyledLink = styled(StyledA)`
  width: 100%;
  color: ${colors.appBlackText};
  font-weight: ${fontWeights.semiBold};
  font-size: ${fontSizes.mediumSmall};
`;

const NEON_COLORS: string[] = [
  "#d40046", // Vibrant Neon Pink
  "#00ffe0", // Electric Aqua
  "#ff9900", // Neon Orange
  colors.black,
  "#00ccff", // Vibrant Sky Blue
  "#ff00ff", // Electric Magenta
  "#ffcc00", // Neon Yellow
  "#6600ff", // Bright Neon Purple
  colors.orange,
  "#ff006e", // Radiant Cerise
  "#ff1a75", // Neon Coral
  colors.blue2,
  "#ff0033", // Bright Scarlet
  "rgb(114 50 249)",
  "#33ccff", // Neon Cyan
  "#ff005e", // Neon Crimson
  "#4446ff", // that NEON BITCH
  "#ff66cc", // Neon Bubblegum
  "#d40046", // Fluorescent Red
  "#dd00aa", // Aqua Glow,
  colors.electric,
  colors.blue,
];

const getColorFromString = (str?: string): string => {
  if (!str) return "#FFFFFF";

  // Create a simple hash from the string
  const hash = str.split("").reduce((acc, char) => {
    return char.charCodeAt(0) + ((acc << 5) - acc);
  }, 0);

  // Use the hash to pick a color from our array
  const index = Math.abs(hash) % NEON_COLORS.length;
  return NEON_COLORS[index];
};

export default function MenuDropDown({ isCollapsed = false }) {
  const { userName } = useUser();
  const { selectedTeam } = useTeam();

  const items: MenuProps["items"] = useMemo(
    () => [
      {
        key: "1",
        label: (
          <StyledA href="/app/team" style={{ width: "100%" }}>
            Team
          </StyledA>
        ),
      },
      {
        key: "2",
        label: (
          <StyledA
            href="mailto:omari@nysus.app"
            target="_blank"
            style={{ width: "100%" }}
          >
            Contact Us
          </StyledA>
        ),
      },
      {
        key: "3",
        danger: true,
        label: "Log Out",
        onClick: () => logout(),
      },
    ],
    [],
  );

  const init = useMemo(() => {
    return selectedTeam?.name?.[0] ?? "";
  }, [selectedTeam]);

  const displayName = useMemo(() => {
    return selectedTeam ? selectedTeam.name : "No Team Selected";
  }, [selectedTeam, userName]);

  const teamInfo = useMemo(() => {
    if (!selectedTeam) return "";
    const memberText = selectedTeam.member_count === 1 ? "member" : "members";
    return `${selectedTeam.tier || "Free"} • ${
      selectedTeam.member_count || 0
    } ${memberText}`;
  }, [selectedTeam]);

  const rendered = useMemo(() => {
    if (isCollapsed) return null;

    return (
      <>
        <Box style={{ flex: 1 }}>
          <Text>{displayName}</Text>
          <StyledText>{teamInfo}</StyledText>
        </Box>
        <FaChevronDown size={12} color="rgba(255, 255, 255, 0.5)" />
      </>
    );
  }, [isCollapsed, displayName, teamInfo]);

  // if (userLoading || teamLoading) {
  //   return (
  //     <Container
  //       $align="center"
  //       style={{ marginLeft: "auto", marginRight: "auto" }}
  //     >
  //       <LetterContainer>...</LetterContainer>
  //       {!isCollapsed && (
  //         <Box style={{ flex: 1 }}>
  //           <Text>Loading...</Text>
  //         </Box>
  //       )}
  //     </Container>
  //   );
  // }

  return (
    <Dropdown menu={{ items }} trigger={["click"]}>
      <Container
        $align="flex-start"
        style={{
          justifyContent: isCollapsed ? "center" : "flex-start",
        }}
      >
        <LetterContainer
          style={{
            backgroundColor: getColorFromString(selectedTeam?.name),
            color: colors.white,
            textShadow: "1px 1px #00000038",
          }}
          href="/app"
        >
          {init}
        </LetterContainer>
        {rendered}
      </Container>
    </Dropdown>
  );
}
