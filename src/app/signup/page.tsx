"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const formData = new FormData(e.currentTarget);
    const payload = {
      name: (formData.get("name") as string) || undefined,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    };
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({ error: "Something went wrong." }));
      setError(data.error ?? "Something went wrong.");
      setLoading(false);
      return;
    }
    router.push("/onboarding");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <div className="rounded-2xl border border-white/10 bg-ink-900 p-8 shadow-glow">
          <h1 className="text-2xl font-semibold tracking-tight text-ink-50">Create your account</h1>
          <p className="mt-1 text-sm text-ink-300">
            Start free — 5 messages included. Upgrade to Pro anytime.
          </p>

          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            <Field label="Your name (optional)">
              <input
                name="name"
                type="text"
                autoComplete="name"
                className="w-full rounded-md border border-white/10 bg-ink-800 px-3 py-2.5 text-ink-50 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
              />
            </Field>
            <Field label="Email">
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                className="w-full rounded-md border border-white/10 bg-ink-800 px-3 py-2.5 text-ink-50 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
              />
            </Field>
            <Field label="Password (min 8 characters)">
              <input
                name="password"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                className="w-full rounded-md border border-white/10 bg-ink-800 px-3 py-2.5 text-ink-50 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
              />
            </Field>

            {error && (
              <div className="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-accent py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-accent-soft disabled:opacity-60"
            >
              {loading ? "Creating account…" : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-ink-300">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-accent hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-200">{label}</span>
      {children}
    </label>
  );
}
