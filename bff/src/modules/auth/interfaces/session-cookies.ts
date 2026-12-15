import type { CookieOptions, Response } from 'express';

const ACCESS_COOKIE = 'bo_access';
const REFRESH_COOKIE = 'bo_refresh';

const base: CookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: 'strict',
};

// `expiresIn` is in seconds. The refresh cookie has no Max-Age: it ends with the browser session.
export function setSessionCookies(
  res: Response,
  tokens: { accessToken: string; refreshToken: string; expiresIn: number },
): void {
  res.cookie(ACCESS_COOKIE, tokens.accessToken, {
    ...base,
    path: '/',
    maxAge: tokens.expiresIn * 1000,
  });
  res.cookie(REFRESH_COOKIE, tokens.refreshToken, { ...base, path: '/auth' });
}
