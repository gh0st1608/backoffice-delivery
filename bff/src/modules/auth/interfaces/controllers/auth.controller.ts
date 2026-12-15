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
import { GetCurrentAdminUseCase } from '../../application/use-cases/get-current-admin.use-case';
import { LoginUseCase } from '../../application/use-cases/login.use-case';
import { LogoutUseCase } from '../../application/use-cases/logout.use-case';
import { RefreshUseCase } from '../../application/use-cases/refresh.use-case';
import { LoginBody } from '../login.body';
import {
  clearSessionCookies,
  readAccessToken,
  readRefreshToken,
  setSessionCookies,
} from '../session-cookies';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly login: LoginUseCase,
    private readonly refresh: RefreshUseCase,
    private readonly logout: LogoutUseCase,
    private readonly currentAdmin: GetCurrentAdminUseCase,
  ) {}

  @Post('login')
  @HttpCode(200)
  async loginAdmin(
    @Body() body: LoginBody,
    @Res({ passthrough: true }) res: Response,
  ) {
    // Without a JSON body Express leaves `body` undefined: auth then answers the 400.
    const { tokens, profile } = await this.login.execute(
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
      const { tokens, profile } = await this.refresh.execute(
        readRefreshToken(req),
      );
      setSessionCookies(res, tokens);
      return profile;
    } catch (error) {
      clearSessionCookies(res); // any failure ends the session: it fails closed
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
      await this.logout.execute(readRefreshToken(req));
    } finally {
      clearSessionCookies(res); // even if auth fails, the browser forgets the session
    }
  }

  @Get('me')
  me(@Req() req: Request) {
    return this.currentAdmin.execute(readAccessToken(req));
  }
}
