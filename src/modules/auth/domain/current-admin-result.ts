import type { AdminProfile } from "./admin-profile";

export type CurrentAdminResult =
  | { status: "signed-in"; profile: AdminProfile }
  | { status: "signed-out" }
  | { status: "unavailable" };
