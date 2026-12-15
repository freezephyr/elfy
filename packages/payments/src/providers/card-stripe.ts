// Card payments through Stripe, in test mode only.
// Stub only.
import type { PaymentProvider } from "../provider.ts";

export const cardProvider: PaymentProvider = {
  method: "card",
};
