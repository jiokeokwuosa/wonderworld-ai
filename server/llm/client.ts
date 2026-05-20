import OpenAI, { APIError } from "openai";
import { InferenceClient } from "@huggingface/inference";
import { Ollama } from "ollama";
import { HttpError } from "@/lib/errors";
import {
  DEFAULT_LLM_MODEL,
  DEFAULT_LLM_TEMPERATURE,
} from "@/server/llm/config";
import { reviewSummaryInstructions } from "./prompts/generate-prompt";

const globalForOpenAI = globalThis as unknown as {
  openai: OpenAI | undefined;
};

const inferenceClient = new InferenceClient(process.env.HF_TOKEN);
const ollamaClient = new Ollama();

function createOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new HttpError(500, "OPENAI_API_KEY is not set");
  }
  return new OpenAI({ apiKey });
}

function getOpenAI(): OpenAI {
  if (!globalForOpenAI.openai) {
    globalForOpenAI.openai = createOpenAIClient();
  }
  return globalForOpenAI.openai;
}

function resolveOpenAIError(error: APIError): HttpError {
  const status = error.status ?? 502;

  switch (status) {
    case 400:
      return new HttpError(
        400,
        "The chat request was invalid. Check your prompt or start a new conversation.",
      );
    case 401:
      return new HttpError(
        500,
        "OpenAI authentication failed. Check your API key configuration.",
      );
    case 403:
      return new HttpError(403, "OpenAI access was denied for this request.");
    case 404:
      return new HttpError(
        400,
        "Conversation context was not found. Use a new conversationId.",
      );
    case 429:
      return new HttpError(
        429,
        "OpenAI rate limit reached. Please wait a moment and try again.",
      );
    case 500:
    case 502:
    case 503:
      return new HttpError(
        502,
        "OpenAI is temporarily unavailable. Please try again later.",
      );
    default:
      return new HttpError(
        status >= 400 && status < 600 ? status : 502,
        error.message || "Failed to get a response from OpenAI.",
      );
  }
}

export type CompleteTextParams = {
  instructions?: string;
  input: string;
  temperature?: number;
  maxOutputTokens?: number;
  model?: string;
  /** OpenAI Responses API: continue from a prior response */
  previousResponseId?: string | null;
  /** Message when the model returns no text (HTTP status for this case) */
  emptyOutputMessage?: string;
  emptyOutputStatus?: number;
};

export type CompleteTextResult = {
  text: string;
  /** Provider id for chaining (e.g. OpenAI response id) */
  responseId?: string;
};

/**
 * Single entry for text completion. Swap the implementation in this file
 * when changing LLM providers.
 */
export async function completeText(
  params: CompleteTextParams,
): Promise<CompleteTextResult> {
  const {
    instructions,
    input,
    temperature = DEFAULT_LLM_TEMPERATURE,
    maxOutputTokens,
    model = DEFAULT_LLM_MODEL,
    previousResponseId,
    emptyOutputMessage = "The language model returned an empty response.",
    emptyOutputStatus = 502,
  } = params;

  try {
    const openai = getOpenAI();

    const response = await openai.responses.create({
      model,
      ...(instructions != null && instructions !== "" ? { instructions } : {}),
      input,
      temperature,
      ...(maxOutputTokens != null && { max_output_tokens: maxOutputTokens }),
      ...(previousResponseId
        ? { previous_response_id: previousResponseId }
        : {}),
    });

    const raw = response.output_text;
    const text = typeof raw === "string" ? raw.trim() : "";
    if (!text) {
      throw new HttpError(emptyOutputStatus, emptyOutputMessage);
    }

    return { text, responseId: response.id };
  } catch (error) {
    if (error instanceof HttpError) {
      throw error;
    }
    if (error instanceof APIError) {
      throw resolveOpenAIError(error);
    }
    throw new HttpError(
      500,
      error instanceof Error ? error.message : "LLM request failed.",
    );
  }
}

export async function summarizeProductReviews(
  reviews: string,
): Promise<string> {
  const chatCompletion = await inferenceClient.chatCompletion({
    model: "meta-llama/Llama-3.1-8B-Instruct:novita",
    messages: [
      {
        role: "system",
        content: reviewSummaryInstructions,
      },
      {
        role: "user",
        content: reviews,
      },
    ],
  });
  return chatCompletion.choices[0].message.content as string;
}

export async function summarizeProductReviewsWithOllama(
  reviews: string,
): Promise<string> {
  const response = await ollamaClient.chat({
    model: "tinyllama",
    messages: [
      {
        role: "system",
        content: reviewSummaryInstructions,
      },
      {
        role: "user",
        content: reviews,
      },
    ],
  });
  return response.message.content as string;
}
