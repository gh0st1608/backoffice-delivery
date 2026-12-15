import type { BffClient } from "@/shared/infrastructure/bff-client";
import type { AdminProfile } from "../domain/admin-profile";
import type { AuthGateway } from "../domain/auth.gateway";
import type { CurrentAdminResult } from "../domain/current-admin-result";
import type { LoginResult } from "../domain/login-result";
import { LOGIN_FAILURE_BY_STATUS } from "./login-failure-by-status";

export class HttpAuthGateway implements AuthGateway {
  constructor(private readonly bff: BffClient) {}

  async login(email: string, password: string): Promise<LoginResult> {
    try {
      const response = await this.bff.request("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (response.ok) {
        return { ok: true, profile: (await response.json()) as AdminProfile };
      }
      return {
        ok: false,
        reason: LOGIN_FAILURE_BY_STATUS[response.status] ?? "unavailable",
      };
    } catch {
      // No network, or a body that is not JSON.
      return { ok: false, reason: "unavailable" };
    }
  }

  async logout(): Promise<void> {
    try {
      await this.bff.request("/auth/logout", { method: "POST" });
    } catch {
      // The BFF clears the cookies even when auth fails; leaving must not depend on the network.
    }
  }

  async currentAdmin(): Promise<CurrentAdminResult> {
    try {
      const response = await this.bff.request("/auth/me");
      if (response.ok) {
        return {
          status: "signed-in",
          profile: (await response.json()) as AdminProfile,
        };
      }
      // 401: no session. 403: a session that is not an admin's. Anything else is the service failing.
      const signedOut = response.status === 401 || response.status === 403;
      return { status: signedOut ? "signed-out" : "unavailable" };
    } catch {
      return { status: "unavailable" };
    }
  }
}
