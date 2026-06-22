import Link from "next/link";
import type { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F3F0EE] flex">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 border-r border-[#D1CDC7] bg-white flex flex-col py-6 px-4 fixed left-0 top-0 bottom-0 z-40">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 px-2 mb-8">
          <LogoMark />
          <span className="text-sm font-semibold text-[#141413] tracking-[-0.02em]">
            Continuum
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex-1 space-y-1">
          <SideLink href="/dashboard" icon={<GridIcon />}>Overview</SideLink>
          <SideLink href="/dashboard/agents" icon={<AgentIcon />}>Agents</SideLink>
          <SideLink href="/dashboard/billing" icon={<BillingIcon />}>Billing</SideLink>
          <SideLink href="/dashboard/settings" icon={<SettingsIcon />}>Settings</SideLink>
        </nav>

        {/* Footer */}
        <div className="border-t border-[#F3F0EE] pt-4 px-2">
          <Link
            href="/docs"
            className="flex items-center gap-2 text-xs text-[#696969] hover:text-[#141413] transition-colors"
          >
            <DocsIcon />
            Documentation
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 ml-56 min-h-screen">
        {children}
      </div>
    </div>
  );
}

function SideLink({
  href,
  icon,
  children,
}: {
  href: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-3 py-2 rounded-[12px] text-sm font-medium text-[#696969] hover:text-[#141413] hover:bg-[#F3F0EE] transition-all"
    >
      {icon}
      {children}
    </Link>
  );
}

function LogoMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="8" cy="12" r="7" fill="#141413" />
      <circle cx="16" cy="12" r="7" fill="#141413" fillOpacity="0.35" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="1" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function AgentIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="6" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function BillingIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1" y="3" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M1 6h14" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 10h3M4 8h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 1.5V3M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DocsIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 2h8a1 1 0 011 1v8a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 5h6M4 7h6M4 9h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
