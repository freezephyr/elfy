import { describe, expect, it } from "vitest";
import { describeApp } from "./index.ts";

describe("@elfy/web", () => {
  it("describes itself", () => {
    expect(describeApp()).toBe("@elfy/web (stub)");
  });
});
