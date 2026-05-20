import { CHAT_API_PATH } from "@/lib/chat/constants";
import { parseApiResponse } from "@/lib/api/parse-response";
import type { ChatApiSuccess } from "@/types/chat";

export type SendChatMessageInput = {
  conversationId: string;
  prompt: string;
  signal?: AbortSignal;
};

export async function sendChatMessage({
  conversationId,
  prompt,
  signal,
}: SendChatMessageInput): Promise<ChatApiSuccess> {
  const response = await fetch(CHAT_API_PATH, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ conversationId, prompt }),
    signal,
  });

  return parseApiResponse<ChatApiSuccess>(response);
}
