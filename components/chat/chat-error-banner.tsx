"use client";

import { AlertCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

type ChatErrorBannerProps = {
  message: string;
  onDismiss: () => void;
};

export function ChatErrorBanner({ message, onDismiss }: ChatErrorBannerProps) {
  return (
    <div
      role="alert"
      className="mx-4 mb-2 flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
    >
      <AlertCircle className="mt-0.5 size-4 shrink-0" />
      <p className="flex-1 leading-snug">{message}</p>
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        onClick={onDismiss}
        aria-label="Dismiss error"
        className="shrink-0 text-destructive hover:bg-destructive/10 hover:text-destructive"
      >
        <X className="size-3.5" />
      </Button>
    </div>
  );
}
