// The one interface every payment method follows.
//
// Card (Stripe test mode), stablecoin (testnet) and the wallet balance each
// get a provider object that implements this. The rest of Elfy talks to the
// interface, never to a specific provider, so a new method plugs in without
// changes elsewhere.
//
// Stub only: the methods for charging and checking a payment come later.

/** The three ways a customer can pay. */
export type PaymentMethod = "card" | "stablecoin" | "wallet";

export interface PaymentProvider {
  /** Which payment method this provider handles. */
  readonly method: PaymentMethod;
}
