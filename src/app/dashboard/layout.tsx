import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getUsage, getTier } from "@/lib/rate-limit";
import { Logo } from "@/components/Logo";
import { LogoutButton } from "@/components/LogoutButton";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { WorkspaceSwitcher } from "@/components/WorkspaceSwitcher";
import { getUserWorkspaces, getActiveWorkspaceId, canCreateWorkspace, WORKSPACE_LIMITS } from "@/lib/workspace";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const tier = getTier(user);
  const [usage, workspaces, activeWorkspaceId] = await Promise.all([
    getUsage(user.id, user.isPro, user.isBuilder),
    getUserWorkspaces(user.id),
    Promise.resolve(getActiveWorkspaceId()),
  ]);
  const canCreate = workspaces.length < WORKSPACE_LIMITS[tier];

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
              <Link href="/dashboard/roadmap" className="hover:text-ink-50 transition">
                Roadmap
              </Link>
              <Link href="/dashboard/workspaces" className="hover:text-ink-50 transition">
                Workspaces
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
            {/* Workspace switcher — only show when user has/can have workspaces */}
            <div className="hidden md:flex">
              <WorkspaceSwitcher
                workspaces={workspaces}
                activeWorkspaceId={activeWorkspaceId}
                canCreate={canCreate}
                tier={tier}
              />
            </div>
            <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs md:flex">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  usage.tier === "builder" ? "bg-violet-400" : usage.isPro ? "bg-accent" : "bg-ink-400"
                }`}
              />
              <span className="text-ink-200 capitalize">{usage.tier}</span>
              <span className="text-ink-500">·</span>
              <span className={`tabular-nums ${usage.percentUsed >= 90 ? "text-red-400" : usage.percentUsed >= 70 ? "text-amber-400" : "text-ink-300"}`}>
                {Math.max(0, 100 - usage.percentUsed)}% left
              </span>
              <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full transition-all ${usage.percentUsed >= 90 ? "bg-red-400" : usage.percentUsed >= 70 ? "bg-amber-400" : "bg-accent"}`}
                  style={{ width: `${Math.max(0, 100 - usage.percentUsed)}%` }}
                />
              </div>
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
