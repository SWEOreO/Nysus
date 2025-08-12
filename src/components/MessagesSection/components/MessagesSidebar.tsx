import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { P } from "@/styles/text";
import { ChatUser } from "@/types";
import { Loader2, Plus, Users } from "lucide-react";

interface Props {
  chats: {
    id: string;
    created_at: string | null;
    user_ids: string[];
    users: ChatUser[];
  }[];
  setShowNewMessage: (b: boolean) => void;
  isInitialLoading?: boolean;
  email: any;
  setActiveConversation: (s: string | null) => void;
  activeConversation: string | null;
  currentUserUUID: string;
}

const MessagesSidebar = ({
  chats,
  setShowNewMessage,
  isInitialLoading,
  setActiveConversation,
  activeConversation,
  email,
  currentUserUUID,
}: Props) => {
  return (
    <div className="flex flex-col w-64 border-r border-border">
      <div className="p-4 flex justify-between items-center">
        <h1 className="text-xl font-semibold">Messages</h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setShowNewMessage(true)}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <Separator />
      <ScrollArea className="flex-1">
        {isInitialLoading ? (
          <div className="flex items-center justify-center p-4">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : chats.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <Card className="w-full">
              <CardContent className="flex flex-col items-center space-y-4 p-6">
                <Users className="h-12 w-12 text-muted-foreground" />
                <P>
                  When you add members to this team, you will be able to send
                  them a message.
                </P>
                <Button onClick={() => setShowNewMessage(true)}>
                  Start a conversation
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          chats.map((conversation) => (
            <div
              key={conversation.id}
              className={`p-4 cursor-pointer hover:bg-accent ${
                activeConversation === conversation.id ? "bg-accent" : ""
              }`}
              //todo: fix this more
              style={{ borderBottom: "solid 1px #010a1621" }}
              onClick={() => setActiveConversation(conversation.id)}
            >
              <div className="flex items-center space-x-4">
                <Avatar>
                  <AvatarFallback>
                    {conversation.users
                      ?.find((u) => u.email && u.email !== email)
                      ?.email?.[0]?.toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {conversation.users?.length === 1
                      ? "You"
                      : conversation.users?.find(
                          (u: ChatUser) => u.id !== currentUserUUID
                        )?.email || "Unknown User"}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </ScrollArea>
    </div>
  );
};

export default MessagesSidebar;
