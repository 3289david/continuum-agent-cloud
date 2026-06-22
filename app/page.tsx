import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F3F0EE]">
      <Nav />

      {/* HERO */}
      <section className="pt-48 pb-32 px-6 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          {/* Ghost watermark headline */}
          <div
            className="absolute top-24 left-0 right-0 text-center pointer-events-none select-none"
            aria-hidden="true"
          >
            <span
              className="text-[clamp(80px,14vw,160px)] font-semibold tracking-[-0.02em] leading-none whitespace-nowrap"
              style={{ color: "#E8E2DA" }}
            >
              AGENT CLOUD
            </span>
          </div>

          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-8 relative z-10">
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: "#F37338" }}
              aria-hidden="true"
            />
            <span className="text-xs font-bold uppercase tracking-[0.04em] text-[#696969]">
              Powered by Hermes-Agent
            </span>
          </div>

          {/* Main headline */}
          <div className="relative z-10 max-w-3xl">
            <h1
              className="text-[clamp(48px,6vw,80px)] font-medium leading-[1.0] tracking-[-0.02em] text-[#141413] mb-8"
            >
              Deploy AI agents that
              <br />
              never stop working.
            </h1>
            <p className="text-lg font-light text-[#555555] mb-10 max-w-xl leading-relaxed">
              No VPS to buy. No Docker to configure. Create your agent, choose a
              plan, and it runs 24/7 — with persistent memory and real tool access.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 text-base font-medium tracking-[-0.02em] rounded-[20px] px-6 py-2.5 bg-[#141413] text-[#F3F0EE] border border-[#141413] hover:bg-[#262627] transition-all"
              >
                Start for free
                <ArrowRight />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 text-base font-medium tracking-[-0.02em] rounded-[20px] px-6 py-2.5 bg-white text-[#141413] border border-[#141413] hover:bg-[#F3F0EE] transition-all"
              >
                View pricing
              </Link>
            </div>
          </div>

          {/* Orbital agent type constellation */}
          <div className="relative mt-24 h-[340px] hidden lg:block" aria-hidden="true">
            {/* Orbital arc SVG spanning the width */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 900 340"
              fill="none"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Arc connecting the three agent circles */}
              <path
                d="M 150 170 Q 450 60 750 170"
                stroke="#F37338"
                strokeWidth="1.5"
                fill="none"
                strokeDasharray="none"
              />
              {/* Smaller orbit arc below */}
              <path
                d="M 150 170 Q 450 280 750 170"
                stroke="#F37338"
                strokeWidth="1"
                fill="none"
                opacity="0.4"
              />
            </svg>

            {/* Research Agent */}
            <AgentOrb
              style={{ left: "5%", top: "50%", transform: "translateY(-50%)" }}
              label="Research Agent"
              icon={<ResearchIcon />}
            />

            {/* Coding Agent */}
            <AgentOrb
              style={{ left: "50%", top: "15%", transform: "translateX(-50%)" }}
              label="Coding Agent"
              icon={<CodeIcon />}
            />

            {/* VPS Agent */}
            <AgentOrb
              style={{ right: "5%", top: "50%", transform: "translateY(-50%)" }}
              label="VPS Agent"
              icon={<ServerIcon />}
            />
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="border-t border-b border-[#D1CDC7] py-8 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <Stat value="24/7" label="Always running" />
          <Stat value="3 types" label="Agent categories" />
          <Stat value="&lt;60s" label="Deploy time" />
          <Stat value="$0.001" label="Per ACU" />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F37338]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.04em] text-[#696969]">
              How it works
            </span>
          </div>
          <h2 className="text-4xl font-medium tracking-[-0.02em] text-[#141413] mb-16 max-w-xl">
            Three steps from idea to deployed agent.
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Step
              number="01"
              title="Create your agent"
              body="Choose from Research, Coding, or VPS agent types. Define its goals, tools, and behavior — no prompt engineering required."
            />
            <Step
              number="02"
              title="Choose a plan"
              body="Pick Nano, Pro, or Team based on how many agents you need. Plans include compute and bundled ACUs."
            />
            <Step
              number="03"
              title="Deploy and forget"
              body="Your agent runs continuously, accumulates memory, completes tasks, and reports back — no babysitting."
            />
          </div>
        </div>
      </section>

      {/* AGENT TYPES */}
      <section id="agents" className="py-32 px-6 bg-[#FCFBFA]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F37338]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.04em] text-[#696969]">
              Agent types
            </span>
          </div>
          <h2 className="text-4xl font-medium tracking-[-0.02em] text-[#141413] mb-6 max-w-xl">
            Specialized agents built for real work.
          </h2>
          <p className="text-base text-[#555555] mb-20 max-w-lg leading-relaxed">
            Each agent type comes with a purpose-built tool suite. Connect
            integrations once and your agents handle the rest.
          </p>

          {/* Constellation of 3 agent type cards */}
          <div className="grid md:grid-cols-3 gap-6 relative">
            {/* Connecting arc */}
            <div className="hidden md:block absolute inset-0 pointer-events-none" aria-hidden="true">
              <svg className="w-full h-full" viewBox="0 0 900 400" preserveAspectRatio="none">
                <path
                  d="M 150 200 Q 450 100 750 200"
                  stroke="#F37338"
                  strokeWidth="1"
                  fill="none"
                  opacity="0.5"
                />
              </svg>
            </div>

            <AgentTypeCard
              icon={<ResearchIconLg />}
              label="Research Agent"
              capabilities={[
                "Google Search",
                "News aggregation",
                "Reddit analysis",
                "Automated reports",
              ]}
              description="Set a research objective and wake up to a detailed report. Your agent searches, synthesizes, and stores findings in its memory."
            />

            <AgentTypeCard
              icon={<CodeIconLg />}
              label="Coding Agent"
              capabilities={[
                "GitHub integration",
                "PR creation",
                "Bug triage",
                "Test execution",
              ]}
              description="Connect your repos and let your agent monitor issues, write fixes, open PRs, and keep your codebase healthy around the clock."
            />

            <AgentTypeCard
              icon={<ServerIconLg />}
              label="VPS Agent"
              capabilities={[
                "SSH access",
                "Log monitoring",
                "Service management",
                "Intrusion detection",
              ]}
              description="Give your agent SSH access to your servers. It monitors logs, restarts services, and alerts you only when it needs human judgment."
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F37338]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.04em] text-[#696969]">
              What makes us different
            </span>
          </div>
          <h2 className="text-4xl font-medium tracking-[-0.02em] text-[#141413] mb-20 max-w-xl">
            Most AI tools answer questions. Ours keep working.
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <FeatureCard
              icon={<PersistIcon />}
              title="Persistent by default"
              body="Your agent doesn't shut down after answering. It maintains state, builds memory, and picks up where it left off — every time."
            />
            <FeatureCard
              icon={<MemoryIcon />}
              title="Agent memory store"
              body="Each agent has its own structured memory. Facts, preferences, past findings — it accumulates knowledge the longer it runs."
            />
            <FeatureCard
              icon={<TeamsIcon />}
              title="Agent teams"
              body="Chain agents together. A Manager agent delegates tasks to Research, Coding, and Deploy agents automatically."
            />
            <FeatureCard
              icon={<UsageIcon />}
              title="Usage-based billing"
              body="Pay only for what you use. Plans include bundled ACUs — additional usage is billed at $1 per 1,000 ACUs, no surprises."
            />
          </div>
        </div>
      </section>

      {/* PLANS PREVIEW */}
      <section className="py-32 px-6 bg-[#FCFBFA]">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center gap-2 mb-6 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F37338]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.04em] text-[#696969]">
              Pricing
            </span>
          </div>
          <h2 className="text-4xl font-medium tracking-[-0.02em] text-[#141413] mb-4">
            Simple plans. Transparent usage.
          </h2>
          <p className="text-base text-[#555555] mb-12 max-w-lg mx-auto leading-relaxed">
            Each plan includes a VPS runtime and bundled ACUs. Scale up as your
            agents grow. Extra compute at $1/1,000 ACU.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <PlanCard
              name="Nano"
              price="$5"
              agents={3}
              acu="500"
              ram="512 MB"
              cpu="1 vCPU"
            />
            <PlanCard
              name="Pro"
              price="$15"
              agents={20}
              acu="3,000"
              ram="2 GB"
              cpu="2 vCPU"
              featured
            />
            <PlanCard
              name="Team"
              price="$49"
              agents={100}
              acu="15,000"
              ram="8 GB"
              cpu="4 vCPU"
            />
          </div>

          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 text-base font-medium tracking-[-0.02em] rounded-[20px] px-6 py-2.5 bg-white text-[#141413] border border-[#141413] hover:bg-[#F3F0EE] transition-all"
          >
            Compare all plans
            <ArrowRight />
          </Link>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto text-center relative overflow-hidden">
          {/* Ghost watermark */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none" aria-hidden="true">
            <span
              className="text-[clamp(60px,10vw,120px)] font-semibold tracking-[-0.02em] whitespace-nowrap"
              style={{ color: "#E8E2DA" }}
            >
              START NOW
            </span>
          </div>

          <div className="relative z-10">
            <h2 className="text-5xl font-medium tracking-[-0.02em] text-[#141413] mb-6 leading-tight">
              Your agents are waiting.
            </h2>
            <p className="text-lg text-[#555555] mb-10 max-w-md mx-auto leading-relaxed">
              Deploy your first persistent AI agent in under 60 seconds. No credit card required.
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 text-base font-medium tracking-[-0.02em] rounded-[20px] px-8 py-3 bg-[#141413] text-[#F3F0EE] border border-[#141413] hover:bg-[#262627] transition-all"
            >
              Create free account
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// --- Sub-components ---

function AgentOrb({
  style,
  label,
  icon,
}: {
  style: React.CSSProperties;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="absolute flex flex-col items-center gap-3" style={style}>
      {/* Circular portrait */}
      <div className="relative">
        <div className="w-32 h-32 rounded-full bg-white flex items-center justify-center"
          style={{ boxShadow: "rgba(0, 0, 0, 0.08) 0px 24px 48px 0px" }}>
          {icon}
        </div>
        {/* Satellite CTA */}
        <div className="absolute -bottom-3 -right-3 w-10 h-10 rounded-full bg-white flex items-center justify-center"
          style={{ boxShadow: "rgba(0, 0, 0, 0.08) 0px 4px 12px 0px" }}>
          <ArrowRight size={14} />
        </div>
      </div>
      <span className="text-sm font-medium text-[#141413] tracking-[-0.01em] whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-2xl font-medium tracking-[-0.02em] text-[#141413] mb-1">
        {value}
      </div>
      <div className="text-sm text-[#696969]">{label}</div>
    </div>
  );
}

function Step({
  number,
  title,
  body,
}: {
  number: string;
  title: string;
  body: string;
}) {
  return (
    <div>
      <div className="text-xs font-bold text-[#D1CDC7] tracking-[0.04em] mb-4">
        {number}
      </div>
      <h3 className="text-xl font-medium tracking-[-0.02em] text-[#141413] mb-3">
        {title}
      </h3>
      <p className="text-base text-[#555555] leading-relaxed">{body}</p>
    </div>
  );
}

function AgentTypeCard({
  icon,
  label,
  capabilities,
  description,
}: {
  icon: React.ReactNode;
  label: string;
  capabilities: string[];
  description: string;
}) {
  return (
    <div className="bg-white rounded-[40px] p-8 relative"
      style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}>
      {/* Circular icon portrait */}
      <div className="w-20 h-20 rounded-full bg-[#F3F0EE] flex items-center justify-center mb-6 relative">
        {icon}
        {/* Satellite */}
        <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#141413] flex items-center justify-center">
          <ArrowRight size={10} color="white" />
        </div>
      </div>

      <div className="flex items-center gap-1.5 mb-3">
        <span className="w-1 h-1 rounded-full bg-[#F37338]" aria-hidden="true" />
        <span className="text-xs font-bold uppercase tracking-[0.04em] text-[#696969]">
          {label}
        </span>
      </div>

      <p className="text-sm text-[#555555] mb-6 leading-relaxed">{description}</p>

      <ul className="space-y-2">
        {capabilities.map((cap) => (
          <li key={cap} className="flex items-center gap-2 text-sm text-[#141413]">
            <CheckIcon />
            {cap}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="bg-[#FCFBFA] rounded-[40px] p-10">
      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6"
        style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 12px 0px" }}>
        {icon}
      </div>
      <h3 className="text-xl font-medium tracking-[-0.02em] text-[#141413] mb-3">
        {title}
      </h3>
      <p className="text-base text-[#555555] leading-relaxed">{body}</p>
    </div>
  );
}

function PlanCard({
  name,
  price,
  agents,
  acu,
  ram,
  cpu,
  featured = false,
}: {
  name: string;
  price: string;
  agents: number;
  acu: string;
  ram: string;
  cpu: string;
  featured?: boolean;
}) {
  return (
    <div
      className={`rounded-[40px] p-8 flex flex-col ${
        featured
          ? "bg-[#141413] text-white"
          : "bg-white text-[#141413]"
      }`}
      style={!featured ? { boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" } : {}}
    >
      <div className="mb-6">
        <div className={`text-xs font-bold uppercase tracking-[0.04em] mb-2 ${featured ? "text-white/50" : "text-[#696969]"}`}>
          {name}
        </div>
        <div className="flex items-end gap-1">
          <span className={`text-4xl font-medium tracking-[-0.02em] ${featured ? "text-white" : "text-[#141413]"}`}>
            {price}
          </span>
          <span className={`text-sm mb-1.5 ${featured ? "text-white/50" : "text-[#696969]"}`}>/mo</span>
        </div>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        <PlanFeature featured={featured}>{agents} agents</PlanFeature>
        <PlanFeature featured={featured}>{acu} ACU included</PlanFeature>
        <PlanFeature featured={featured}>{ram} RAM</PlanFeature>
        <PlanFeature featured={featured}>{cpu}</PlanFeature>
        <PlanFeature featured={featured}>24/7 uptime</PlanFeature>
      </ul>

      <Link
        href="/signup"
        className={`inline-flex items-center justify-center gap-2 text-sm font-medium tracking-[-0.02em] rounded-[20px] px-6 py-2.5 border transition-all ${
          featured
            ? "bg-white text-[#141413] border-white hover:bg-[#F3F0EE]"
            : "bg-[#141413] text-[#F3F0EE] border-[#141413] hover:bg-[#262627]"
        }`}
      >
        Get started
      </Link>
    </div>
  );
}

function PlanFeature({
  featured,
  children,
}: {
  featured: boolean;
  children: React.ReactNode;
}) {
  return (
    <li className={`flex items-center gap-2 text-sm ${featured ? "text-white/80" : "text-[#555555]"}`}>
      <CheckIcon color={featured ? "rgba(255,255,255,0.6)" : "#F37338"} />
      {children}
    </li>
  );
}

// --- SVG Icons ---

function ArrowRight({ size = 16, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon({ color = "#F37338" }: { color?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M2.5 7l3 3 6-6"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ResearchIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="7" stroke="#141413" strokeWidth="2" />
      <path d="M19.5 19.5L25 25" stroke="#141413" strokeWidth="2" strokeLinecap="round" />
      <path d="M11 14h6M14 11v6" stroke="#141413" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M12 10l-5 6 5 6M20 10l5 6-5 6" stroke="#141413" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 8l-4 16" stroke="#141413" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ServerIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="6" y="8" width="20" height="7" rx="2" stroke="#141413" strokeWidth="2" />
      <rect x="6" y="17" width="20" height="7" rx="2" stroke="#141413" strokeWidth="2" />
      <circle cx="22" cy="11.5" r="1.5" fill="#141413" />
      <circle cx="22" cy="20.5" r="1.5" fill="#141413" />
    </svg>
  );
}

function ResearchIconLg() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="8" stroke="#141413" strokeWidth="2" />
      <path d="M22 22L28 28" stroke="#141413" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 16h8M16 12v8" stroke="#141413" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CodeIconLg() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M13 11l-6 7 6 7M23 11l6 7-6 7" stroke="#141413" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 8l-5 20" stroke="#141413" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ServerIconLg() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect x="6" y="8" width="24" height="8" rx="2.5" stroke="#141413" strokeWidth="2" />
      <rect x="6" y="20" width="24" height="8" rx="2.5" stroke="#141413" strokeWidth="2" />
      <circle cx="26" cy="12" r="2" fill="#141413" />
      <circle cx="26" cy="24" r="2" fill="#141413" />
    </svg>
  );
}

function PersistIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 2v5l3-3" stroke="#141413" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 10a7 7 0 1 0 14 0A7 7 0 0 0 3 10z" stroke="#141413" strokeWidth="1.5" />
    </svg>
  );
}

function MemoryIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2" y="5" width="16" height="10" rx="2" stroke="#141413" strokeWidth="1.5" />
      <path d="M6 9h8M6 12h5" stroke="#141413" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function TeamsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="5" r="2.5" stroke="#141413" strokeWidth="1.5" />
      <circle cx="4" cy="13" r="2.5" stroke="#141413" strokeWidth="1.5" />
      <circle cx="16" cy="13" r="2.5" stroke="#141413" strokeWidth="1.5" />
      <path d="M10 7.5v3M10 10.5l-4.5 2M10 10.5l4.5 2" stroke="#141413" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function UsageIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 14l4-4 4 4 6-7" stroke="#141413" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 17h14" stroke="#141413" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
