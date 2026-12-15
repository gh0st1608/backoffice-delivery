import { ADMIN_ROLE } from '../../domain/admin-role';
import { AuthGateway } from '../../domain/auth.gateway';
import { NotAdminException } from '../../domain/exceptions/not-admin.exception';
import { NotAuthenticatedException } from '../../domain/exceptions/not-authenticated.exception';

export class GetCurrentAdminUseCase {
  constructor(private readonly auth: AuthGateway) {}

  async execute(accessToken: string | undefined) {
    if (!accessToken) throw new NotAuthenticatedException();
    const profile = await this.auth.me(accessToken);
    if (profile.roles !== ADMIN_ROLE) throw new NotAdminException();
    return profile;
  }
}
