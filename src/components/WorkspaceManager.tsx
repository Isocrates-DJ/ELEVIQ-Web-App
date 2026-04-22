"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Workspace = {
  id: string;
  name: string;
  description: string | null;
  _count: { conversations: number; decisions: number };
};

type Props = {
  workspaces: Workspace[];
  activeWorkspaceId: string | null;
  canCreate: boolean;
  limit: number;
};

export function WorkspaceManager({ workspaces, activeWorkspaceId, canCreate, limit }: Props) {
  const router = useRouter();
  const [creating, setCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function create() {
    if (!name.trim()) return;
    setLoading(true);
    setError(null);
    const res = await fetch("/api/workspaces", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), description: description.trim() || undefined }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Failed to create workspace");
    } else {
      setCreating(false);
      setName("");
      setDescription("");
      router.refresh();
    }
    setLoading(false);
  }

  async function save(id: string) {
    if (!name.trim()) return;
    setLoading(true);
    setError(null);
    const res = await fetch(`/api/workspaces/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), description: description.trim() || null }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Failed to save");
    } else {
      setEditingId(null);
      router.refresh();
    }
    setLoading(false);
  }

  async function remove(id: string) {
    if (!confirm("Delete this workspace? Conversations and decisions will remain but won't be linked to it.")) return;
    setLoading(true);
    await fetch(`/api/workspaces/${id}`, { method: "DELETE" });
    if (activeWorkspaceId === id) {
      await fetch("/api/workspaces/switch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workspaceId: null }),
      });
    }
    router.refresh();
    setLoading(false);
  }

  async function activate(id: string | null) {
    setLoading(true);
    await fetch("/api/workspaces/switch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workspaceId: id }),
    });
    router.refresh();
    setLoading(false);
  }

  function startEdit(ws: Workspace) {
    setEditingId(ws.id);
    setName(ws.name);
    setDescription(ws.description ?? "");
    setError(null);
  }

  return (
    <div className="space-y-px bg-white/5">
      {/* Personal context row */}
      <div className="flex items-center justify-between bg-ink-950 px-5 py-4">
        <div className="flex items-center gap-3">
          <div
            className={`h-1.5 w-1.5 rounded-full ${!activeWorkspaceId ? "bg-accent" : "bg-white/20"}`}
          />
          <div>
            <div className="text-sm font-medium text-ink-50">Personal</div>
            <div className="text-xs text-ink-400">Your default business profile</div>
          </div>
        </div>
        {activeWorkspaceId && (
          <button
            onClick={() => activate(null)}
            disabled={loading}
            className="text-[0.65rem] font-medium uppercase tracking-[0.15em] text-ink-400 transition hover:text-accent"
          >
            Activate
          </button>
        )}
        {!activeWorkspaceId && (
          <span className="text-[0.65rem] font-medium uppercase tracking-[0.15em] text-accent">
            Active
          </span>
        )}
      </div>

      {/* Workspace rows */}
      {workspaces.map((ws) => {
        const isActive = activeWorkspaceId === ws.id;
        const isEditing = editingId === ws.id;
        return (
          <div key={ws.id} className="bg-ink-950 px-5 py-4">
            {isEditing ? (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    autoFocus
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Workspace name"
                    maxLength={60}
                    className="flex-1 border border-white/10 bg-ink-900 px-3 py-2 text-sm text-ink-50 outline-none focus:border-accent/60"
                  />
                  <input
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Short description (optional)"
                    maxLength={200}
                    className="flex-1 border border-white/10 bg-ink-900 px-3 py-2 text-sm text-ink-50 outline-none focus:border-accent/60"
                  />
                </div>
                {error && <p className="text-xs text-red-400">{error}</p>}
                <div className="flex gap-2">
                  <button
                    onClick={() => save(ws.id)}
                    disabled={loading || !name.trim()}
                    className="bg-accent px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink-950 transition hover:bg-accent-soft disabled:opacity-50"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="border border-white/10 px-4 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-ink-300 transition hover:border-white/30"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-accent" : "bg-white/20"}`}
                  />
                  <div>
                    <div className="text-sm font-medium text-ink-50">{ws.name}</div>
                    {ws.description && (
                      <div className="text-xs text-ink-400">{ws.description}</div>
                    )}
                    <div className="mt-0.5 text-[0.65rem] text-ink-500">
                      {ws._count.conversations} conversation{ws._count.conversations !== 1 ? "s" : ""} · {ws._count.decisions} decision{ws._count.decisions !== 1 ? "s" : ""}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.15em]">
                  {isActive ? (
                    <span className="text-accent">Active</span>
                  ) : (
                    <button
                      onClick={() => activate(ws.id)}
                      disabled={loading}
                      className="text-ink-400 transition hover:text-accent"
                    >
                      Activate
                    </button>
                  )}
                  <button
                    onClick={() => startEdit(ws)}
                    className="text-ink-400 transition hover:text-ink-200"
                  >
                    Edit
                  </button>
                  <a
                    href={`/dashboard/workspaces/${ws.id}/profile`}
                    className="text-ink-400 transition hover:text-ink-200"
                  >
                    Profile
                  </a>
                  <button
                    onClick={() => remove(ws.id)}
                    disabled={loading}
                    className="text-ink-500 transition hover:text-red-400"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Create form */}
      {creating ? (
        <div className="bg-ink-950 px-5 py-4 space-y-3">
          <div className="flex gap-2">
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Workspace name (e.g. Client: TechCo)"
              maxLength={60}
              className="flex-1 border border-white/10 bg-ink-900 px-3 py-2 text-sm text-ink-50 outline-none focus:border-accent/60"
            />
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description (optional)"
              maxLength={200}
              className="flex-1 border border-white/10 bg-ink-900 px-3 py-2 text-sm text-ink-50 outline-none focus:border-accent/60"
            />
          </div>
          {error && <p className="text-xs text-red-400">{error}</p>}
          <div className="flex gap-2">
            <button
              onClick={create}
              disabled={loading || !name.trim()}
              className="bg-accent px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink-950 transition hover:bg-accent-soft disabled:opacity-50"
            >
              Create workspace
            </button>
            <button
              onClick={() => { setCreating(false); setName(""); setDescription(""); setError(null); }}
              className="border border-white/10 px-4 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-ink-300 transition hover:border-white/30"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : canCreate ? (
        <button
          onClick={() => { setCreating(true); setName(""); setDescription(""); }}
          className="flex w-full items-center gap-2 bg-ink-950 px-5 py-4 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink-400 transition hover:bg-ink-900/70 hover:text-accent"
        >
          <span aria-hidden className="h-px flex-1 bg-white/5" />
          + New workspace ({workspaces.length}/{limit} used)
          <span aria-hidden className="h-px flex-1 bg-white/5" />
        </button>
      ) : (
        <div className="bg-ink-950 px-5 py-4 text-center text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink-500">
          Limit reached ({workspaces.length}/{limit}) ·{" "}
          <a href="/pricing" className="text-accent transition hover:text-accent-soft">
            Upgrade for more →
          </a>
        </div>
      )}
    </div>
  );
}
