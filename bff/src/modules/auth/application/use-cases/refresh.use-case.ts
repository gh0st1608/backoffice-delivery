import { ADMIN_ROLE } from '../../domain/admin-role';
import { AuthGateway } from '../../domain/auth.gateway';
import { NotAdminException } from '../../domain/exceptions/not-admin.exception';
import { NotAuthenticatedException } from '../../domain/exceptions/not-authenticated.exception';

export class RefreshUseCase {
  constructor(private readonly auth: AuthGateway) {}

  async execute(refreshToken: string | undefined) {
    if (!refreshToken) throw new NotAuthenticatedException();
    const tokens = await this.auth.refresh(refreshToken);
    const profile = await this.auth.me(tokens.accessToken);
    // The cookie is client-made: the role is checked again, not only at login.
    if (profile.roles !== ADMIN_ROLE) {
      await this.auth.logout(tokens.refreshToken);
      throw new NotAdminException();
    }
    return { tokens, profile };
  }
}
