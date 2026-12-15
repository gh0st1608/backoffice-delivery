import type { CurrentAdminResult } from "./current-admin-result";
import type { LoginResult } from "./login-result";

// Port to the BFF; infrastructure implements it.
export abstract class AuthGateway {
  abstract login(email: string, password: string): Promise<LoginResult>;
  abstract logout(): Promise<void>;
  abstract currentAdmin(): Promise<CurrentAdminResult>;
}
