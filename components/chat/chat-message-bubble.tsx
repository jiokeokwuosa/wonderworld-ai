"use client";

import { ChatMessageMarkdown } from "@/components/chat/chat-message-markdown";
import { cn } from "@/utils";
import type { ChatMessage } from "@/types/chat";

type ChatMessageBubbleProps = {
  message: ChatMessage;
};

export function ChatMessageBubble({ message }: ChatMessageBubbleProps) {
  const isUser = message.role === "user";
  const variant = isUser ? "user" : "assistant";

  return (
    <div
      className={cn("flex w-full", isUser ? "justify-end" : "justify-start")}
    >
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm",
          isUser
            ? "bg-primary text-primary-foreground rounded-br-md"
            : "border border-border bg-card text-card-foreground rounded-bl-md",
        )}
      >
        <ChatMessageMarkdown content={message.content} variant={variant} />
      </div>
    </div>
  );
}
