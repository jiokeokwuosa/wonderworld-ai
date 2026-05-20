"use client";

import { useChat } from "@/hooks/use-chat";
import { ChatComposer } from "@/components/chat/chat-composer";
import { ChatErrorBanner } from "@/components/chat/chat-error-banner";
import { ChatHeader } from "@/components/chat/chat-header";
import { ChatMessageList } from "@/components/chat/chat-message-list";

export function ChatBox() {
  const {
    messages,
    isLoading,
    error,
    sendMessage,
    startNewConversation,
    dismissError,
  } = useChat();

  return (
    <section className="flex h-[min(720px,calc(100dvh-3rem))] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
      <ChatHeader onNewChat={startNewConversation} isLoading={isLoading} />
      {error ? (
        <ChatErrorBanner message={error} onDismiss={dismissError} />
      ) : null}
      <ChatMessageList messages={messages} isLoading={isLoading} />
      <ChatComposer onSend={sendMessage} isLoading={isLoading} />
    </section>
  );
}
