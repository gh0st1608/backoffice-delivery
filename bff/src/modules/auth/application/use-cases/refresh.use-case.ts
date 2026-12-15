import { AuthGateway } from '../../domain/auth.gateway';
import { NotAuthenticatedException } from '../../domain/exceptions/not-authenticated.exception';
import { verifyAdminSession } from '../verify-admin-session';

export class RefreshUseCase {
  constructor(private readonly auth: AuthGateway) {}

  async execute(refreshToken: string | undefined) {
    if (!refreshToken) throw new NotAuthenticatedException();
    return verifyAdminSession(this.auth, await this.auth.refresh(refreshToken));
  }
}
