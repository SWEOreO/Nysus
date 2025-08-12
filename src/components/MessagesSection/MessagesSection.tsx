"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useUser } from "@/context/providers/UserProvider";
import { useNotifications } from "@/hooks/useNotifications";
import { colors, Flex } from "@/styles";
import { fonts, fontWeights } from "@/styles/fontStyles";
import { Chat, Message, User } from "@/types";
import { createClient } from "@/utils/supabase/client";
import { BellOutlined } from "@ant-design/icons";
import { Loader2, Send } from "lucide-react";
import {
  MouseEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import NotificationBadge from "../Notifications/NotificationBadge";
import NotificationsDropdown from "../Notifications/NotificationsDropdown";
import { stickyStyles } from "./common";
import MessagesContainer from "./components/MessagesContainer";
import MessagesHeader from "./components/MessagesHeader";
import MessagesSidebar from "./components/MessagesSidebar";
import { useSearchParams } from 'next/navigation';

const supabase = createClient();

// Add this helper function near the top of the file
const getRelativeTime = (timestamp: string) => {
  const now = new Date();
  const messageTime = new Date(timestamp);
  const diffInSeconds = Math.floor(
    (now.getTime() - messageTime.getTime()) / 1000
  );

  if (diffInSeconds < 60) {
    return "Just now";
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes}m ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours}h ago`;
  }

  return messageTime.toLocaleString();
};

export default function Component() {
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [activeConversation, setActiveConversation] = useState<string | null>(
    null
  );
  const [showNewMessage, setShowNewMessage] = useState(false);
  const [chats, setChats] = useState<Chat[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageInput, setMessageInput] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [currentUserUUID, setCurrentUserUUID] = useState<string | null>(null);
  const { userName, userEmail, userRole, userId } = useUser();

  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(null);
  const newMessageCardRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const { unreadCount, refetch } = useNotifications();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        behavior: "smooth",
        top: scrollRef.current.scrollHeight,
      });
    }
  }, [messages.length]);

  useEffect(() => {
    const fetchCurrentUserUUID = async () => {
      try {
        const {
          data: { user },
          error,
        } = await supabase.auth.getUser();

        if (error) throw error;

        if (user) {
          setCurrentUserUUID(user.id);
          setCurrentUserEmail(user.email || "");
        }
      } catch (error) {
        console.error("Error fetching current user UUID:", error);
      }
    };

    fetchCurrentUserUUID();
  }, []);

  useEffect(() => {
    if (currentUserUUID) {
      fetchChats();
    } else {
      console.log("No currentUserUUID available, waiting...");
    }
  }, [currentUserUUID]);

  useEffect(() => {
    if (activeConversation) {
      // Initial fetch with loading state
      fetchMessages(activeConversation, true);

      // Set up polling without loading state
      const interval = setInterval(() => {
        fetchMessages(activeConversation, false);
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [activeConversation]);

  // Polling for chats (every 10 seconds)
  useEffect(() => {
    if (currentUserUUID) {
      // Initial fetch with loading indicator
      fetchChats(true);

      // Set up polling without loading indicator
      const interval = setInterval(() => fetchChats(false), 10000);

      return () => clearInterval(interval);
    }
  }, [currentUserUUID]);

  // Add this effect to handle URL parameters
  useEffect(() => {
    const chatId = searchParams.get('chatId');
    if (chatId) {
      setActiveConversation(chatId);
    }
  }, [searchParams]);

  // Simplified fetch functions
  const fetchChats = useCallback(
    async (isInitialFetch: boolean = false) => {
      if (isInitialFetch) setIsInitialLoading(true);
      try {
        const response = await fetch(`/api/chats?userId=${currentUserUUID}`);
        const data = await response.json();
        setChats(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching chats:", error);
        setChats([]);
      } finally {
        if (isInitialFetch) setIsInitialLoading(false);
      }
    },
    [currentUserUUID, setIsInitialLoading, setChats]
  );

  // Wrap fetchMessages in useCallback for optimization
  const fetchMessages = useCallback(
    async (chatId: string, isInitialFetch: boolean) => {
      if (isInitialFetch) setIsLoadingMessages(true);
      try {
        const response = await fetch(`/api/messages?chatId=${chatId}`);
        const data = await response.json();
        setMessages(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching messages:", error);
        setMessages([]);
      } finally {
        if (isInitialFetch) setIsLoadingMessages(false);
      }
    },
    [setIsLoadingMessages, setMessages]
  ); // Add dependencies

  const sendMessage = async () => {
    if (!messageInput.trim() || !activeConversation || !currentUserUUID) return;

    setIsSendingMessage(true);
    try {
      // Send the message
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chatId: activeConversation,
          content: messageInput,
          userId: currentUserUUID,
        }),
      });

      const data: Message = await response.json();
      setMessages([...messages, data]);

      // Get sender's profile first
      const { data: profileData } = await supabase
        .from("profiles")
        .select("first_name")
        .eq("id", currentUserUUID)
        .single();

      // Create notification for other chat participants
      const currentChat = chats.find((chat) => chat.id === activeConversation);
      if (currentChat) {
        const recipientIds = currentChat.user_ids.filter(
          (id) => id !== currentUserUUID
        );
        const senderName =
          profileData?.first_name ||
          currentUserEmail?.split("@")[0] ||
          "Someone";

        // Create a notification for each recipient
        await Promise.all(
          recipientIds.map((recipientId) =>
            fetch("/api/notifications", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                user_id: recipientId,
                type: "message_received",
                title: "New Message",
                message:
                  messageInput.slice(0, 100) +
                  (messageInput.length > 100 ? "..." : ""),
                payload: {
                  chat_id: activeConversation,
                  sender_name: senderName,
                  sender_id: currentUserUUID,
                  sender_email: currentUserEmail,
                },
              }),
            })
          )
        );
      }

      setMessageInput("");
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setIsSendingMessage(false);
    }
  };

  // Add function to fetch users
  const fetchUsers = useCallback(async () => {
    setIsLoadingUsers(true);
    try {
      const response = await fetch("/api/users");
      const data: User[] = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setIsLoadingUsers(false);
    }
  }, [setIsLoadingUsers, setUsers]);

  // Add function to start a chat with a user
  const startChatWithUser = async (selectedUserId: string) => {
    if (!currentUserUUID) {
      console.log("No currentUserUUID available, cannot start chat");
      return;
    }

    try {
      const response = await fetch("/api/chats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: currentUserUUID,
          participantIds: [selectedUserId],
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setChats([data, ...chats]);
        setActiveConversation(data.id);
        setShowNewMessage(false);
      } else {
        console.error("Failed to create chat:", data.error);
      }
    } catch (error) {
      console.error("Error creating chat:", error);
    }
  };

  // Add useEffect to fetch users when modal opens
  useEffect(() => {
    if (showNewMessage) {
      fetchUsers();
    }
  }, [showNewMessage]);

  // Update message rendering to use Supabase types
  const renderMessage = (message: Message, index: number) => {
    const isCurrentUser = message.user_id === currentUserUUID;
    const sender = isCurrentUser
      ? currentUserEmail
      : chats
          .find((chat) => chat.id === activeConversation)
          ?.users?.find((u) => u.id === message.user_id)?.email ||
        "Unknown User";

    // Check if previous message was from the same sender
    const previousMessage = index > 0 ? messages[index - 1] : null;
    const isSequential = previousMessage?.user_id === message.user_id;
    const style = isCurrentUser ? { background: colors.blue } : {};
    return (
      <div
        key={message.id}
        className={`flex ${isCurrentUser ? "justify-end" : "justify-start"} ${
          isSequential ? "mt-1" : "mt-4"
        }`}
      >
        <div
          className={`flex ${
            isCurrentUser ? "flex-row-reverse" : "flex-row"
          } items-start gap-2 max-w-[80%]`}
        >
          {!isSequential && (
            <Avatar className="w-8 h-8">
              <AvatarFallback>
                {sender?.[0]?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
          )}
          {isSequential && <div className="w-8" />}
          <div className="flex flex-col">
            <div
              className={`flex items-center gap-2 mb-1 ${
                isCurrentUser ? "flex-row-reverse" : "flex-row"
              }`}
            >
              {!isSequential && (
                <span className="text-sm font-medium">
                  {isCurrentUser ? "You" : sender}
                </span>
              )}
              <span className="text-xs text-muted-foreground">
                {getRelativeTime(message.created_at || "")}
              </span>
            </div>
            <div
              className={`rounded-lg p-3 ${
                isCurrentUser
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted"
              }`}
              style={style}
            >
              <p className="text-sm" style={{ fontWeight: fontWeights.medium }}>
                {message.content}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const handleOverlayClick = (e: MouseEvent) => {
    if (
      newMessageCardRef.current &&
      !newMessageCardRef.current.contains(e.target as Node)
    ) {
      setShowNewMessage(false);
    }
  };

  const inactiveRender = useMemo(() => {
    return (
      !activeConversation &&
      !isLoading && (
        <div className="flex items-center justify-center h-full text-muted-foreground">
          All messages are end-to-end encrypted.
        </div>
      )
    );
  }, [activeConversation, isLoading]);

  const handleNotificationsOpen = () => {
    setShowNotifications((prev) => !prev);
    // Only refetch when opening
    if (!showNotifications) {
      refetch();
    }
  };

  const handleMessageNotificationClick = (chatId: string) => {
    setActiveConversation(chatId);
    setShowNotifications(false);
  };

  return (
    <div
      className="flex h-screen w-full bg-background text-foreground"
      style={{ fontFamily: fonts.default }}
    >
      <MessagesSidebar
        chats={chats}
        setShowNewMessage={setShowNewMessage}
        email={userEmail ?? ""}
        setActiveConversation={setActiveConversation}
        activeConversation={activeConversation}
        isInitialLoading={isInitialLoading}
        currentUserUUID={currentUserUUID!}
      />
      <div className="flex-1 flex flex-col">
        <div className="flex justify-end p-4 border-b border-border">
          <div className="flex items-center space-x-2">
            <div style={{ position: "relative" }}>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleNotificationsOpen}
              >
                <BellOutlined className="h-4 w-4" />
                <NotificationBadge count={unreadCount} />
              </Button>
              {showNotifications && (
                <NotificationsDropdown
                  onClose={() => setShowNotifications(false)}
                  onMessageClick={handleMessageNotificationClick}
                />
              )}
            </div>

            <Button variant="ghost">{currentUserEmail || "Loading..."}</Button>
          </div>
        </div>
        <Flex
          style={{
            flex: 1,
            overflow: "scroll",
          }}
          $dir="column"
          ref={scrollRef}
        >
          {inactiveRender}

          {activeConversation && (
            <>
              <MessagesHeader
                email={userEmail ?? ""}
                chats={chats}
                activeConversation={activeConversation}
              />
              <MessagesContainer
                messages={messages}
                renderMessage={renderMessage}
                isLoadingMessages={isLoadingMessages}
              />
              <div
                className="p-4 border-t border-border"
                style={{
                  ...stickyStyles,
                  bottom: 0,
                }}
              >
                <div className="flex items-center space-x-2">
                  <Input
                    className="flex-1"
                    placeholder="Type a message"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        sendMessage();
                      }
                    }}
                  />
                  {/* <Button size="icon" variant="ghost">
                  <Smile className="h-4 w-4" />
                </Button> */}
                  <Button
                    size="icon"
                    onClick={sendMessage}
                    disabled={isSendingMessage || !messageInput.trim()}
                  >
                    {isSendingMessage ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            </>
          )}
        </Flex>
      </div>
      {showNewMessage && (
        <div
          className="absolute inset-0 bg-background/80 flex items-start justify-center pt-20"
          onClick={handleOverlayClick}
        >
          <Card className="w-96" ref={newMessageCardRef}>
            <CardContent className="p-0">
              <div className="p-4 border-b border-border">
                <h3 className="text-lg font-semibold">New message</h3>
              </div>
              <div className="p-4">
                <Input
                  placeholder="Search for a team member"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="p-4 border-t border-border">
                <h4 className="text-sm font-semibold mb-2">ALL MEMBERS</h4>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {isLoadingUsers ? (
                    <div className="flex justify-center p-4">
                      <Loader2 className="h-6 w-6 animate-spin" />
                    </div>
                  ) : (
                    users
                      .filter((user) =>
                        user.email
                          ?.toLowerCase()
                          .includes(searchQuery.toLowerCase())
                      )
                      .map((user) => (
                        <div
                          key={user.id}
                          className="flex items-center space-x-2 cursor-pointer hover:bg-accent rounded p-2"
                          onClick={() => startChatWithUser(user.id)}
                        >
                          <Avatar className="w-8 h-8">
                            <AvatarFallback>
                              {user.email?.[0]?.toUpperCase() || "U"}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="font-medium">
                              {user.email || "Unnamed User"}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {user.email}
                            </div>
                          </div>
                        </div>
                      ))
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
