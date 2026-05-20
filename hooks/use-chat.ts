"use client";

import { useMutation } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";
import { sendChatMessage } from "@/lib/api/chat";
import { createMessage } from "@/lib/chat/create-message";
import {
  clearStoredConversationId,
  createConversationId,
  getOrCreateConversationId,
  storeConversationId,
} from "@/lib/chat/conversation-storage";
import { playChatSound } from "@/lib/chat/play-chat-sound";
import type { ChatMessage } from "@/types/chat";

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [conversationId, setConversationId] = useState<string>(
    getOrCreateConversationId,
  );
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const sendMessageMutation = useMutation({
    mutationFn: sendChatMessage,
    onSuccess: (result) => {
      setConversationId(result.conversationId);
      setMessages((prev) => [
        ...prev,
        createMessage("assistant", result.content),
      ]);
      playChatSound("receive");
    },
    onError: (err) => {
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }
      setError(
        err instanceof Error
          ? err.message
          : "Failed to send message. Please try again.",
      );
    },
  });

  useEffect(() => {
    storeConversationId(conversationId);
  }, [conversationId]);

  const dismissError = useCallback(() => {
    setError(null);
  }, []);

  const startNewConversation = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    sendMessageMutation.reset();
    const nextId = createConversationId();
    clearStoredConversationId();
    storeConversationId(nextId);
    setConversationId(nextId);
    setMessages([]);
    setError(null);
  }, [sendMessageMutation]);

  const sendMessage = useCallback(
    async (prompt: string) => {
      const trimmed = prompt.trim();
      if (!trimmed || sendMessageMutation.isPending) {
        return;
      }

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      const userMessage = createMessage("user", trimmed);
      setMessages((prev) => [...prev, userMessage]);
      playChatSound("send");
      setError(null);

      try {
        await sendMessageMutation.mutateAsync({
          conversationId,
          prompt: trimmed,
          signal: controller.signal,
        });
      } catch {
        // Errors handled in mutation onError; AbortError ignored there too.
      } finally {
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
      }
    },
    [conversationId, sendMessageMutation],
  );

  return {
    messages,
    conversationId,
    isLoading: sendMessageMutation.isPending,
    error,
    sendMessage,
    startNewConversation,
    dismissError,
  };
}
