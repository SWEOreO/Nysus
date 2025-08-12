import { Avatar, AvatarFallback } from "@/booking/components/ui/avatar";
import { Bot } from "lucide-react";
import React from "react";

interface MessageProps {
  content: string;
  timestamp: string;
  isUser: boolean;
}

export const Message: React.FC<MessageProps> = ({ content, timestamp, isUser }) => {
  return (
    <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      <Avatar className={`h-8 w-8 ${isUser ? 'bg-primary/20' : 'bg-secondary'}`}>
        {!isUser && <Bot className="h-4 w-4 text-primary" />}
        <AvatarFallback>{isUser ? 'U' : 'D'}</AvatarFallback>
      </Avatar>
      <div className={`relative max-w-[75%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`px-3 py-2 rounded-lg ${
            isUser
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary/80'
          }`}
        >
          <p className="text-sm whitespace-pre-line">{content}</p>
        </div>
        <span className="text-xs text-muted-foreground mt-1 inline-block">
          {timestamp}
        </span>
      </div>
    </div>
  );
};
