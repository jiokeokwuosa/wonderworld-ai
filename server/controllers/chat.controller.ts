import { NextResponse } from "next/server";
import { handleControllerError } from "@/lib/http";
import { chatService } from "@/server/services/chat.service";
import { parseChatRequest } from "@/server/validation/chat.validation";

export async function POST(request: Request) {
  try {
    const { conversationId, prompt } = await parseChatRequest(request);
    const result = await chatService.generateResponse(conversationId, prompt);
    return NextResponse.json(result);
  } catch (error) {
    return handleControllerError(error);
  }
}
