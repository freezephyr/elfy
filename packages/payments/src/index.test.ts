import { describe, expect, it } from "vitest";
import { cardProvider, stablecoinProvider, walletProvider } from "./index.ts";

describe("@elfy/payments", () => {
  it("has one provider for each payment method", () => {
    const methods = [cardProvider, stablecoinProvider, walletProvider].map((p) => p.method);
    expect(methods).toEqual(["card", "stablecoin", "wallet"]);
  });
});
