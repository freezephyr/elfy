// @elfy/llm
//
// The only package in Elfy that imports the Vercel AI SDK ("ai") or the
// OpenRouter provider. Everything else asks this package for a model, so
// guardrails, caching and logging can later be added in one place.
//
// Stub only: it creates a model handle but adds nothing on top yet.
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import type { LanguageModel } from "ai";

export interface CreateModelOptions {
  /** OpenRouter API key. Read it from the environment; never hard-code it. */
  readonly apiKey: string;
  /** OpenRouter model id, for example "provider/model-name". */
  readonly modelId: string;
}

/**
 * Returns a model handle that the AI SDK can use.
 * Creating the handle makes no network call; only using it does.
 */
export function createModel(options: CreateModelOptions): LanguageModel {
  const openrouter = createOpenRouter({ apiKey: options.apiKey });
  return openrouter.chat(options.modelId);
}
