import type { AdminProfile } from "./admin-profile";
import type { LoginResult } from "./login-result";

// Port to the BFF; infrastructure implements it.
export abstract class AuthGateway {
  abstract login(email: string, password: string): Promise<LoginResult>;
  abstract logout(): Promise<void>;
  // Undefined when there is no admin session.
  abstract currentAdmin(): Promise<AdminProfile | undefined>;
}
