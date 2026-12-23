"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { LogoutUseCase } from "../../application/use-cases/logout.use-case";

export function LogoutButton({ logout }: { logout: LogoutUseCase["execute"] }) {
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);

  async function onClick() {
    setLeaving(true);
    await logout();
    router.replace("/login");
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={leaving}
      className="rounded-md border border-border px-3 py-1 text-sm hover:bg-bg focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-60"
    >
      Cerrar sesión
    </button>
  );
}
