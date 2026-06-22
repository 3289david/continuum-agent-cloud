"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const AGENT_TYPES = [
  {
    id: "research",
    label: "Research Agent",
    description: "Search the web, aggregate news, analyze content, and write reports.",
    tools: ["Google Search", "News API", "Reddit", "Web scraper", "Report writer"],
    icon: ResearchIcon,
  },
  {
    id: "coding",
    label: "Coding Agent",
    description: "Connect to GitHub, triage issues, write code, and open pull requests.",
    tools: ["GitHub API", "Code execution", "PR creation", "Test runner", "Static analysis"],
    icon: CodeIcon,
  },
  {
    id: "vps",
    label: "VPS Agent",
    description: "SSH into servers, monitor logs, manage services, and detect intrusions.",
    tools: ["SSH access", "Log parser", "Service manager", "Alerting", "Network scanner"],
    icon: ServerIcon,
  },
];

export default function NewAgentPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedType, setSelectedType] = useState<string>("");
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [schedule, setSchedule] = useState("always");
  const [loading, setLoading] = useState(false);

  async function handleDeploy() {
    setLoading(true);
    try {
      const res = await fetch("/api/agents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: selectedType, name, goal, schedule }),
      });
      if (res.ok) {
        router.push("/dashboard/agents");
      }
    } catch {
      setLoading(false);
    }
  }

  return (
    <div className="p-8 max-w-2xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-medium tracking-[-0.02em] text-[#141413] mb-1">
          Deploy new agent
        </h1>
        <p className="text-sm text-[#696969]">Configure your agent in three steps</p>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-4 mb-10">
        {([1, 2, 3] as const).map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-all"
              style={{
                background: step >= s ? "#141413" : "#F3F0EE",
                color: step >= s ? "#F3F0EE" : "#D1CDC7",
              }}
            >
              {s}
            </div>
            <span className={`text-sm ${step === s ? "text-[#141413] font-medium" : "text-[#D1CDC7]"}`}>
              {s === 1 ? "Type" : s === 2 ? "Configure" : "Deploy"}
            </span>
            {s < 3 && <div className="w-8 h-px bg-[#D1CDC7]" />}
          </div>
        ))}
      </div>

      {/* Step 1: Type selection */}
      {step === 1 && (
        <div>
          <h2 className="text-base font-medium text-[#141413] mb-4">
            What should your agent do?
          </h2>
          <div className="space-y-3">
            {AGENT_TYPES.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedType(t.id)}
                className={`w-full text-left rounded-[24px] p-5 border transition-all ${
                  selectedType === t.id
                    ? "border-[#141413] bg-[#141413]"
                    : "border-[#D1CDC7] bg-white hover:border-[#141413]"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      background: selectedType === t.id ? "rgba(255,255,255,0.15)" : "#F3F0EE",
                    }}
                  >
                    <t.icon color={selectedType === t.id ? "white" : "#141413"} />
                  </div>
                  <div>
                    <div className={`text-sm font-medium mb-1 ${selectedType === t.id ? "text-white" : "text-[#141413]"}`}>
                      {t.label}
                    </div>
                    <div className={`text-xs leading-relaxed mb-3 ${selectedType === t.id ? "text-white/70" : "text-[#696969]"}`}>
                      {t.description}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {t.tools.map((tool) => (
                        <span
                          key={tool}
                          className={`text-xs px-2 py-0.5 rounded-[999px] ${
                            selectedType === t.id
                              ? "bg-white/10 text-white/80"
                              : "bg-[#F3F0EE] text-[#696969]"
                          }`}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-6">
            <button
              onClick={() => selectedType && setStep(2)}
              disabled={!selectedType}
              className="rounded-[20px] px-6 py-2.5 bg-[#141413] text-[#F3F0EE] text-sm font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#262627] transition-all tracking-[-0.02em]"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Configure */}
      {step === 2 && (
        <div className="space-y-6">
          <h2 className="text-base font-medium text-[#141413]">Configure your agent</h2>

          <div>
            <label htmlFor="agentName" className="block text-xs font-medium text-[#141413] mb-1.5">
              Agent name
            </label>
            <input
              id="agentName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Research-Alpha"
              className="w-full rounded-[12px] border border-[#D1CDC7] bg-[#FCFBFA] px-4 py-2.5 text-sm text-[#141413] placeholder:text-[#D1CDC7] focus:outline-none focus:border-[#141413] transition-colors"
            />
          </div>

          <div>
            <label htmlFor="agentGoal" className="block text-xs font-medium text-[#141413] mb-1.5">
              Goal
            </label>
            <textarea
              id="agentGoal"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Describe what your agent should accomplish. Be specific about what it monitors, analyzes, or manages."
              rows={4}
              className="w-full rounded-[12px] border border-[#D1CDC7] bg-[#FCFBFA] px-4 py-3 text-sm text-[#141413] placeholder:text-[#D1CDC7] focus:outline-none focus:border-[#141413] transition-colors resize-none leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#141413] mb-2">
              Run schedule
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "always", label: "Always on", desc: "24/7 continuous" },
                { id: "hourly", label: "Hourly", desc: "Every 60 minutes" },
                { id: "daily", label: "Daily", desc: "Once per day" },
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSchedule(s.id)}
                  className={`rounded-[16px] p-3 border text-left transition-all ${
                    schedule === s.id
                      ? "border-[#141413] bg-[#141413] text-white"
                      : "border-[#D1CDC7] bg-white text-[#141413] hover:border-[#141413]"
                  }`}
                >
                  <div className={`text-xs font-medium mb-0.5 ${schedule === s.id ? "text-white" : "text-[#141413]"}`}>
                    {s.label}
                  </div>
                  <div className={`text-xs ${schedule === s.id ? "text-white/60" : "text-[#696969]"}`}>
                    {s.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setStep(1)}
              className="rounded-[20px] px-5 py-2.5 border border-[#D1CDC7] text-sm font-medium text-[#696969] hover:border-[#141413] hover:text-[#141413] transition-all"
            >
              Back
            </button>
            <button
              onClick={() => name && goal && setStep(3)}
              disabled={!name || !goal}
              className="rounded-[20px] px-6 py-2.5 bg-[#141413] text-[#F3F0EE] text-sm font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#262627] transition-all tracking-[-0.02em]"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Deploy */}
      {step === 3 && (
        <div>
          <h2 className="text-base font-medium text-[#141413] mb-6">Review and deploy</h2>

          <div
            className="bg-white rounded-[24px] p-6 mb-6"
            style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}
          >
            <div className="space-y-4">
              <ReviewRow label="Type" value={AGENT_TYPES.find((t) => t.id === selectedType)?.label ?? ""} />
              <ReviewRow label="Name" value={name} />
              <ReviewRow label="Goal" value={goal} />
              <ReviewRow label="Schedule" value={schedule === "always" ? "Always on (24/7)" : schedule} />
            </div>
          </div>

          <div
            className="bg-[#FCFBFA] rounded-[20px] px-5 py-4 mb-6 flex items-start gap-3"
          >
            <InfoIcon />
            <p className="text-xs text-[#696969] leading-relaxed">
              Your agent will be deployed on your Pro plan VPS runtime. It will start
              consuming ACUs as soon as it is active. You can pause or stop it at any time.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(2)}
              className="rounded-[20px] px-5 py-2.5 border border-[#D1CDC7] text-sm font-medium text-[#696969] hover:border-[#141413] hover:text-[#141413] transition-all"
            >
              Back
            </button>
            <button
              onClick={handleDeploy}
              disabled={loading}
              className="rounded-[20px] px-6 py-2.5 bg-[#141413] text-[#F3F0EE] text-sm font-medium disabled:opacity-50 hover:bg-[#262627] transition-all tracking-[-0.02em] flex items-center gap-2"
            >
              {loading ? "Deploying..." : "Deploy agent"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="text-xs text-[#696969] w-20 flex-shrink-0 pt-0.5">{label}</div>
      <div className="text-sm text-[#141413] flex-1">{value}</div>
    </div>
  );
}

function ResearchIcon({ color = "#141413" }: { color?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="5.5" stroke={color} strokeWidth="1.5" />
      <path d="M13.5 13.5L17 17" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7 9h4M9 7v4" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CodeIcon({ color = "#141413" }: { color?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M7 7l-4 3 4 3M13 7l4 3-4 3" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.5 5l-3 10" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ServerIcon({ color = "#141413" }: { color?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2" y="5" width="16" height="4.5" rx="1.5" stroke={color} strokeWidth="1.5" />
      <rect x="2" y="11" width="16" height="4.5" rx="1.5" stroke={color} strokeWidth="1.5" />
      <circle cx="16" cy="7.25" r="1" fill={color} />
      <circle cx="16" cy="13.25" r="1" fill={color} />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="flex-shrink-0 mt-0.5">
      <circle cx="8" cy="8" r="6.5" stroke="#D1CDC7" strokeWidth="1.2" />
      <path d="M8 7v5" stroke="#D1CDC7" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="8" cy="5" r="0.75" fill="#D1CDC7" />
    </svg>
  );
}
