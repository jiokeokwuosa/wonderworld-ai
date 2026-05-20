"use client";

import { useEffect, useRef } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { ChatMessage } from "@/types/chat";
import { ChatEmptyState } from "@/components/chat/chat-empty-state";
import { ChatMessageBubble } from "@/components/chat/chat-message-bubble";
import { ChatTypingIndicator } from "@/components/chat/chat-typing-indicator";

type ChatMessageListProps = {
  messages: ChatMessage[];
  isLoading: boolean;
};

export function ChatMessageList({ messages, isLoading }: ChatMessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <ScrollArea className="min-h-0 flex-1">
      <div className="flex flex-col gap-4 px-4 py-4">
        {messages.length === 0 && !isLoading ? <ChatEmptyState /> : null}
        {messages.map((message) => (
          <ChatMessageBubble key={message.id} message={message} />
        ))}
        {isLoading ? <ChatTypingIndicator /> : null}
        <div ref={bottomRef} aria-hidden className="h-px shrink-0" />
      </div>
    </ScrollArea>
  );
}
