"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Chat } from "@/types";
import { stickyStyles } from "../common";

const MessagesHeader = ({
  chats,
  activeConversation,
  email,
}: {
  chats: Chat[];
  activeConversation: string | null;
  email: string;
}) => (
  <div
    className="flex justify-between items-center p-4 border-b border-border"
    style={{
      top: 0,
      ...stickyStyles,
    }}
  >
    <div className="flex items-center space-x-4">
      <Avatar>
        <AvatarFallback>
          {chats
            .find((c) => c.id === activeConversation)
            ?.users?.find((u) => u.email && u.email !== email)
            ?.email?.[0]?.toUpperCase() || "U"}
        </AvatarFallback>
      </Avatar>
      <h2 className="text-lg font-semibold">
        {chats
          .find((c) => c.id === activeConversation)
          ?.users?.find((u) => u.email && u.email !== email)?.email ||
          "Unknown User"}
      </h2>
      {/* <ChevronDown className="h-4 w-4" /> */}
    </div>
  </div>
);

export default MessagesHeader;
