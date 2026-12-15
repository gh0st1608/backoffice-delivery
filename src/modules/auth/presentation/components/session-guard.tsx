"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import type { GetCurrentAdminUseCase } from "../../application/use-cases/get-current-admin.use-case";
import { UNAVAILABLE_MESSAGE } from "./auth-messages";
import { LoadingSpinner } from "./loading-spinner";

type State = "checking" | "confirmed" | "unavailable";

// Shows the panel only once the BFF confirms an admin session. Without one it goes to the login;
// if the service is down it says so, because the session may still be valid.
export function SessionGuard({
  getCurrentAdmin,
  children,
}: {
  getCurrentAdmin: GetCurrentAdminUseCase["execute"];
  children: ReactNode;
}) {
  const router = useRouter();
  const [state, setState] = useState<State>("checking");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    getCurrentAdmin().then((result) => {
      if (result.status === "signed-out") router.replace("/login");
      else setState(result.status === "signed-in" ? "confirmed" : "unavailable");
    });
  }, [getCurrentAdmin, router, attempt]);

  if (state === "confirmed") return children;
  if (state === "checking") return <LoadingSpinner />;
  return (
    <div
      role="alert"
      className="flex flex-1 flex-col items-center justify-center gap-3"
    >
      <p>{UNAVAILABLE_MESSAGE}</p>
      <button
        type="button"
        onClick={() => {
          setState("checking");
          setAttempt((current) => current + 1);
        }}
        className="rounded-md bg-accent px-3 py-2 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Reintentar
      </button>
    </div>
  );
}
