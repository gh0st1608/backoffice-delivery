import { Module } from '@nestjs/common';
import { LoginUseCase } from './application/use-cases/login.use-case';
import { AuthGateway } from './domain/auth.gateway';
import { HttpAuthGateway } from './infrastructure/http-auth.gateway';
import { AuthController } from './interfaces/controllers/auth.controller';

@Module({
  controllers: [AuthController],
  providers: [
    { provide: AuthGateway, useClass: HttpAuthGateway },
    {
      provide: LoginUseCase,
      useFactory: (auth: AuthGateway) => new LoginUseCase(auth),
      inject: [AuthGateway],
    },
  ],
})
export class AuthModule {}
