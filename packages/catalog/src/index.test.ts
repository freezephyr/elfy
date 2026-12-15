import { describe, expect, it } from "vitest";
import { PACKAGE_NAME } from "./index.ts";

describe("@elfy/catalog", () => {
  it("exports its package name", () => {
    expect(PACKAGE_NAME).toBe("@elfy/catalog");
  });
});
