import type { AdminProfile } from "./admin-profile";

export type LoginFailure =
  | "invalid-credentials"
  | "not-admin"
  | "too-many-attempts"
  | "unavailable";

export type LoginResult =
  | { ok: true; profile: AdminProfile }
  | { ok: false; reason: LoginFailure };
