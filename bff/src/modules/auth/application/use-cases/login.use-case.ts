import { AuthGateway } from '../../domain/auth.gateway';
import { verifyAdminSession } from '../verify-admin-session';

export class LoginUseCase {
  constructor(private readonly auth: AuthGateway) {}

  async execute(email: string, password: string) {
    return verifyAdminSession(
      this.auth,
      await this.auth.login(email, password),
    );
  }
}
