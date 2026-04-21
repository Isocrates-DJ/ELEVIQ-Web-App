import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getUsage } from "@/lib/rate-limit";
import { Logo } from "@/components/Logo";
import { LogoutButton } from "@/components/LogoutButton";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const usage = await getUsage(user.id, user.isPro);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-ink-950/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <Logo href="/dashboard" />
            <nav className="hidden items-center gap-4 text-sm text-ink-300 md:flex">
              <Link href="/dashboard" className="hover:text-ink-50 transition">
                Agents
              </Link>
              <Link href="/dashboard/decisions" className="hover:text-ink-50 transition">
                Decisions
              </Link>
              <Link href="/dashboard/profile" className="hover:text-ink-50 transition">
                Profile
              </Link>
              <Link href="/pricing" className="hover:text-ink-50 transition">
                Pricing
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs md:flex">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  user.isPro ? "bg-accent" : "bg-ink-400"
                }`}
              />
              <span className="text-ink-200">{user.isPro ? "Pro" : "Free"}</span>
              <span className="text-ink-500">·</span>
              <span className="text-ink-300">
                {usage.used}/{usage.limit} this month
              </span>
            </div>
            <span className="hidden text-ink-400 md:inline">{user.email}</span>
            <LanguageSwitcher />
            <LogoutButton />
          </div>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}
