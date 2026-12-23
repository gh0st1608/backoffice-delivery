import { Module } from '@nestjs/common';
import { GetCurrentAdminUseCase } from './application/use-cases/get-current-admin.use-case';
import { LoginUseCase } from './application/use-cases/login.use-case';
import { LogoutUseCase } from './application/use-cases/logout.use-case';
import { RefreshUseCase } from './application/use-cases/refresh.use-case';
import { AuthGateway } from './domain/auth.gateway';
import { HttpAuthGateway } from './infrastructure/http-auth.gateway';
import { AuthController } from './interfaces/controllers/auth.controller';

const provideUseCase = <T>(UseCase: new (auth: AuthGateway) => T) => ({
  provide: UseCase,
  useFactory: (auth: AuthGateway) => new UseCase(auth),
  inject: [AuthGateway],
});

@Module({
  controllers: [AuthController],
  providers: [
    { provide: AuthGateway, useClass: HttpAuthGateway },
    provideUseCase(LoginUseCase),
    provideUseCase(RefreshUseCase),
    provideUseCase(LogoutUseCase),
    provideUseCase(GetCurrentAdminUseCase),
  ],
})
export class AuthModule {}
