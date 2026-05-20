import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PROMPTS_DIR = dirname(fileURLToPath(import.meta.url));

function readPromptFile(filename: string): string {
  return readFileSync(join(PROMPTS_DIR, filename), "utf-8");
}

const chatbotTemplate = readPromptFile("chatbot.txt");
const parkInfo = readPromptFile("WonderWorld.md");

export const chatbotInstructions = chatbotTemplate.replace(
  "{{parkInfo}}",
  parkInfo,
);

export const reviewSummaryInstructions =
  readPromptFile("review-summary.txt").trim();
