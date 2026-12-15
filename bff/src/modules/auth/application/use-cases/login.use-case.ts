import { ADMIN_ROLE } from '../../domain/admin-role';
import { AuthGateway } from '../../domain/auth.gateway';
import { NotAdminException } from '../../domain/exceptions/not-admin.exception';

export class LoginUseCase {
  constructor(private readonly auth: AuthGateway) {}

  async execute(email: string, password: string) {
    const tokens = await this.auth.login(email, password);
    const profile = await this.auth.me(tokens.accessToken);
    if (profile.roles !== ADMIN_ROLE) {
      // Not an admin: the session that was just opened must not stay alive.
      await this.auth.logout(tokens.refreshToken);
      throw new NotAdminException();
    }
    return { tokens, profile };
  }
}
