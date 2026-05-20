import { z } from "zod";

export const chatPromptSchema = z
  .string()
  .trim()
  .min(1, "prompt is required")
  .max(1000, "prompt is too long (max 1000 characters)");

export const chatComposerSchema = z.object({
  prompt: chatPromptSchema,
});

export type ChatComposerValues = z.infer<typeof chatComposerSchema>;
