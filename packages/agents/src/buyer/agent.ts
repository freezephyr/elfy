// The buyer elf. Not an LLM: its behaviour is written as plain code.
// Stub only.
import type { ElfDefinition } from "../elf.ts";

export const buyer: ElfDefinition = {
  name: "buyer",
  kind: "code",
  role: "Orders the raw materials from the endless (wizard-supplied) marketplace.",
};
