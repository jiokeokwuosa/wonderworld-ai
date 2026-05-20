-- CreateTable
CREATE TABLE "ChatConversation" (
    "conversationId" TEXT NOT NULL,
    "lastResponseId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ChatConversation_pkey" PRIMARY KEY ("conversationId")
);
