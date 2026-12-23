import type { AuthGateway } from "../../domain/auth.gateway";

export class GetCurrentAdminUseCase {
  constructor(private readonly auth: AuthGateway) {}

  execute() {
    return this.auth.currentAdmin();
  }
}
