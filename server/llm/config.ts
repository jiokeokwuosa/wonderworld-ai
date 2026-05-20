/** Default model when env is unset; swap via `LLM_MODEL` without touching services. */
export const DEFAULT_LLM_MODEL = process.env.LLM_MODEL?.trim() || "gpt-4o-mini";

export const DEFAULT_LLM_TEMPERATURE = 0;
