import { describe, expect, it } from "vitest";
import { createModel, DEFAULT_MODEL_ID, modelIdFromEnv } from "./index.ts";

describe("@elfy/llm", () => {
  it("creates a model handle without calling the network", () => {
    const model = createModel({ apiKey: "test-key-not-real", modelId: "example/model" });
    // A LanguageModel can also be a plain string id; ours is always an object.
    expect(typeof model).toBe("object");
    expect(model).toMatchObject({ modelId: "example/model" });
  });

  it("reads the model id from ELFY_MODEL", () => {
    expect(modelIdFromEnv({ ELFY_MODEL: "example/other-model" })).toBe("example/other-model");
  });

  it("falls back to the default model when ELFY_MODEL is missing or blank", () => {
    expect(modelIdFromEnv({})).toBe(DEFAULT_MODEL_ID);
    expect(modelIdFromEnv({ ELFY_MODEL: "  " })).toBe(DEFAULT_MODEL_ID);
  });
});
