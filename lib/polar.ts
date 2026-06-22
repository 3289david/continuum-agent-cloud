import { Polar } from "@polar-sh/sdk";

export const polar = new Polar({
  accessToken: process.env.POLAR_ACCESS_TOKEN,
});

// Plan configurations matching our pricing page
export const PLANS = {
  nano: {
    productId: process.env.POLAR_PRODUCT_NANO ?? "",
    name: "Nano",
    price: 5,
    bundledACU: 500,
    maxAgents: 3,
  },
  pro: {
    productId: process.env.POLAR_PRODUCT_PRO ?? "",
    name: "Pro",
    price: 15,
    bundledACU: 3000,
    maxAgents: 20,
  },
  team: {
    productId: process.env.POLAR_PRODUCT_TEAM ?? "",
    name: "Team",
    price: 49,
    bundledACU: 15000,
    maxAgents: 100,
  },
} as const;

export type PlanKey = keyof typeof PLANS;

// ACU overage pricing: $1 per 1,000 ACUs
export const ACU_OVERAGE_PRICE_PER_1000 = 1.0;

// Report ACU usage to Polar meter
export async function reportACUUsage({
  customerId,
  acuAmount,
}: {
  customerId: string;
  acuAmount: number;
}) {
  const meterId = process.env.POLAR_METER_ID;
  if (!meterId) throw new Error("POLAR_METER_ID not set");

  await polar.events.ingest({
    events: [
      {
        name: "acu_usage",
        customerId,
        metadata: {
          meter_id: meterId,
          value: acuAmount,
        },
      },
    ],
  });
}

// Create a Polar checkout session for a plan
export async function createCheckoutSession({
  planKey,
  successUrl,
  customerEmail,
}: {
  planKey: PlanKey;
  successUrl: string;
  customerEmail?: string;
}) {
  const plan = PLANS[planKey];

  const checkout = await polar.checkouts.create({
    products: [plan.productId],
    successUrl,
    customerEmail,
  });

  return checkout;
}

// Get customer subscription status
export async function getCustomerSubscription(customerId: string) {
  const result = await polar.subscriptions.list({
    customerId,
    active: true,
  });

  // PageIterator extends the response object directly
  const response = result as unknown as { result?: { items?: unknown[] } };
  const items = response.result?.items ?? [];
  return (items as unknown[])[0] ?? null;
}
