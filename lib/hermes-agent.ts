// Hermes-Agent runtime
// Orchestrates persistent agent execution using Hermes-3 via OpenRouter

import { callHermes, tokensToACU, type HermesMessage, type HermesTool } from "./openrouter";
import { db, agents, agentTasks, usageEvents } from "./db";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";

// Tool definitions available to each agent type
const RESEARCH_TOOLS: HermesTool[] = [
  {
    type: "function",
    function: {
      name: "web_search",
      description: "Search the web for current information",
      parameters: {
        type: "object",
        properties: {
          query: { type: "string", description: "Search query" },
        },
        required: ["query"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "fetch_url",
      description: "Fetch and extract text content from a URL",
      parameters: {
        type: "object",
        properties: {
          url: { type: "string", description: "URL to fetch" },
        },
        required: ["url"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "store_memory",
      description: "Store a fact or insight in the agent's persistent memory",
      parameters: {
        type: "object",
        properties: {
          key: { type: "string" },
          value: { type: "string" },
        },
        required: ["key", "value"],
      },
    },
  },
];

const CODING_TOOLS: HermesTool[] = [
  {
    type: "function",
    function: {
      name: "github_list_issues",
      description: "List open GitHub issues for a repository",
      parameters: {
        type: "object",
        properties: {
          repo: { type: "string", description: "owner/repo format" },
        },
        required: ["repo"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "github_create_pr",
      description: "Create a pull request on GitHub",
      parameters: {
        type: "object",
        properties: {
          repo: { type: "string" },
          title: { type: "string" },
          body: { type: "string" },
          branch: { type: "string" },
        },
        required: ["repo", "title", "body", "branch"],
      },
    },
  },
];

const VPS_TOOLS: HermesTool[] = [
  {
    type: "function",
    function: {
      name: "ssh_exec",
      description: "Execute a command on a remote server via SSH",
      parameters: {
        type: "object",
        properties: {
          host: { type: "string" },
          command: { type: "string" },
        },
        required: ["host", "command"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "read_logs",
      description: "Read recent log entries from a server",
      parameters: {
        type: "object",
        properties: {
          host: { type: "string" },
          service: { type: "string" },
          lines: { type: "number" },
        },
        required: ["host", "service"],
      },
    },
  },
];

const TOOLS_BY_TYPE: Record<string, HermesTool[]> = {
  research: RESEARCH_TOOLS,
  coding: CODING_TOOLS,
  vps: VPS_TOOLS,
};

const SYSTEM_PROMPTS: Record<string, string> = {
  research: `You are a Research Agent powered by Hermes. Your goal is to autonomously research topics, gather information from the web, synthesize findings, and store important facts in your memory. You run continuously and produce reports on a schedule. Always store key findings using store_memory so you can build knowledge over time.`,
  coding: `You are a Coding Agent powered by Hermes. Your goal is to autonomously monitor GitHub repositories, triage issues, write code fixes, and create pull requests. You have access to GitHub APIs and a code execution environment. Prioritize correctness and include tests in your PRs.`,
  vps: `You are a VPS Agent powered by Hermes. Your goal is to monitor server infrastructure, detect anomalies in logs, restart failed services, and alert on security threats. You have SSH access to configured servers. Always verify before making changes to production systems.`,
};

export interface AgentRunResult {
  taskId: string;
  acuUsed: number;
  output: string;
  status: "done" | "failed";
}

export async function runAgentTask({
  agentId,
  userId,
  taskDescription,
}: {
  agentId: string;
  userId: string;
  taskDescription: string;
}): Promise<AgentRunResult> {
  // Get agent record
  const [agent] = await db.select().from(agents).where(eq(agents.id, agentId));
  if (!agent) throw new Error("Agent not found");

  const taskId = randomUUID();
  const startTime = Date.now();

  // Create task record
  await db.insert(agentTasks).values({
    id: taskId,
    agentId,
    title: taskDescription,
    status: "running",
    acuCost: 0,
  });

  const messages: HermesMessage[] = [
    {
      role: "system",
      content: SYSTEM_PROMPTS[agent.type] ?? SYSTEM_PROMPTS.research,
    },
    {
      role: "user",
      content: `Agent goal: ${agent.goal}\n\nCurrent task: ${taskDescription}`,
    },
  ];

  const tools = TOOLS_BY_TYPE[agent.type] ?? [];
  let totalTokens = 0;
  let output = "";

  try {
    // Agentic loop — max 10 iterations to prevent runaway
    for (let i = 0; i < 10; i++) {
      const response = await callHermes({ messages, tools });
      totalTokens += response.usage.total_tokens;

      const choice = response.choices[0];
      if (!choice) break;

      const msg = choice.message;
      messages.push({ role: "assistant", content: msg.content ?? "" });

      if (choice.finish_reason === "stop" || !msg.tool_calls?.length) {
        output = msg.content ?? "Task complete.";
        break;
      }

      // Process tool calls (stub implementations)
      for (const tc of msg.tool_calls ?? []) {
        const toolResult = await executeToolCall(tc.function.name, tc.function.arguments);
        // Count each tool call as 1 ACU event
        totalTokens += 1000; // 1 ACU equivalent for tool execution
        messages.push({
          role: "tool",
          content: toolResult,
          tool_call_id: tc.id,
        });
      }
    }

    const runtimeSeconds = (Date.now() - startTime) / 1000;
    // Add runtime ACUs: 1 ACU per 30s
    const runtimeACU = runtimeSeconds / 30;
    const totalACU = tokensToACU(totalTokens) + runtimeACU;

    // Record usage
    await db.insert(usageEvents).values({
      id: randomUUID(),
      userId,
      agentId,
      acuAmount: totalACU,
      eventType: "task",
    });

    // Update task and agent records
    await db
      .update(agentTasks)
      .set({ status: "done", acuCost: totalACU, result: output, completedAt: new Date() })
      .where(eq(agentTasks.id, taskId));

    return { taskId, acuUsed: totalACU, output, status: "done" };
  } catch (err) {
    await db
      .update(agentTasks)
      .set({ status: "failed" })
      .where(eq(agentTasks.id, taskId));
    throw err;
  }
}

// Stub tool execution — replace with real implementations
async function executeToolCall(name: string, argsJson: string): Promise<string> {
  const args = JSON.parse(argsJson) as Record<string, unknown>;

  switch (name) {
    case "web_search":
      return `[Search results for "${args.query}"]: Stub results. Integrate SerpAPI or Brave Search for production.`;
    case "fetch_url":
      return `[Content from ${args.url}]: Stub content. Use a headless browser or fetch + cheerio in production.`;
    case "store_memory":
      return `Memory stored: ${args.key} = ${args.value}`;
    case "github_list_issues":
      return `[GitHub issues for ${args.repo}]: Stub. Connect GitHub OAuth token for production.`;
    case "github_create_pr":
      return `[PR created]: Stub. Connect GitHub OAuth token for production.`;
    case "ssh_exec":
      return `[SSH result from ${args.host}]: Stub. Implement SSH2 client for production.`;
    case "read_logs":
      return `[Logs from ${args.host}/${args.service}]: Stub. Implement log tail for production.`;
    default:
      return `Tool "${name}" not implemented.`;
  }
}
