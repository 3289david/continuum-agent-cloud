import Link from "next/link";

export const metadata = {
  title: "Get started — Continuum",
};

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-[#F3F0EE] flex flex-col items-center justify-center px-6">
      <Link href="/" className="flex items-center gap-2 mb-12">
        <LogoMark />
        <span className="text-base font-semibold text-[#141413] tracking-[-0.02em]">
          Continuum
        </span>
      </Link>

      <div
        className="bg-white rounded-[40px] p-10 w-full max-w-sm"
        style={{ boxShadow: "rgba(0, 0, 0, 0.08) 0px 24px 48px 0px" }}
      >
        <h1 className="text-2xl font-medium tracking-[-0.02em] text-[#141413] mb-1">
          Create your account
        </h1>
        <p className="text-sm text-[#696969] mb-8">
          Deploy your first agent in under 60 seconds
        </p>

        <form action="/api/auth/signup" method="POST" className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="firstName" className="block text-xs font-medium text-[#141413] mb-1.5">
                First name
              </label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                required
                placeholder="Ada"
                className="w-full rounded-[12px] border border-[#D1CDC7] bg-[#FCFBFA] px-4 py-2.5 text-sm text-[#141413] placeholder:text-[#D1CDC7] focus:outline-none focus:border-[#141413] transition-colors"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-xs font-medium text-[#141413] mb-1.5">
                Last name
              </label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                required
                placeholder="Lovelace"
                className="w-full rounded-[12px] border border-[#D1CDC7] bg-[#FCFBFA] px-4 py-2.5 text-sm text-[#141413] placeholder:text-[#D1CDC7] focus:outline-none focus:border-[#141413] transition-colors"
              />
            </div>
          </div>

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
              autoComplete="new-password"
              placeholder="At least 8 characters"
              minLength={8}
              className="w-full rounded-[12px] border border-[#D1CDC7] bg-[#FCFBFA] px-4 py-2.5 text-sm text-[#141413] placeholder:text-[#D1CDC7] focus:outline-none focus:border-[#141413] transition-colors"
            />
          </div>

          <p className="text-xs text-[#696969] leading-relaxed">
            By creating an account you agree to our{" "}
            <Link href="/terms" className="text-[#141413] underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="text-[#141413] underline">
              Privacy Policy
            </Link>
            .
          </p>

          <button
            type="submit"
            className="w-full rounded-[20px] bg-[#141413] text-[#F3F0EE] text-sm font-medium py-2.5 hover:bg-[#262627] transition-all tracking-[-0.02em]"
          >
            Create account
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-[#696969]">
            Already have an account?{" "}
            <Link href="/login" className="text-[#141413] font-medium hover:underline">
              Sign in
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
