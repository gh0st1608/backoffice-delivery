import { AuthGateway } from '../../domain/auth.gateway';

export class LogoutUseCase {
  constructor(private readonly auth: AuthGateway) {}

  async execute(refreshToken: string | undefined) {
    if (refreshToken) await this.auth.logout(refreshToken);
  }
}
