import Link from "next/link";

export const metadata = { title: "Agents — Continuum" };

const AGENTS = [
  {
    id: "agent_001",
    name: "Research-Agent-Alpha",
    type: "research" as const,
    status: "running" as const,
    uptime: "18 days",
    tasksCompleted: 4231,
    memoryFacts: 2813,
    costMonth: 3.12,
    goal: "Monitor AI industry news and produce daily briefings",
    createdAt: "2026-06-04",
  },
  {
    id: "agent_002",
    name: "Code-Reviewer-Beta",
    type: "coding" as const,
    status: "running" as const,
    uptime: "7 days",
    tasksCompleted: 892,
    memoryFacts: 445,
    costMonth: 4.10,
    goal: "Triage GitHub issues and create PRs for bug fixes",
    createdAt: "2026-06-15",
  },
  {
    id: "agent_003",
    name: "VPS-Monitor-Gamma",
    type: "vps" as const,
    status: "idle" as const,
    uptime: "30 days",
    tasksCompleted: 7364,
    memoryFacts: 1204,
    costMonth: 1.20,
    goal: "Monitor production servers and restart failed services",
    createdAt: "2026-05-23",
  },
];

export default function AgentsPage() {
  return (
    <div className="p-8">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-medium tracking-[-0.02em] text-[#141413] mb-1">
            Agents
          </h1>
          <p className="text-sm text-[#696969]">
            {AGENTS.length} active &middot; 20 max on Pro plan
          </p>
        </div>
        <Link
          href="/dashboard/agents/new"
          className="inline-flex items-center gap-2 text-sm font-medium tracking-[-0.02em] rounded-[20px] px-5 py-2 bg-[#141413] text-[#F3F0EE] hover:bg-[#262627] transition-all"
        >
          <PlusIcon />
          New agent
        </Link>
      </div>

      <div className="space-y-4">
        {AGENTS.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </div>
  );
}

function AgentCard({ agent }: { agent: (typeof AGENTS)[0] }) {
  const typeColor: Record<string, string> = {
    research: "#3860BE",
    coding: "#CF4500",
    vps: "#141413",
  };

  const color = typeColor[agent.type];

  return (
    <div
      className="bg-white rounded-[24px] p-6"
      style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}
    >
      <div className="flex items-start gap-5">
        {/* Icon */}
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: color + "15" }}
        >
          <AgentIcon type={agent.type} color={color} />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            <span className="text-base font-medium text-[#141413]">{agent.name}</span>
            <StatusPill status={agent.status} />
          </div>
          <p className="text-sm text-[#696969] mb-4">{agent.goal}</p>

          {/* Metrics row */}
          <div className="flex flex-wrap gap-6">
            <AgentMetric label="Uptime" value={agent.uptime} />
            <AgentMetric label="Tasks" value={agent.tasksCompleted.toLocaleString()} />
            <AgentMetric label="Memory" value={`${agent.memoryFacts.toLocaleString()} facts`} />
            <AgentMetric label="This month" value={`$${agent.costMonth.toFixed(2)}`} />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {agent.status === "running" ? (
            <button className="text-xs font-medium px-3 py-1.5 rounded-[12px] border border-[#D1CDC7] text-[#696969] hover:border-[#141413] hover:text-[#141413] transition-all">
              Pause
            </button>
          ) : (
            <button className="text-xs font-medium px-3 py-1.5 rounded-[12px] border border-[#D1CDC7] text-[#696969] hover:border-[#141413] hover:text-[#141413] transition-all">
              Resume
            </button>
          )}
          <Link
            href={`/dashboard/agents/${agent.id}`}
            className="text-xs font-medium px-3 py-1.5 rounded-[12px] bg-[#141413] text-[#F3F0EE] hover:bg-[#262627] transition-all"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}

function AgentMetric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs text-[#696969]">{label}</div>
      <div className="text-sm font-medium text-[#141413]">{value}</div>
    </div>
  );
}

function StatusPill({ status }: { status: "running" | "idle" }) {
  const isRunning = status === "running";
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-[999px]"
      style={{
        background: isRunning ? "#22c55e15" : "#69696915",
        color: isRunning ? "#16a34a" : "#696969",
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: isRunning ? "#22c55e" : "#696969" }}
      />
      {status}
    </span>
  );
}

function AgentIcon({ type, color }: { type: string; color: string }) {
  if (type === "research") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="6" stroke={color} strokeWidth="1.5" />
        <path d="M14.5 14.5L18 18" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 10h4M10 8v4" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "coding") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M7 7l-5 4 5 4M15 7l5 4-5 4" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 4l-3 14" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="16" height="5.5" rx="2" stroke={color} strokeWidth="1.5" />
      <rect x="3" y="12" width="16" height="5.5" rx="2" stroke={color} strokeWidth="1.5" />
      <circle cx="17" cy="7.75" r="1.25" fill={color} />
      <circle cx="17" cy="14.75" r="1.25" fill={color} />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
