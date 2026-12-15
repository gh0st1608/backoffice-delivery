import type { CookieOptions, Request, Response } from 'express';

const ACCESS_COOKIE = 'bo_access';
const REFRESH_COOKIE = 'bo_refresh';

const base: CookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: 'strict',
};
const accessOptions: CookieOptions = { ...base, path: '/' };
const refreshOptions: CookieOptions = { ...base, path: '/auth' };

// `expiresIn` is in seconds. The refresh cookie has no Max-Age: it ends with the browser session.
export function setSessionCookies(
  res: Response,
  tokens: { accessToken: string; refreshToken: string; expiresIn: number },
): void {
  res.cookie(ACCESS_COOKIE, tokens.accessToken, {
    ...accessOptions,
    maxAge: tokens.expiresIn * 1000,
  });
  res.cookie(REFRESH_COOKIE, tokens.refreshToken, refreshOptions);
}

export function clearSessionCookies(res: Response): void {
  res.clearCookie(ACCESS_COOKIE, accessOptions);
  res.clearCookie(REFRESH_COOKIE, refreshOptions);
}

export const readAccessToken = (req: Request) => readCookie(req, ACCESS_COOKIE);
export const readRefreshToken = (req: Request) =>
  readCookie(req, REFRESH_COOKIE);

function readCookie(req: Request, name: string): string | undefined {
  for (const part of (req.headers.cookie ?? '').split(';')) {
    const [key, ...value] = part.trim().split('=');
    if (key !== name) continue;
    try {
      return decodeURIComponent(value.join('='));
    } catch {
      return undefined; // malformed value: the same as no cookie
    }
  }
  return undefined;
}
