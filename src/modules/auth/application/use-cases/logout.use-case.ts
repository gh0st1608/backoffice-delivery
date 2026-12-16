import type { AuthGateway } from "../../domain/auth.gateway";

export class LogoutUseCase {
  constructor(private readonly auth: AuthGateway) {}

  execute() {
    return this.auth.logout();
  }
}
