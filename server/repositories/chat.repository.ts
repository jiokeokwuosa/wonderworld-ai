import type { ChatConversation } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export class ChatRepository {
  async findByConversationId(
    conversationId: string,
  ): Promise<ChatConversation | null> {
    return await prisma.chatConversation.findUnique({
      where: { conversationId },
    });
  }

  async getLastResponseId(conversationId: string): Promise<string | null> {
    const row = await prisma.chatConversation.findUnique({
      where: { conversationId },
      select: { lastResponseId: true },
    });
    return row?.lastResponseId ?? null;
  }

  async upsertLastResponseId(
    conversationId: string,
    lastResponseId: string,
  ): Promise<ChatConversation> {
    return await prisma.chatConversation.upsert({
      where: { conversationId },
      create: { conversationId, lastResponseId },
      update: { lastResponseId },
    });
  }
}

export const chatRepository = new ChatRepository();
