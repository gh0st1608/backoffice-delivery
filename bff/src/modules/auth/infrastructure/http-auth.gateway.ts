import { Injectable } from '@nestjs/common';
import { ServiceUnavailableException } from '../../../shared/infrastructure/exceptions/service-unavailable.exception';
import { ServiceHttpClient } from '../../../shared/infrastructure/http/service-http-client';
import { NotAuthenticatedException } from '../domain/exceptions/not-authenticated.exception';
import { ServiceRequestFailedException } from '../../../shared/infrastructure/exceptions/service-request-failed.exception';
import type { AdminProfile } from '../domain/admin-profile';
import type { AuthTokens } from '../domain/auth-tokens';
import { AuthGateway } from '../domain/auth.gateway';
import type { TokensResponse, MeResponse } from './auth-service-responses';

@Injectable()
export class HttpAuthGateway implements AuthGateway {
  constructor(private readonly client: ServiceHttpClient) {}

  login(email: string, password: string): Promise<AuthTokens> {
    return this.requestTokens('/auth/login', {
      Auth: { authType: 'password', email, password },
    });
  }

  async refresh(refreshToken: string): Promise<AuthTokens> {
    try {
      return await this.requestTokens('/auth/refresh', {
        Auth: { refreshToken },
      });
    } catch (error) {
      // Auth answers 401 when the refresh token is expired, revoked or reused.
      if (
        error instanceof ServiceRequestFailedException &&
        error.httpStatus === 401
      ) {
        throw new NotAuthenticatedException();
      }
      throw error;
    }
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
    const { name, lastname, email, roles } = this.requireData(
      data,
      'GET /auth/me',
    ).user;
    return { name, lastname, email, roles };
  }

  private async requestTokens(path: string, body: object): Promise<AuthTokens> {
    const data = await this.client.request<TokensResponse>(
      'auth',
      'POST',
      path,
      { body },
    );
    return this.requireData(data, `POST ${path}`).Auth;
  }

  private requireData<T>(data: T | undefined, call: string): T {
    if (data === undefined) {
      throw new ServiceUnavailableException(
        'auth',
        `${call} failed: response without Data`,
      );
    }
    return data;
  }
}
