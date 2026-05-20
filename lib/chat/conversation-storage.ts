import { CONVERSATION_ID_STORAGE_KEY } from "@/lib/chat/constants";

export function createConversationId(): string {
  return crypto.randomUUID();
}

export function getStoredConversationId(): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  return sessionStorage.getItem(CONVERSATION_ID_STORAGE_KEY);
}

export function storeConversationId(conversationId: string): void {
  sessionStorage.setItem(CONVERSATION_ID_STORAGE_KEY, conversationId);
}

export function clearStoredConversationId(): void {
  sessionStorage.removeItem(CONVERSATION_ID_STORAGE_KEY);
}

export function getOrCreateConversationId(): string {
  return getStoredConversationId() ?? createConversationId();
}
