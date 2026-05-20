"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUp } from "lucide-react";
import { type KeyboardEvent } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  chatComposerSchema,
  type ChatComposerValues,
} from "@/validation/chat-prompt.schema";
import { cn } from "@/utils";

const MAX_PROMPT_LENGTH = 1000;

type ChatComposerProps = {
  onSend: (prompt: string) => void;
  isLoading: boolean;
};

export function ChatComposer({ onSend, isLoading }: ChatComposerProps) {
  const {
    control,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors },
  } = useForm<ChatComposerValues>({
    resolver: zodResolver(chatComposerSchema),
    defaultValues: { prompt: "" },
    mode: "onSubmit",
  });

  const onSubmit = (data: ChatComposerValues) => {
    onSend(data.prompt);
    reset();
    setFocus("prompt");
  };

  const submitForm = () => {
    void handleSubmit(onSubmit)();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submitForm();
    }
  };

  return (
    <footer className="shrink-0 border-t border-border bg-background/80 p-4 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-2 shadow-sm focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/20"
        noValidate
      >
        <Controller
          name="prompt"
          control={control}
          render={({ field }) => {
            const canSend = field.value.trim().length > 0 && !isLoading;

            return (
              <>
                <Textarea
                  {...field}
                  onKeyDown={handleKeyDown}
                  placeholder="Message the assistant…"
                  disabled={isLoading}
                  maxLength={MAX_PROMPT_LENGTH}
                  rows={1}
                  aria-invalid={Boolean(errors.prompt)}
                  className={cn(
                    "min-h-[44px] max-h-40 resize-none border-0 bg-transparent px-3 py-2.5 shadow-none focus-visible:ring-0",
                    errors.prompt && "aria-invalid:border-destructive",
                  )}
                />
                {errors.prompt ? (
                  <p className="px-3 text-xs text-destructive" role="alert">
                    {errors.prompt.message}
                  </p>
                ) : null}
                <ComposerFooter
                  valueLength={field.value.length}
                  canSend={canSend}
                />
              </>
            );
          }}
        />
      </form>
    </footer>
  );
}

type ComposerFooterProps = {
  valueLength: number;
  canSend: boolean;
};

function ComposerFooter({ valueLength, canSend }: ComposerFooterProps) {
  return (
    <div className="flex items-center justify-between gap-2 px-2 pb-1">
      <p className="text-xs text-muted-foreground">
        {valueLength}/{MAX_PROMPT_LENGTH} · Enter to send
      </p>
      <Button
        type="submit"
        size="icon-sm"
        disabled={!canSend}
        aria-label="Send message"
      >
        <ArrowUp className="size-4" />
      </Button>
    </div>
  );
}
