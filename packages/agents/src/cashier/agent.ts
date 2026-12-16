// The cashier elf. Not an LLM: its behaviour is written as plain code.
// Stub only.
import type { ElfDefinition } from "../elf.ts";

export const cashier: ElfDefinition = {
  name: "cashier",
  kind: "rules",
  role: "Takes payment by card, stablecoin or wallet balance, using fixed rules.",
};
