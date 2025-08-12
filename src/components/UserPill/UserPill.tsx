"use client";
import { logout } from "@/lib/logout";
import { colors, fontSizes, fontWeights, P, Pill } from "@/styles";
import { UserOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Dropdown } from "antd";
import styled from "styled-components";

const Container = styled(Pill)`
  cursor: pointer;
  gap: 12px;
  display: flex;
  flex-direction: row;
  align-items: center;
  font-size: ${fontSizes.small};
`;

export default function UserPill({
  userEmail,
  userName,
}: {
  userEmail?: string;
  userName?: string;
}) {
  const items: MenuProps["items"] = [
    {
      key: "1",
      label: <P>{userEmail}</P>,
    },

    {
      key: "4",
      danger: true,
      label: "Log Out",
      onClick: async () => {
        await logout();
      },
    },
  ];

  return (
    <Dropdown menu={{ items }}>
      <Container>
        <UserOutlined style={{ fontSize: 12, color: colors.blue }} />
        <P
          style={{ fontWeight: fontWeights.medium, fontSize: fontSizes.small }}
          as="a"
          href="/app/profile"
        >
          {userName}
        </P>
      </Container>
    </Dropdown>
  );
}
