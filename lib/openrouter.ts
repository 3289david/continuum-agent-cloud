// OpenRouter client for Hermes-Agent (NousResearch)
// Users never interact with this directly — it's our infrastructure layer.

const OPENROUTER_BASE = "https://openrouter.ai/api/v1";

// Hermes-3 model ID on OpenRouter (NousResearch)
export const HERMES_MODEL = "nousresearch/hermes-3-llama-3.1-405b";

export interface HermesMessage {
  role: "system" | "user" | "assistant" | "tool";
  content: string;
  tool_call_id?: string;
}

export interface HermesTool {
  type: "function";
  function: {
    name: string;
    description: string;
    parameters: Record<string, unknown>;
  };
}

export interface HermesResponse {
  id: string;
  choices: Array<{
    message: {
      role: string;
      content: string | null;
      tool_calls?: Array<{
        id: string;
        type: "function";
        function: { name: string; arguments: string };
      }>;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export async function callHermes({
  messages,
  tools,
  maxTokens = 4096,
}: {
  messages: HermesMessage[];
  tools?: HermesTool[];
  maxTokens?: number;
}): Promise<HermesResponse> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) throw new Error("OPENROUTER_API_KEY not set");

  const body: Record<string, unknown> = {
    model: HERMES_MODEL,
    messages,
    max_tokens: maxTokens,
    temperature: 0.7,
  };

  if (tools && tools.length > 0) {
    body.tools = tools;
    body.tool_choice = "auto";
  }

  const res = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
      "X-Title": "Continuum Agent Cloud",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`OpenRouter error: ${res.status} ${err}`);
  }

  return res.json() as Promise<HermesResponse>;
}

// Calculate ACUs from a response
// 1 ACU = 1000 tokens (prompt + completion)
export function tokensToACU(totalTokens: number): number {
  return totalTokens / 1000;
}
