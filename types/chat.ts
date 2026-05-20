export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
};

export type ChatApiSuccess = {
  conversationId: string;
  content: string;
};

export type ChatApiError = {
  error: string;
};
