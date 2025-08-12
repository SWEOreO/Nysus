'use client'

import useClickOutside from "@/hooks/useClickOutside";
import { useNotifications } from "@/hooks/useNotifications";
import { Box, colors, Flex, fonts, fontSizes, H2 } from "@/styles";
import { createClient } from "@/utils/supabase/client";
import React, { useRef, useState } from "react";
import styled from "styled-components";
import NotificationItem from "./NotificationItem";

const NotificationContainer = styled(Box)`
  position: absolute;
  top: 100%;
  right: 0;
  width: 420px;
  background: #030304e0;
  backdrop-filter: blur(24px);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  margin-top: 8px;
  z-index: 1000;
  border: solid 1px #ffffff38;
  backdrop-filter: blur(24px);
  font-family: ${fonts.default};
  //TODO: blur the background of this
`;

const NotificationHeader = styled(Flex)`
  padding: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const NotificationTabs = styled(Flex)`
  padding: 8px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  gap: 16px;
`;

const Tab = styled.button<{ $active?: boolean }>`
  background: none;
  border: none;
  color: ${(props) => (props.$active ? "white" : "rgba(255, 255, 255, 0.6)")};
  padding: 8px 12px;
  cursor: pointer;
  font-size: 14px;
  border-radius: 16px;
  background: ${(props) =>
    props.$active ? "rgba(255, 255, 255, 0.1)" : "transparent"};

  &:hover {
    color: white;
  }
`;

const CloseButton = styled.button`
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

const MarkAllRead = styled.button`
  background: none;
  border: none;
  color: #3b82f6;
  padding: 12px 16px;
  cursor: pointer;
  font-size: 14px;
  width: 100%;
  text-align: right;
  border-top: 1px solid rgba(255, 255, 255, 0.1);

  &:hover {
    text-decoration: underline;
  }
`;

interface Props {
  onClose: () => void;
  onMessageClick?: (chatId: string) => void;
}

export type NotificationPayload = {
  message_received: {
    chat_id: string;
    message_preview: string;
    sender_id: string;
    sender_email: string;
  };
  task_assigned: {
    task_id: string;
    task_title: string;
    assigner_id: string;
  };
  mention: {
    document_id: string;
    context: string;
    mentioned_by_id: string;
  };
  // Add more notification types as needed
};

// Type guard to check payload type
export function isMessagePayload(
  payload: any
): payload is NotificationPayload["message_received"] {
  return payload && typeof payload.chat_id === "string";
}

const supabase = createClient();

const NotificationsDropdown: React.FC<Props> = ({ onClose, onMessageClick }) => {
  const [activeTab, setActiveTab] = useState("all");
  const { notifications, isLoading, refetch } = useNotifications();

  const markAllAsRead = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("No user found");

      const { error } = await supabase
        .from("notifications")
        .update({ read: true })
        .eq("user_id", user.id)
        .eq("read", false);

      if (error) throw error;

      await refetch();
    } catch (error) {
      console.error("Error marking all as read:", error);
    }
  };

  const ref = useRef(null);
  useClickOutside(ref, () => onClose());

  return (
    <NotificationContainer ref={ref}>
      <NotificationHeader $justify="space-between" $align="center">
        <H2
          style={{ margin: 0, fontSize: fontSizes.medium, color: colors.white }}
        >
          Notifications
        </H2>
        <CloseButton onClick={onClose}>×</CloseButton>
      </NotificationHeader>

      <NotificationTabs>
        <Tab $active={activeTab === "all"} onClick={() => setActiveTab("all")}>
          All
        </Tab>
        <Tab
          $active={activeTab === "inbox"}
          onClick={() => setActiveTab("inbox")}
        >
          Inbox
        </Tab>
        <Tab
          $active={activeTab === "system"}
          onClick={() => setActiveTab("system")}
        >
          System
        </Tab>
      </NotificationTabs>

      <Box style={{ maxHeight: "400px", overflow: "auto" }}>
        {isLoading ? (
          <Flex $justify="center" $padding="16px">
            <span>Loading...</span>
          </Flex>
        ) : notifications.length === 0 ? (
          <Flex $justify="center" $padding="16px">
            <span>No notifications</span>
          </Flex>
        ) : (
          <>
            {notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onClick={onClose}
                refetch={refetch}
                onMessageClick={onMessageClick}
              />
            ))}
            {notifications.some((n) => !n.read) && (
              <MarkAllRead onClick={markAllAsRead}>
                Mark all as read
              </MarkAllRead>
            )}
          </>
        )}
      </Box>
    </NotificationContainer>
  );
};

export default NotificationsDropdown;
