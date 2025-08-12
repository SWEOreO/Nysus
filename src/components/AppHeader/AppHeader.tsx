import { buttonFontSize } from "@/constants";
import { useNotifications } from "@/hooks/useNotifications";
import { Box, Flex, NewStickyHeader, Pill } from "@/styles";
import { PropsWithChildren } from "@/types";
import { BellOutlined, SearchOutlined } from "@ant-design/icons";
import React from "react";
import NotificationBadge from "../Notifications/NotificationBadge";
import NotificationsDropdown from "../Notifications/NotificationsDropdown";
import UserPill from "../UserPill";

const headerPadding = "14px 16px 2px";

const AppHeader = ({
  children,
  nav,
  userEmail,
  userName,
}: {
  nav?: React.ReactNode;
  userEmail?: string;
  userName?: string;
} & PropsWithChildren) => {
  const [showNotifications, setShowNotifications] = React.useState(false);
  const { unreadCount, refetch } = useNotifications();

  const handleNotificationsOpen = () => {
    setShowNotifications((prev) => !prev);
    // Only refetch when opening
    if (!showNotifications) {
      refetch();
    }
  };

  return (
    <NewStickyHeader>
      <Flex $align="center" $justify="flex-start" $padding={headerPadding}>
        {nav}

        <Flex
          style={{ marginLeft: "auto" }}
          $align="center"
          $justify="flex-end"
          $gap="12px"
        >
          <Pill>
            <SearchOutlined
              style={{ fontSize: buttonFontSize }}
              color="white"
            />
          </Pill>
          <Box style={{ position: "relative" }}>
            <Pill
              as="button"
              onClick={handleNotificationsOpen}
              style={{ cursor: "pointer" }}
            >
              <BellOutlined
                style={{ fontSize: buttonFontSize }}
                color="white"
              />
              <NotificationBadge count={unreadCount} />
            </Pill>
            {showNotifications && (
              <NotificationsDropdown
                onClose={() => setShowNotifications(false)}
              />
            )}
          </Box>
          <UserPill userEmail={userEmail} userName={userName} />
        </Flex>
      </Flex>
      <Box style={{ padding: "0 16px" }}>{children}</Box>
    </NewStickyHeader>
  );
};

export default AppHeader;
