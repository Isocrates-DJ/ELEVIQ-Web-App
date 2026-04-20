"use client";

import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();
  async function onLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }
  return (
    <button
      onClick={onLogout}
      className="text-sm text-ink-300 transition hover:text-ink-50"
    >
      Log out
    </button>
  );
}
