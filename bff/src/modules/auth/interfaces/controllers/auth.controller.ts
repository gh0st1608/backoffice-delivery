import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { isSessionRejected } from '../../application/is-session-rejected';
import { GetCurrentAdminUseCase } from '../../application/use-cases/get-current-admin.use-case';
import { LoginUseCase } from '../../application/use-cases/login.use-case';
import { LogoutUseCase } from '../../application/use-cases/logout.use-case';
import { RefreshUseCase } from '../../application/use-cases/refresh.use-case';
import {
  clearSessionCookies,
  readAccessToken,
  readRefreshToken,
  setSessionCookies,
} from '../session-cookies';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly refreshUseCase: RefreshUseCase,
    private readonly logoutUseCase: LogoutUseCase,
    private readonly getCurrentAdminUseCase: GetCurrentAdminUseCase,
  ) {}

  @Post('login')
  @HttpCode(200)
  async loginAdmin(
    @Body() body: { email: string; password: string },
    @Res({ passthrough: true }) res: Response,
  ) {
    // Without a JSON body Express leaves `body` undefined: auth then answers the 400.
    const { tokens, profile } = await this.loginUseCase.execute(
      body?.email,
      body?.password,
    );
    setSessionCookies(res, tokens);
    return profile;
  }

  @Post('refresh')
  @HttpCode(200)
  async refreshSession(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    try {
      const { tokens, profile } = await this.refreshUseCase.execute(
        readRefreshToken(req),
      );
      setSessionCookies(res, tokens);
      return profile;
    } catch (error) {
      if (isSessionRejected(error)) clearSessionCookies(res);
      throw error;
    }
  }

  @Post('logout')
  @HttpCode(204)
  async logoutSession(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    try {
      await this.logoutUseCase.execute(readRefreshToken(req));
    } finally {
      clearSessionCookies(res); // even if auth fails, the browser forgets the session
    }
  }

  @Get('me')
  me(@Req() req: Request) {
    return this.getCurrentAdminUseCase.execute(readAccessToken(req));
  }
}
