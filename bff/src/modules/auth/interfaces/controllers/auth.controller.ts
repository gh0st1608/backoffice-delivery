import { Body, Controller, HttpCode, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { LoginUseCase } from '../../application/use-cases/login.use-case';
import { LoginBody } from '../login.body';
import { setSessionCookies } from '../session-cookies';

@Controller('auth')
export class AuthController {
  constructor(private readonly login: LoginUseCase) {}

  @Post('login')
  @HttpCode(200)
  async loginAdmin(
    @Body() body: LoginBody,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { tokens, profile } = await this.login.execute(
      body.email,
      body.password,
    );
    setSessionCookies(res, tokens);
    return profile;
  }
}
