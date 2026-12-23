import type { AuthGateway } from "../../domain/auth.gateway";

export class LoginUseCase {
  constructor(private readonly auth: AuthGateway) {}

  execute(email: string, password: string) {
    return this.auth.login(email, password);
  }
}
