import { Injectable } from '@nestjs/common';
import { ServiceUnavailableException } from '../../../shared/infrastructure/exceptions/service-unavailable.exception';
import { ServiceHttpClient } from '../../../shared/infrastructure/http/service-http-client';
import type { AdminProfile } from '../domain/admin-profile';
import type { AuthTokens } from '../domain/auth-tokens';
import { AuthGateway } from '../domain/auth.gateway';
import type { LoginResponse, MeResponse } from './auth-service-responses';

@Injectable()
export class HttpAuthGateway implements AuthGateway {
  constructor(private readonly client: ServiceHttpClient) {}

  login(email: string, password: string): Promise<AuthTokens> {
    return this.tokens('/auth/login', {
      Auth: { authType: 'password', email, password },
    });
  }

  refresh(refreshToken: string): Promise<AuthTokens> {
    return this.tokens('/auth/refresh', { Auth: { refreshToken } });
  }

  async logout(refreshToken: string): Promise<void> {
    await this.client.request('auth', 'POST', '/auth/logout', {
      body: { Auth: { refreshToken } },
    });
  }

  async me(accessToken: string): Promise<AdminProfile> {
    const data = await this.client.request<MeResponse>(
      'auth',
      'GET',
      '/auth/me',
      { accessToken },
    );
    const { name, lastname, email, roles } = this.required(
      data,
      'GET /auth/me',
    ).user;
    return { name, lastname, email, roles };
  }

  private async tokens(path: string, body: object): Promise<AuthTokens> {
    const data = await this.client.request<LoginResponse>(
      'auth',
      'POST',
      path,
      { body },
    );
    const { accessToken, refreshToken, expiresIn } = this.required(
      data,
      `POST ${path}`,
    ).Auth;
    return { accessToken, refreshToken, expiresIn };
  }

  private required<T>(data: T | undefined, call: string): T {
    if (data === undefined) {
      throw new ServiceUnavailableException(
        'auth',
        `${call} failed: response without Data`,
      );
    }
    return data;
  }
}
