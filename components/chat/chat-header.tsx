"use client";

import { MessageSquarePlus } from "lucide-react";
import { Button } from "@/components/ui/button";

type ChatHeaderProps = {
  onNewChat: () => void;
  isLoading: boolean;
};

export function ChatHeader({ onNewChat, isLoading }: ChatHeaderProps) {
  return (
    <header className="flex shrink-0 items-center justify-between gap-4 border-b border-border px-5 py-4">
      <div className="min-w-0">
        <h1 className="text-base font-semibold tracking-tight text-foreground">
          WonderWorld Assistant
        </h1>
        <p className="text-xs text-muted-foreground">
          Ask about tickets, rides, and park info · chat persists in this tab
        </p>
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={onNewChat}
        disabled={isLoading}
        className="shrink-0"
      >
        <MessageSquarePlus className="size-4" />
        New chat
      </Button>
    </header>
  );
}
