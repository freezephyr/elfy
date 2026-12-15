import { describe, expect, it } from "vitest";
import { describeApp } from "./index.ts";

describe("@elfy/server", () => {
  it("describes itself", () => {
    expect(describeApp()).toBe("@elfy/server (stub)");
  });
});
