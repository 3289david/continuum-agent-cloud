"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Nav() {
  return (
    <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-6">
      {/* Floating pill nav — white, soft shadow, 999px radius */}
      <nav
        className="flex items-center gap-8 px-8 py-3 bg-white rounded-[999px] w-full max-w-4xl"
        style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 4px 24px 0px" }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <LogoMark />
          <span
            className="text-base font-semibold text-[#141413] tracking-[-0.02em]"
          >
            Continuum
          </span>
        </Link>

        {/* Primary links */}
        <div className="hidden md:flex items-center gap-8 flex-1 justify-center">
          <NavLink href="/#features">Features</NavLink>
          <NavLink href="/pricing">Pricing</NavLink>
          <NavLink href="/#agents">Agents</NavLink>
          <NavLink href="/#how-it-works">How it works</NavLink>
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <Link href="/login" className="hidden md:block text-sm font-medium text-[#141413] hover:text-[#555555] tracking-[-0.02em]">
            Sign in
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center justify-center text-sm font-medium tracking-tight rounded-[20px] px-4 py-1.5 bg-[#141413] text-[#F3F0EE] border border-[#141413] hover:bg-[#262627] transition-all"
          >
            Get started
          </Link>
        </div>
      </nav>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-base font-medium text-[#141413] hover:text-[#555555] tracking-[-0.02em] transition-colors whitespace-nowrap"
    >
      {children}
    </Link>
  );
}

function LogoMark() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="8" cy="12" r="7" fill="#141413" />
      <circle cx="16" cy="12" r="7" fill="#141413" fillOpacity="0.35" />
    </svg>
  );
}
