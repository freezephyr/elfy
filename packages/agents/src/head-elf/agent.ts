// The head elf: the orchestrator for one customer.
//
// Its prompt lives here, as a string, next to the code that uses it.
// Stub only: the agent loop is hand-written later on top of @elfy/llm.
import type { ElfDefinition } from "../elf.ts";

/** The head elf's system prompt. A placeholder until the loop is built. */
export const headElfInstructions = `You are the head elf at Elfy.
(Placeholder prompt: to be written with the agent loop.)`;

export const headElf: ElfDefinition = {
  name: "head-elf",
  kind: "llm",
  role: "Takes the customer's order, fetches specialist elves, and stays the customer's single point of contact.",
};
