import type { LoginResult } from "./login-result";

// Port to the BFF; infrastructure implements it.
export abstract class AuthGateway {
  abstract login(email: string, password: string): Promise<LoginResult>;
}
