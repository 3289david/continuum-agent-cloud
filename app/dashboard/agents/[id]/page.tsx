export const metadata = { title: "Agent Detail — Continuum" };

// Mock agent detail
const AGENT = {
  id: "agent_001",
  name: "Research-Agent-Alpha",
  type: "research",
  status: "running",
  uptime: "18 days",
  tasksCompleted: 12487,
  memoryFacts: 2813,
  costMonth: 8.42,
  acuUsed: 847,
  goal: "Monitor AI industry news daily, analyze trends, and produce a briefing report every morning at 08:00.",
  schedule: "always",
  createdAt: "2026-06-04",
  lastActive: "2 minutes ago",
};

const MEMORY_FACTS = [
  { key: "Preferred sources", value: "TechCrunch, ArXiv, Hacker News" },
  { key: "Report format", value: "Markdown with executive summary" },
  { key: "Topics to avoid", value: "Cryptocurrency, NFTs" },
  { key: "Output destination", value: "Email + Slack #ai-briefing" },
  { key: "Known competitors", value: "OpenAI, Anthropic, Google DeepMind, Mistral" },
];

const RECENT_TASKS = [
  { id: 1, title: "Daily AI briefing — June 22, 2026", status: "done", acu: 34, time: "2 min ago" },
  { id: 2, title: "Analyzed 47 ArXiv papers on reasoning", status: "done", acu: 89, time: "8 hrs ago" },
  { id: 3, title: "Daily AI briefing — June 21, 2026", status: "done", acu: 31, time: "1 day ago" },
  { id: 4, title: "Compiled weekly trends report", status: "done", acu: 145, time: "2 days ago" },
  { id: 5, title: "Daily AI briefing — June 20, 2026", status: "done", acu: 29, time: "2 days ago" },
];

export default async function AgentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: _id } = await params;
  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-medium tracking-[-0.02em] text-[#141413]">
              {AGENT.name}
            </h1>
            <StatusPill status={AGENT.status} />
          </div>
          <p className="text-sm text-[#696969]">
            {AGENT.type} agent &middot; Running since {AGENT.createdAt} &middot; Last active {AGENT.lastActive}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="text-sm font-medium px-4 py-2 rounded-[20px] border border-[#D1CDC7] text-[#696969] hover:border-[#141413] hover:text-[#141413] transition-all">
            Pause
          </button>
          <button className="text-sm font-medium px-4 py-2 rounded-[20px] border border-[#CF4500] text-[#CF4500] hover:bg-[#CF4500] hover:text-white transition-all">
            Terminate
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Left: Main info */}
        <div className="md:col-span-2 space-y-5">
          {/* Goal */}
          <div
            className="bg-white rounded-[24px] p-6"
            style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}
          >
            <SectionLabel>Goal</SectionLabel>
            <p className="text-sm text-[#141413] leading-relaxed">{AGENT.goal}</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            <StatMini label="Uptime" value={AGENT.uptime} />
            <StatMini label="Tasks" value={AGENT.tasksCompleted.toLocaleString()} />
            <StatMini label="ACU used" value={AGENT.acuUsed.toLocaleString()} />
            <StatMini label="Cost" value={`$${AGENT.costMonth}`} />
          </div>

          {/* Recent tasks */}
          <div
            className="bg-white rounded-[24px]"
            style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}
          >
            <div className="px-6 py-4 border-b border-[#F3F0EE]">
              <SectionLabel>Recent tasks</SectionLabel>
            </div>
            <div className="divide-y divide-[#F3F0EE]">
              {RECENT_TASKS.map((task) => (
                <div key={task.id} className="flex items-center gap-4 px-6 py-3.5">
                  <div className="w-2 h-2 rounded-full bg-[#22c55e] flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-[#141413] truncate">{task.title}</div>
                  </div>
                  <div className="text-xs text-[#D1CDC7]">{task.acu} ACU</div>
                  <div className="text-xs text-[#D1CDC7] w-20 text-right">{task.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Memory */}
        <div className="space-y-5">
          {/* Memory store */}
          <div
            className="bg-white rounded-[24px] p-6"
            style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}
          >
            <SectionLabel>Memory store</SectionLabel>
            <div className="text-2xl font-medium tracking-[-0.02em] text-[#141413] mb-1">
              {AGENT.memoryFacts.toLocaleString()}
            </div>
            <div className="text-xs text-[#696969] mb-5">facts remembered</div>
            <div className="space-y-3">
              {MEMORY_FACTS.map((fact) => (
                <div key={fact.key}>
                  <div className="text-xs text-[#696969] mb-0.5">{fact.key}</div>
                  <div className="text-xs text-[#141413]">{fact.value}</div>
                </div>
              ))}
            </div>
            <button className="mt-5 text-xs text-[#3860BE] hover:underline">
              View all memory
            </button>
          </div>

          {/* ACU usage */}
          <div
            className="bg-white rounded-[24px] p-6"
            style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}
          >
            <SectionLabel>ACU usage this month</SectionLabel>
            <div className="text-2xl font-medium tracking-[-0.02em] text-[#141413] mb-1">
              {AGENT.acuUsed}
            </div>
            <div className="text-xs text-[#696969] mb-4">of 3,000 included</div>
            <div className="w-full h-1.5 bg-[#F3F0EE] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#F37338] rounded-full"
                style={{ width: `${Math.round((AGENT.acuUsed / 3000) * 100)}%` }}
              />
            </div>
            <div className="text-xs text-[#D1CDC7] mt-2">
              {Math.round((AGENT.acuUsed / 3000) * 100)}% used
            </div>
          </div>

          {/* Config */}
          <div
            className="bg-white rounded-[24px] p-6"
            style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}
          >
            <SectionLabel>Configuration</SectionLabel>
            <div className="space-y-3">
              <ConfigRow label="Type" value="Research Agent" />
              <ConfigRow label="Schedule" value="Always on" />
              <ConfigRow label="Model" value="Hermes-Agent" />
              <ConfigRow label="Created" value={AGENT.createdAt} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-xs font-bold uppercase tracking-[0.04em] text-[#696969] mb-4">
      {children}
    </div>
  );
}

function StatMini({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="bg-white rounded-[20px] p-4"
      style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}
    >
      <div className="text-xs text-[#696969] mb-1">{label}</div>
      <div className="text-lg font-medium tracking-[-0.02em] text-[#141413]">{value}</div>
    </div>
  );
}

function ConfigRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-[#696969]">{label}</span>
      <span className="text-xs font-medium text-[#141413]">{value}</span>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const isRunning = status === "running";
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-[999px]"
      style={{
        background: isRunning ? "#22c55e15" : "#69696915",
        color: isRunning ? "#16a34a" : "#696969",
      }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: isRunning ? "#22c55e" : "#696969" }} />
      {status}
    </span>
  );
}
