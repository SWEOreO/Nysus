import { Message } from "@/types";
import { Loader2 } from "lucide-react";

export default function MessagesContainer({
  isLoadingMessages,
  messages,
  renderMessage,
  ref,
}: {
  isLoadingMessages?: boolean;
  messages: Message[];
  renderMessage: (message: Message, index: number) => JSX.Element;
  ref?: any;
}) {
  return (
    <div
      className="flex-1"
      style={{ flex: 1, padding: 12, paddingTop: 24, paddingBottom: 24 }}
    >
      {isLoadingMessages ? (
        <div className="flex items-center justify-center h-full">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : !Array.isArray(messages) || messages.length === 0 ? (
        <div className="flex items-center justify-center h-full text-muted-foreground">
          No messages yet. Start a conversation!
        </div>
      ) : (
        <div className="space-y-4" ref={ref}>
          {messages.map((message, index) => renderMessage(message, index))}
        </div>
      )}
    </div>
  );
}
