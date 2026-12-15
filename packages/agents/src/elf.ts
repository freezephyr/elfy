// What every elf looks like from the outside.
//
// Only the head elf is an LLM. The others are ordinary code, on purpose:
// money and recipes must behave the same way every time.

/** How an elf does its work. */
export type ElfKind =
  | "llm" // a language model decides what to do (head elf only)
  | "rules" // fixed, deterministic rules (cashier)
  | "code" // plain code (buyer)
  | "recipe"; // follows recipe steps as written (maker)

export interface ElfDefinition {
  /** Short id, matching the elf's folder name. */
  readonly name: string;
  readonly kind: ElfKind;
  /** One line on the elf's job. */
  readonly role: string;
}
