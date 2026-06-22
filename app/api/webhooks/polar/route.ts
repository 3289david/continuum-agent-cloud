import { NextRequest, NextResponse } from "next/server";
import { db, users } from "@/lib/db";
import { eq } from "drizzle-orm";
import crypto from "crypto";

// Polar.sh webhook handler
// Handles subscription events to update user plan in DB

function verifyPolarSignature(body: string, signature: string, secret: string): boolean {
  const expected = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(`sha256=${expected}`));
}

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("webhook-signature") ?? "";
  const webhookSecret = process.env.POLAR_WEBHOOK_SECRET ?? "";

  if (!verifyPolarSignature(body, signature, webhookSecret)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const event = JSON.parse(body) as {
    type: string;
    data: {
      subscription?: {
        customer?: { email?: string; id?: string };
        productId?: string;
        status?: string;
      };
      customer?: { email?: string; id?: string };
    };
  };

  const planByProductId: Record<string, string> = {
    [process.env.POLAR_PRODUCT_NANO ?? ""]: "nano",
    [process.env.POLAR_PRODUCT_PRO ?? ""]: "pro",
    [process.env.POLAR_PRODUCT_TEAM ?? ""]: "team",
  };

  switch (event.type) {
    case "subscription.created":
    case "subscription.updated": {
      const sub = event.data.subscription;
      const email = sub?.customer?.email;
      const productId = sub?.productId ?? "";
      const plan = planByProductId[productId] ?? "free";

      if (email) {
        await db
          .update(users)
          .set({
            plan,
            polarCustomerId: sub?.customer?.id,
          })
          .where(eq(users.email, email));
      }
      break;
    }

    case "subscription.canceled":
    case "subscription.revoked": {
      const email = event.data.subscription?.customer?.email;
      if (email) {
        await db.update(users).set({ plan: "free" }).where(eq(users.email, email));
      }
      break;
    }

    default:
      break;
  }

  return NextResponse.json({ received: true });
}
