import { describe, expect, it } from "vitest";
import { createModel } from "./index.ts";

describe("@elfy/llm", () => {
  it("creates a model handle without calling the network", () => {
    const model = createModel({ apiKey: "test-key-not-real", modelId: "example/model" });
    // A LanguageModel can also be a plain string id; ours is always an object.
    expect(typeof model).toBe("object");
    expect(model).toMatchObject({ modelId: "example/model" });
  });
});
