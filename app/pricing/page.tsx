import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "Pricing — Continuum",
  description: "Simple, transparent pricing. Deploy AI agents that work 24/7.",
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#F3F0EE]">
      <Nav />

      <main className="pt-40 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <div className="flex items-center gap-2 mb-6 justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F37338]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.04em] text-[#696969]">
                Pricing
              </span>
            </div>
            <h1 className="text-5xl font-medium tracking-[-0.02em] text-[#141413] mb-4 leading-tight">
              One price. Infinite agents.
            </h1>
            <p className="text-lg text-[#555555] max-w-xl mx-auto leading-relaxed">
              Plans cover your compute runtime. Pay only for what your agents actually
              use through Agent Compute Units (ACUs).
            </p>
          </div>

          {/* Pricing cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <PricingCard
              name="Nano"
              tagline="For personal projects"
              price={5}
              bundledACU="500"
              agents={3}
              ram="512 MB"
              cpu="1 vCPU"
              storage="10 GB"
              features={[
                "3 concurrent agents",
                "500 ACU/month included",
                "1 tool integration",
                "Community support",
                "Agent memory store",
              ]}
            />
            <PricingCard
              name="Pro"
              tagline="For teams and businesses"
              price={15}
              bundledACU="3,000"
              agents={20}
              ram="2 GB"
              cpu="2 vCPU"
              storage="50 GB"
              features={[
                "20 concurrent agents",
                "3,000 ACU/month included",
                "Unlimited integrations",
                "Priority support",
                "Agent memory store",
                "Agent Teams",
                "Webhook notifications",
              ]}
              featured
            />
            <PricingCard
              name="Team"
              tagline="For large organizations"
              price={49}
              bundledACU="15,000"
              agents={100}
              ram="8 GB"
              cpu="4 vCPU"
              storage="200 GB"
              features={[
                "100 concurrent agents",
                "15,000 ACU/month included",
                "Unlimited integrations",
                "Dedicated support",
                "Agent memory store",
                "Agent Teams",
                "Webhook notifications",
                "SSO / SAML",
                "Audit logs",
              ]}
            />
          </div>

          {/* ACU Explainer */}
          <div className="bg-white rounded-[40px] p-12 mb-16"
            style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}>
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F37338]" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.04em] text-[#696969]">
                    ACU explained
                  </span>
                </div>
                <h2 className="text-3xl font-medium tracking-[-0.02em] text-[#141413] mb-4">
                  Agent Compute Units
                </h2>
                <p className="text-base text-[#555555] leading-relaxed mb-6">
                  ACUs are how we measure your agents work. Everything your agent
                  does — thinking, searching, calling tools — is measured in ACUs.
                  Every plan includes a monthly bundle. Extra usage is $1 per 1,000 ACUs.
                </p>
                <div className="bg-[#F3F0EE] rounded-[20px] px-6 py-4">
                  <div className="text-sm font-medium text-[#141413] mb-2">1 ACU equals:</div>
                  <ul className="space-y-1.5">
                    {["1,000 model tokens", "1 tool call", "30 seconds of agent runtime"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-[#555555]">
                        <span className="w-1 h-1 rounded-full bg-[#F37338] flex-shrink-0" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className="text-sm font-bold uppercase tracking-[0.04em] text-[#696969] mb-6">
                  Example monthly usage
                </div>
                <div className="space-y-4">
                  <UsageExample
                    label="Research agent, daily reports"
                    acus="~200 ACU/month"
                    cost="included in Nano"
                  />
                  <UsageExample
                    label="Coding agent, 50 PRs/month"
                    acus="~800 ACU/month"
                    cost="included in Pro"
                  />
                  <UsageExample
                    label="VPS agent, 24/7 monitoring"
                    acus="~1,500 ACU/month"
                    cost="included in Pro"
                  />
                  <UsageExample
                    label="10-agent team, heavy workload"
                    acus="~8,000 ACU/month"
                    cost="included in Team"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-medium tracking-[-0.02em] text-[#141413] mb-10 text-center">
              Common questions
            </h2>
            <div className="space-y-6">
              <FAQ
                q="What happens when I run out of ACUs?"
                a="Your agents continue running and additional ACUs are billed at $1 per 1,000 ACUs at the end of your billing period via Polar.sh. You can set a usage cap in your dashboard."
              />
              <FAQ
                q="Can I upgrade or downgrade my plan?"
                a="Yes, at any time. Upgrades take effect immediately. Downgrades apply at the start of your next billing cycle."
              />
              <FAQ
                q="What AI model powers the agents?"
                a="All agents are powered by Hermes-Agent, a state-of-the-art agentic model fine-tuned for tool use, memory, and long-horizon reasoning."
              />
              <FAQ
                q="How does billing work?"
                a="Plans are billed monthly through Polar.sh. Usage overages are calculated at the end of each billing period and charged separately."
              />
              <FAQ
                q="Is my data secure?"
                a="Agent memory and logs are encrypted at rest. Credentials for integrations (GitHub, SSH, etc.) are stored in a secure vault and never logged."
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function PricingCard({
  name,
  tagline,
  price,
  bundledACU,
  agents,
  ram,
  cpu,
  storage,
  features,
  featured = false,
}: {
  name: string;
  tagline: string;
  price: number;
  bundledACU: string;
  agents: number;
  ram: string;
  cpu: string;
  storage: string;
  features: string[];
  featured?: boolean;
}) {
  return (
    <div
      className={`rounded-[40px] p-8 flex flex-col ${
        featured ? "bg-[#141413] text-white" : "bg-white text-[#141413]"
      }`}
      style={!featured ? { boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" } : {}}
    >
      {featured && (
        <div className="inline-flex mb-4">
          <span className="text-xs font-bold uppercase tracking-[0.04em] bg-white/10 rounded-[999px] px-3 py-1 text-white/80">
            Most popular
          </span>
        </div>
      )}

      <div className="mb-2">
        <div className={`text-xs font-bold uppercase tracking-[0.04em] mb-1 ${featured ? "text-white/50" : "text-[#696969]"}`}>
          {name}
        </div>
        <div className={`text-sm mb-4 ${featured ? "text-white/60" : "text-[#696969]"}`}>
          {tagline}
        </div>
        <div className="flex items-end gap-1">
          <span className={`text-5xl font-medium tracking-[-0.02em] ${featured ? "text-white" : "text-[#141413]"}`}>
            ${price}
          </span>
          <span className={`text-sm mb-2 ${featured ? "text-white/50" : "text-[#696969]"}`}>
            / month
          </span>
        </div>
      </div>

      <div className={`text-xs mb-6 ${featured ? "text-white/50" : "text-[#696969]"}`}>
        + $1 per 1,000 extra ACUs
      </div>

      {/* Compute specs */}
      <div className={`rounded-[20px] p-4 mb-6 ${featured ? "bg-white/10" : "bg-[#F3F0EE]"}`}>
        <div className={`text-xs font-bold uppercase tracking-[0.04em] mb-3 ${featured ? "text-white/50" : "text-[#696969]"}`}>
          Compute
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { k: "Agents", v: agents },
            { k: "ACUs", v: bundledACU },
            { k: "RAM", v: ram },
            { k: "CPU", v: cpu },
            { k: "Storage", v: storage },
          ].map(({ k, v }) => (
            <div key={k}>
              <div className={`text-xs ${featured ? "text-white/40" : "text-[#D1CDC7]"}`}>{k}</div>
              <div className={`text-sm font-medium ${featured ? "text-white" : "text-[#141413]"}`}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <ul className="space-y-2.5 mb-8 flex-1">
        {features.map((f) => (
          <li key={f} className={`flex items-start gap-2 text-sm ${featured ? "text-white/80" : "text-[#555555]"}`}>
            <CheckSvg color={featured ? "rgba(255,255,255,0.6)" : "#F37338"} />
            {f}
          </li>
        ))}
      </ul>

      <Link
        href="/signup"
        className={`inline-flex items-center justify-center gap-2 text-sm font-medium tracking-[-0.02em] rounded-[20px] px-6 py-2.5 border transition-all ${
          featured
            ? "bg-white text-[#141413] border-white hover:bg-[#F3F0EE]"
            : "bg-[#141413] text-[#F3F0EE] border-[#141413] hover:bg-[#262627]"
        }`}
      >
        Get started with {name}
      </Link>
    </div>
  );
}

function UsageExample({
  label,
  acus,
  cost,
}: {
  label: string;
  acus: string;
  cost: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#F3F0EE] last:border-0">
      <div>
        <div className="text-sm font-medium text-[#141413] mb-0.5">{label}</div>
        <div className="text-xs text-[#696969]">{acus}</div>
      </div>
      <div className="text-sm text-[#555555] text-right whitespace-nowrap">{cost}</div>
    </div>
  );
}

function FAQ({ q, a }: { q: string; a: string }) {
  return (
    <div className="border-b border-[#D1CDC7] pb-6">
      <h3 className="text-base font-medium text-[#141413] mb-2 tracking-[-0.01em]">{q}</h3>
      <p className="text-sm text-[#555555] leading-relaxed">{a}</p>
    </div>
  );
}

function CheckSvg({ color = "#F37338" }: { color?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="flex-shrink-0 mt-0.5">
      <path d="M2.5 7l3 3 6-6" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
