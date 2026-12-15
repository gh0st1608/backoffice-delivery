import type { AdminProfile } from "../domain/admin-profile";
import type { AuthGateway } from "../domain/auth.gateway";
import type { LoginResult } from "../domain/login-result";
import { LOGIN_FAILURE_BY_STATUS } from "./login-failure-by-status";

export class HttpAuthGateway implements AuthGateway {
  constructor(private readonly bffUrl: string) {}

  async login(email: string, password: string): Promise<LoginResult> {
    try {
      const response = await fetch(`${this.bffUrl}/auth/login`, {
        method: "POST",
        credentials: "include",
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
}
