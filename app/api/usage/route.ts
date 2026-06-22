import { NextRequest, NextResponse } from "next/server";
import { db, usageEvents } from "@/lib/db";
import { eq, and, gte } from "drizzle-orm";

// GET /api/usage — get ACU usage for the current billing period
export async function GET(req: NextRequest) {
  const userId = req.headers.get("x-user-id") ?? "demo";

  // Current month start
  const now = new Date();
  const periodStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const events = await db
    .select()
    .from(usageEvents)
    .where(
      and(
        eq(usageEvents.userId, userId),
        gte(usageEvents.createdAt, periodStart)
      )
    );

  const totalACU = events.reduce((sum, e) => sum + e.acuAmount, 0);

  return NextResponse.json({
    periodStart: periodStart.toISOString(),
    totalACU: Math.round(totalACU * 100) / 100,
    eventCount: events.length,
    estimatedOverageCost: Math.max(0, totalACU - 3000) / 1000, // assumes Pro plan
  });
}
