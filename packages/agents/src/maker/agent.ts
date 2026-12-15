// The maker elf. Not an LLM: its behaviour is written as plain code.
// Stub only.
import type { ElfDefinition } from "../elf.ts";

export const maker: ElfDefinition = {
  name: "maker",
  kind: "recipe",
  role: "Makes the item by running the recipe steps as written, with a little narration.",
};
