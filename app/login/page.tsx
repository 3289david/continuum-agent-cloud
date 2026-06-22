import Link from "next/link";

export const metadata = {
  title: "Sign in — Continuum",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#F3F0EE] flex flex-col items-center justify-center px-6">
      {/* Logo link */}
      <Link href="/" className="flex items-center gap-2 mb-12">
        <LogoMark />
        <span className="text-base font-semibold text-[#141413] tracking-[-0.02em]">
          Continuum
        </span>
      </Link>

      {/* Card */}
      <div
        className="bg-white rounded-[40px] p-10 w-full max-w-sm"
        style={{ boxShadow: "rgba(0, 0, 0, 0.08) 0px 24px 48px 0px" }}
      >
        <h1 className="text-2xl font-medium tracking-[-0.02em] text-[#141413] mb-1">
          Welcome back
        </h1>
        <p className="text-sm text-[#696969] mb-8">
          Sign in to your agent dashboard
        </p>

        <form action="/api/auth/login" method="POST" className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-xs font-medium text-[#141413] mb-1.5">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full rounded-[12px] border border-[#D1CDC7] bg-[#FCFBFA] px-4 py-2.5 text-sm text-[#141413] placeholder:text-[#D1CDC7] focus:outline-none focus:border-[#141413] transition-colors"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-medium text-[#141413] mb-1.5">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="••••••••"
              className="w-full rounded-[12px] border border-[#D1CDC7] bg-[#FCFBFA] px-4 py-2.5 text-sm text-[#141413] placeholder:text-[#D1CDC7] focus:outline-none focus:border-[#141413] transition-colors"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-[#696969] cursor-pointer">
              <input type="checkbox" name="remember" className="rounded" />
              Remember me
            </label>
            <Link href="/forgot-password" className="text-xs text-[#3860BE] hover:underline">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full rounded-[20px] bg-[#141413] text-[#F3F0EE] text-sm font-medium py-2.5 hover:bg-[#262627] transition-all tracking-[-0.02em]"
          >
            Sign in
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-[#696969]">
            No account?{" "}
            <Link href="/signup" className="text-[#141413] font-medium hover:underline">
              Get started free
            </Link>
          </p>
        </div>
      </div>
    </div>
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
