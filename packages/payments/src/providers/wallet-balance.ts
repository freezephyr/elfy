// Pays from the customer's top-up wallet balance (one balance, one ledger, no refunds).
// Stub only.
import type { PaymentProvider } from "../provider.ts";

export const walletProvider: PaymentProvider = {
  method: "wallet",
};
