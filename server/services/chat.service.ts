import { HttpError } from "@/lib/errors";
import { completeText } from "@/server/llm/client";
import { chatbotInstructions } from "@/server/llm/prompts/generate-prompt";
import { chatRepository } from "@/server/repositories/chat.repository";

const MAX_OUTPUT_TOKENS = 100;

export type ChatResult = {
  conversationId: string;
  content: string;
};

export class ChatService {
  async generateResponse(
    conversationId: string,
    prompt: string,
  ): Promise<ChatResult> {
    try {
      const previousResponseId =
        await chatRepository.getLastResponseId(conversationId);

      const { text, responseId } = await completeText({
        instructions: chatbotInstructions,
        input: prompt,
        maxOutputTokens: MAX_OUTPUT_TOKENS,
        previousResponseId,
        emptyOutputMessage: "OpenAI returned an empty response.",
      });

      if (!responseId) {
        throw new HttpError(
          502,
          "The language model did not return a response id for this conversation.",
        );
      }

      await chatRepository.upsertLastResponseId(conversationId, responseId);

      return { conversationId, content: text };
    } catch (error) {
      if (error instanceof HttpError) {
        throw error;
      }
      throw new HttpError(
        500,
        error instanceof Error
          ? error.message
          : "Failed to generate a chat response.",
      );
    }
  }
}

export const chatService = new ChatService();
