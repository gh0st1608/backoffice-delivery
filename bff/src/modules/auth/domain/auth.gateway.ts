import type { AdminProfile } from './admin-profile';
import type { AuthTokens } from './auth-tokens';

// Port to the auth service; infrastructure implements it.
export abstract class AuthGateway {
  abstract login(email: string, password: string): Promise<AuthTokens>;
  abstract refresh(refreshToken: string): Promise<AuthTokens>;
  abstract logout(refreshToken: string): Promise<void>;
  abstract me(accessToken: string): Promise<AdminProfile>;
}
