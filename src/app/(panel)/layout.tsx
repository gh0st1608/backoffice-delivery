"use client";

import { getCurrentAdminUseCase, logoutUseCase } from "@/di/auth";
import { LogoutButton, SessionGuard } from "@/modules/auth";
import { AppShell } from "@/shared/ui/app-shell";

// Defined outside the component so the guard's effect does not run again on every render.
const getCurrentAdmin = () => getCurrentAdminUseCase.execute();
const logout = () => logoutUseCase.execute();

export default function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionGuard getCurrentAdmin={getCurrentAdmin}>
      <AppShell headerAction={<LogoutButton logout={logout} />}>
        {children}
      </AppShell>
    </SessionGuard>
  );
}
