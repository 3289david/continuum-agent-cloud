import Link from "next/link";

export const metadata = { title: "Billing — Continuum" };

const INVOICES = [
  { id: "INV-0012", date: "Jun 1, 2026", amount: 22.84, status: "paid", plan: "Pro + overage" },
  { id: "INV-0011", date: "May 1, 2026", amount: 15.00, status: "paid", plan: "Pro" },
  { id: "INV-0010", date: "Apr 1, 2026", amount: 19.30, status: "paid", plan: "Pro + overage" },
];

export default function BillingPage() {
  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-medium tracking-[-0.02em] text-[#141413] mb-1">
          Billing
        </h1>
        <p className="text-sm text-[#696969]">Managed through Polar.sh</p>
      </div>

      {/* Current plan */}
      <div
        className="bg-[#141413] text-white rounded-[40px] p-8 mb-6"
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.04em] text-white/50 mb-2">
              Current plan
            </div>
            <div className="text-3xl font-medium tracking-[-0.02em] mb-1">Pro</div>
            <div className="text-white/60 text-sm">$15/month + usage</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-white/50 mb-1">Next billing date</div>
            <div className="text-sm font-medium">Jul 1, 2026</div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-6 pt-6 grid grid-cols-3 gap-6">
          <div>
            <div className="text-xs text-white/50 mb-1">Agents</div>
            <div className="text-lg font-medium">3 / 20</div>
          </div>
          <div>
            <div className="text-xs text-white/50 mb-1">ACU used</div>
            <div className="text-lg font-medium">847 / 3,000</div>
          </div>
          <div>
            <div className="text-xs text-white/50 mb-1">Estimated bill</div>
            <div className="text-lg font-medium">$15.00</div>
          </div>
        </div>
      </div>

      {/* ACU usage */}
      <div
        className="bg-white rounded-[24px] p-6 mb-6"
        style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}
      >
        <div className="text-xs font-bold uppercase tracking-[0.04em] text-[#696969] mb-4">
          ACU usage this period
        </div>
        <div className="flex items-end justify-between mb-3">
          <div>
            <span className="text-3xl font-medium tracking-[-0.02em] text-[#141413]">847</span>
            <span className="text-[#696969] text-sm ml-2">/ 3,000 ACU</span>
          </div>
          <span className="text-sm text-[#22c55e] font-medium">28% used</span>
        </div>
        <div className="w-full h-2 bg-[#F3F0EE] rounded-full overflow-hidden">
          <div className="h-full bg-[#F37338] rounded-full" style={{ width: "28%" }} />
        </div>
        <div className="text-xs text-[#696969] mt-3">
          Extra ACUs: $1 per 1,000 &middot; No overage charge this period
        </div>
      </div>

      {/* Plan change */}
      <div
        className="bg-white rounded-[24px] p-6 mb-6"
        style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}
      >
        <div className="text-xs font-bold uppercase tracking-[0.04em] text-[#696969] mb-4">
          Change plan
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            { name: "Nano", price: "$5", agents: 3, acu: "500" },
            { name: "Pro", price: "$15", agents: 20, acu: "3,000", current: true },
            { name: "Team", price: "$49", agents: 100, acu: "15,000" },
          ].map((p) => (
            <div
              key={p.name}
              className={`rounded-[20px] p-4 border ${p.current ? "border-[#141413] bg-[#141413] text-white" : "border-[#D1CDC7] text-[#141413] hover:border-[#141413] cursor-pointer transition-all"}`}
            >
              <div className={`text-xs font-bold uppercase tracking-[0.04em] mb-1 ${p.current ? "text-white/50" : "text-[#696969]"}`}>
                {p.name} {p.current && "(current)"}
              </div>
              <div className={`text-xl font-medium tracking-[-0.02em] mb-2 ${p.current ? "text-white" : "text-[#141413]"}`}>
                {p.price}<span className={`text-xs font-normal ml-1 ${p.current ? "text-white/50" : "text-[#696969]"}`}>/mo</span>
              </div>
              <div className={`text-xs ${p.current ? "text-white/60" : "text-[#696969]"}`}>
                {p.agents} agents<br />{p.acu} ACU
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#696969] mt-4">
          Plan changes are managed through Polar.sh. Upgrades apply immediately, downgrades at next cycle.
        </p>
      </div>

      {/* Invoice history */}
      <div
        className="bg-white rounded-[24px]"
        style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}
      >
        <div className="px-6 py-4 border-b border-[#F3F0EE]">
          <div className="text-xs font-bold uppercase tracking-[0.04em] text-[#696969]">
            Invoice history
          </div>
        </div>
        <div className="divide-y divide-[#F3F0EE]">
          {INVOICES.map((inv) => (
            <div key={inv.id} className="flex items-center gap-4 px-6 py-4">
              <div className="flex-1">
                <div className="text-sm font-medium text-[#141413]">{inv.id}</div>
                <div className="text-xs text-[#696969] mt-0.5">{inv.date} &middot; {inv.plan}</div>
              </div>
              <div className="text-sm font-medium text-[#141413]">
                ${inv.amount.toFixed(2)}
              </div>
              <span className="text-xs px-2.5 py-1 rounded-[999px] bg-[#22c55e15] text-[#16a34a] font-medium">
                {inv.status}
              </span>
              <button className="text-xs text-[#3860BE] hover:underline">
                Download
              </button>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-[#D1CDC7] mt-6 text-center">
        Billing managed securely through{" "}
        <a href="https://polar.sh" target="_blank" rel="noopener noreferrer" className="underline">
          Polar.sh
        </a>
        . Payment info is never stored on our servers.
      </p>
    </div>
  );
}
