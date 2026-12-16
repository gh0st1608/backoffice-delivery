import type { AuthTokens } from '../domain/auth-tokens';
import { AuthGateway } from '../domain/auth.gateway';
import { isAdmin } from '../domain/admin-role';
import { NotAdminException } from '../domain/exceptions/not-admin.exception';

// Runs after login and after refresh: the session cookie is client-made, so the role
// is checked every time tokens are issued, not only at login.
export async function verifyAdminSession(
  auth: AuthGateway,
  tokens: AuthTokens,
) {
  const profile = await auth.me(tokens.accessToken);
  if (!isAdmin(profile)) {
    // Not an admin: the session that was just opened must not stay alive.
    await auth.logout(tokens.refreshToken);
    throw new NotAdminException();
  }
  return { tokens, profile };
}
