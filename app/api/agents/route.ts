import { NextRequest, NextResponse } from "next/server";
import { db, agents } from "@/lib/db";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";
import { z } from "zod";

const CreateAgentSchema = z.object({
  name: z.string().min(1).max(80),
  type: z.enum(["research", "coding", "vps"]),
  goal: z.string().min(10).max(2000),
  schedule: z.enum(["always", "hourly", "daily"]).default("always"),
});

// GET /api/agents — list agents for authenticated user
export async function GET(req: NextRequest) {
  // TODO: Get userId from session (better-auth)
  const userId = req.headers.get("x-user-id") ?? "demo";

  const userAgents = await db
    .select()
    .from(agents)
    .where(eq(agents.userId, userId));

  return NextResponse.json({ agents: userAgents });
}

// POST /api/agents — create and deploy a new agent
export async function POST(req: NextRequest) {
  const userId = req.headers.get("x-user-id") ?? "demo";

  const body = await req.json();
  const result = CreateAgentSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid input", details: result.error.flatten() },
      { status: 400 }
    );
  }

  const { name, type, goal, schedule } = result.data;

  const agentId = randomUUID();

  await db.insert(agents).values({
    id: agentId,
    userId,
    name,
    type,
    goal,
    schedule,
    status: schedule === "always" ? "running" : "idle",
  });

  const [agent] = await db.select().from(agents).where(eq(agents.id, agentId));

  return NextResponse.json({ agent }, { status: 201 });
}
