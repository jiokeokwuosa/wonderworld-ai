"use client";

import { Sparkles } from "lucide-react";

export function ChatEmptyState() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Sparkles className="size-6" />
      </div>
      <h2 className="text-lg font-medium text-foreground">
        Start a conversation
      </h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
        Ask a question below. Your messages stay linked in this tab so the
        assistant can follow the thread.
      </p>
    </div>
  );
}
