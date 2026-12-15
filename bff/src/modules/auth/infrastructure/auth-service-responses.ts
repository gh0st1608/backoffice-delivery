// What backend-auth sends inside `Data`.
export interface LoginResponse {
  Auth: { accessToken: string; refreshToken: string; expiresIn: number };
}

export interface MeResponse {
  user: { name: string; lastname: string; email: string; roles: string };
}
