import type { LoginFailure } from "../domain/login-result";

// What the BFF answers when the login is refused; any other status means the service failed.
export const LOGIN_FAILURE_BY_STATUS: Record<number, LoginFailure> = {
  400: "invalid-credentials",
  403: "not-admin",
  429: "too-many-attempts",
};
