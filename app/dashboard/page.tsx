import Link from "next/link";

export const metadata = { title: "Dashboard — Continuum" };

// Simulated data for the dashboard overview
const MOCK_STATS = {
  activeAgents: 3,
  tasksCompleted: 12487,
  acuUsed: 847,
  acuLimit: 3000,
  costThisMonth: 8.42,
};

const MOCK_AGENTS = [
  {
    id: "agent_001",
    name: "Research-Agent-Alpha",
    type: "research",
    status: "running",
    uptime: "18 days",
    tasksCompleted: 4231,
    memoryFacts: 2813,
    costMonth: 3.12,
  },
  {
    id: "agent_002",
    name: "Code-Reviewer-Beta",
    type: "coding",
    status: "running",
    uptime: "7 days",
    tasksCompleted: 892,
    memoryFacts: 445,
    costMonth: 4.10,
  },
  {
    id: "agent_003",
    name: "VPS-Monitor-Gamma",
    type: "vps",
    status: "idle",
    uptime: "30 days",
    tasksCompleted: 7364,
    memoryFacts: 1204,
    costMonth: 1.20,
  },
];

export default function DashboardPage() {
  const acuPercent = Math.round((MOCK_STATS.acuUsed / MOCK_STATS.acuLimit) * 100);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-medium tracking-[-0.02em] text-[#141413] mb-1">
            Overview
          </h1>
          <p className="text-sm text-[#696969]">
            June 2026 &mdash; Pro plan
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

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Active agents" value={`${MOCK_STATS.activeAgents}`} sub="of 20 max" />
        <StatCard label="Tasks completed" value={MOCK_STATS.tasksCompleted.toLocaleString()} sub="all time" />
        <StatCard
          label="ACU usage"
          value={`${MOCK_STATS.acuUsed.toLocaleString()} / ${MOCK_STATS.acuLimit.toLocaleString()}`}
          sub={`${acuPercent}% used`}
          progress={acuPercent}
        />
        <StatCard
          label="Cost this month"
          value={`$${MOCK_STATS.costThisMonth.toFixed(2)}`}
          sub="plan + overages"
        />
      </div>

      {/* Agents section */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-medium tracking-[-0.01em] text-[#141413]">
          Your agents
        </h2>
        <Link
          href="/dashboard/agents"
          className="text-xs text-[#696969] hover:text-[#141413] transition-colors flex items-center gap-1"
        >
          View all
          <SmallArrow />
        </Link>
      </div>

      <div className="space-y-3">
        {MOCK_AGENTS.map((agent) => (
          <AgentRow key={agent.id} agent={agent} />
        ))}
      </div>

      {/* Recent activity */}
      <div className="mt-8">
        <h2 className="text-base font-medium tracking-[-0.01em] text-[#141413] mb-4">
          Recent activity
        </h2>
        <div className="bg-white rounded-[24px] divide-y divide-[#F3F0EE]"
          style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}>
          {MOCK_ACTIVITY.map((item, i) => (
            <ActivityRow key={i} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}

const MOCK_ACTIVITY: Array<{
  agent: string;
  action: string;
  time: string;
  type: "success" | "warning" | "info";
}> = [
  {
    agent: "Research-Agent-Alpha",
    action: "Completed research report: AI funding trends Q2 2026",
    time: "2 minutes ago",
    type: "success",
  },
  {
    agent: "Code-Reviewer-Beta",
    action: "Opened PR #142: Fix null pointer in auth middleware",
    time: "34 minutes ago",
    type: "success",
  },
  {
    agent: "VPS-Monitor-Gamma",
    action: "Detected high CPU on prod-01, restarted nginx",
    time: "1 hour ago",
    type: "warning",
  },
  {
    agent: "Research-Agent-Alpha",
    action: "Saved 47 new facts to memory store",
    time: "3 hours ago",
    type: "info",
  },
  {
    agent: "Code-Reviewer-Beta",
    action: "Triaged 12 new GitHub issues",
    time: "5 hours ago",
    type: "info",
  },
];

function StatCard({
  label,
  value,
  sub,
  progress,
}: {
  label: string;
  value: string;
  sub: string;
  progress?: number;
}) {
  return (
    <div
      className="bg-white rounded-[24px] p-5"
      style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}
    >
      <div className="text-xs text-[#696969] mb-2">{label}</div>
      <div className="text-xl font-medium tracking-[-0.02em] text-[#141413] mb-1">{value}</div>
      {progress !== undefined && (
        <div className="w-full h-1 bg-[#F3F0EE] rounded-full mb-1 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#F37338] transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
      <div className="text-xs text-[#D1CDC7]">{sub}</div>
    </div>
  );
}

function AgentRow({
  agent,
}: {
  agent: (typeof MOCK_AGENTS)[0];
}) {
  const typeColors: Record<string, string> = {
    research: "#3860BE",
    coding: "#CF4500",
    vps: "#141413",
  };

  return (
    <Link href={`/dashboard/agents/${agent.id}`}>
      <div
        className="bg-white rounded-[24px] px-6 py-4 flex items-center gap-6 hover:bg-[#FCFBFA] transition-colors cursor-pointer"
        style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}
      >
        {/* Type badge */}
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: typeColors[agent.type] + "15" }}
        >
          <AgentTypeIcon type={agent.type} color={typeColors[agent.type]} />
        </div>

        {/* Name + status */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-[#141413] truncate">{agent.name}</span>
            <StatusBadge status={agent.status} />
          </div>
          <div className="text-xs text-[#696969] mt-0.5">
            {agent.type} agent &middot; {agent.uptime} uptime
          </div>
        </div>

        {/* Metrics */}
        <div className="hidden md:flex items-center gap-8 flex-shrink-0">
          <Metric label="Tasks" value={agent.tasksCompleted.toLocaleString()} />
          <Metric label="Memory" value={`${agent.memoryFacts.toLocaleString()} facts`} />
          <Metric label="Cost" value={`$${agent.costMonth.toFixed(2)}`} />
        </div>

        <SmallArrow />
      </div>
    </Link>
  );
}

function ActivityRow({
  agent,
  action,
  time,
  type,
}: {
  agent: string;
  action: string;
  time: string;
  type: "success" | "warning" | "info";
}) {
  const dotColors = {
    success: "#22c55e",
    warning: "#F37338",
    info: "#D1CDC7",
  };

  return (
    <div className="flex items-start gap-4 px-6 py-4">
      <span
        className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
        style={{ background: dotColors[type] }}
        aria-hidden="true"
      />
      <div className="flex-1 min-w-0">
        <div className="text-xs text-[#696969] mb-0.5">{agent}</div>
        <div className="text-sm text-[#141413] leading-relaxed">{action}</div>
      </div>
      <div className="text-xs text-[#D1CDC7] flex-shrink-0 whitespace-nowrap">{time}</div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-right">
      <div className="text-xs text-[#696969]">{label}</div>
      <div className="text-sm font-medium text-[#141413]">{value}</div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const isRunning = status === "running";
  return (
    <span
      className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-[999px]"
      style={{
        background: isRunning ? "#22c55e15" : "#69696915",
        color: isRunning ? "#16a34a" : "#696969",
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: isRunning ? "#22c55e" : "#696969" }}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}

function AgentTypeIcon({ type, color }: { type: string; color: string }) {
  if (type === "research") {
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="5" stroke={color} strokeWidth="1.5" />
        <path d="M12 12l3 3" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "coding") {
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M6 6l-4 3 4 3M12 6l4 3-4 3" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 4l-2 10" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="2" y="4" width="14" height="5" rx="1.5" stroke={color} strokeWidth="1.5" />
      <rect x="2" y="10" width="14" height="5" rx="1.5" stroke={color} strokeWidth="1.5" />
      <circle cx="14" cy="6.5" r="1" fill={color} />
      <circle cx="14" cy="12.5" r="1" fill={color} />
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

function SmallArrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 6h8M7 3l3 3-3 3" stroke="#D1CDC7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
