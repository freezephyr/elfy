// @elfy/llm
//
// The only package in Elfy that imports the Vercel AI SDK ("ai") or the
// OpenRouter provider. Everything else asks this package for a model, so
// guardrails, caching and logging can later be added in one place.
//
// Stub only: it creates a model handle but adds nothing on top yet.
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import type { LanguageModel } from "ai";

/**
 * The model the elves use when ELFY_MODEL is not set.
 * This is an OpenRouter model id: "<provider>/<model>".
 */
export const DEFAULT_MODEL_ID = "deepseek/deepseek-v4.1-flash-1214";

/**
 * Reads the model id from the ELFY_MODEL environment variable, falling back
 * to DEFAULT_MODEL_ID when it is missing or blank.
 *
 * The environment is a parameter (defaulting to the real one) so tests can
 * pass in their own values. Similar to reading System.getenv() in Java.
 */
export function modelIdFromEnv(env: NodeJS.ProcessEnv = process.env): string {
  const fromEnv = env.ELFY_MODEL?.trim();
  return fromEnv ? fromEnv : DEFAULT_MODEL_ID;
}

export interface CreateModelOptions {
  /** OpenRouter API key. Read it from the environment; never hard-code it. */
  readonly apiKey: string;
  /**
   * OpenRouter model id. Leave it out to use ELFY_MODEL (see modelIdFromEnv).
   * Passing one lets a single elf use a different model later.
   */
  readonly modelId?: string;
}

/**
 * Returns a model handle that the AI SDK can use.
 * Creating the handle makes no network call; only using it does.
 */
export function createModel(options: CreateModelOptions): LanguageModel {
  const openrouter = createOpenRouter({ apiKey: options.apiKey });
  return openrouter.chat(options.modelId ?? modelIdFromEnv());
}
