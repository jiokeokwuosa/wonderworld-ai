import { z } from "zod";
import { chatPromptSchema } from "@/validation/chat-prompt.schema";
import { parseRequestBody } from "@/validation/parse-schema";

export const chatBodySchema = z.strictObject({
  conversationId: z.uuid({ message: "conversationId must be a valid UUID" }),
  prompt: chatPromptSchema,
});

export type ChatBody = z.infer<typeof chatBodySchema>;

export async function parseChatRequest(request: Request): Promise<ChatBody> {
  return parseRequestBody(chatBodySchema, request);
}
