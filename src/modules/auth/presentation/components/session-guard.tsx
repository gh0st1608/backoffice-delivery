"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import type { GetCurrentAdminUseCase } from "../../application/use-cases/get-current-admin.use-case";

// Shows nothing until the BFF confirms an admin session; without one it goes to the login.
export function SessionGuard({
  getCurrentAdmin,
  children,
}: {
  getCurrentAdmin: GetCurrentAdminUseCase["execute"];
  children: ReactNode;
}) {
  const router = useRouter();
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    getCurrentAdmin().then((admin) =>
      admin ? setConfirmed(true) : router.replace("/login"),
    );
  }, [getCurrentAdmin, router]);

  return confirmed ? children : null;
}
