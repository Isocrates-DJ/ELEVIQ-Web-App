"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Workspace = { id: string; name: string };

type Props = {
  workspaces: Workspace[];
  activeWorkspaceId: string | null;
  canCreate: boolean;
  tier: string;
};

export function WorkspaceSwitcher({ workspaces, activeWorkspaceId, canCreate, tier }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function switchTo(workspaceId: string | null) {
    setLoading(true);
    await fetch("/api/workspaces/switch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workspaceId }),
    });
    router.refresh();
    setLoading(false);
  }

  const isPersonal = !activeWorkspaceId;

  return (
    <div className="flex items-center gap-1">
      {/* Personal (no workspace) tab */}
      <button
        onClick={() => switchTo(null)}
        disabled={loading || isPersonal}
        className={`px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.15em] transition border ${
          isPersonal
            ? "border-accent/60 bg-accent/10 text-accent"
            : "border-white/10 text-ink-400 hover:border-white/20 hover:text-ink-200"
        }`}
      >
        Personal
      </button>

      {/* Workspace tabs */}
      {workspaces.map((ws) => {
        const isActive = activeWorkspaceId === ws.id;
        return (
          <button
            key={ws.id}
            onClick={() => switchTo(ws.id)}
            disabled={loading || isActive}
            className={`max-w-[120px] truncate px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.15em] transition border ${
              isActive
                ? "border-accent/60 bg-accent/10 text-accent"
                : "border-white/10 text-ink-400 hover:border-white/20 hover:text-ink-200"
            }`}
          >
            {ws.name}
          </button>
        );
      })}

      {/* Add workspace */}
      {canCreate ? (
        <a
          href="/dashboard/workspaces"
          className="flex items-center justify-center border border-white/10 px-2 py-1 text-[0.65rem] text-ink-500 transition hover:border-white/20 hover:text-ink-200"
          title="Manage workspaces"
        >
          +
        </a>
      ) : (
        <a
          href="/pricing"
          className="flex items-center justify-center border border-accent/20 px-2 py-1 text-[0.65rem] text-accent/60 transition hover:border-accent/40 hover:text-accent"
          title={`Upgrade from ${tier} to add workspaces`}
        >
          +
        </a>
      )}
    </div>
  );
}
