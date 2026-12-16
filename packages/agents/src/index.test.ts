import { describe, expect, it } from "vitest";
import { buyer, cashier, headElf, maker } from "./index.ts";

describe("@elfy/agents", () => {
  it("only the head elf is an LLM", () => {
    const llmElves = [headElf, cashier, buyer, maker].filter((elf) => elf.kind === "llm");
    expect(llmElves.map((elf) => elf.name)).toEqual(["head-elf"]);
  });
});
