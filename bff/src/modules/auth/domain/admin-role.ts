import type { AdminProfile } from './admin-profile';

// `roles` is a single string; admins are created by hand in the auth database.
export const ADMIN_ROLE = 'admin';

export const isAdmin = (profile: AdminProfile) => profile.roles === ADMIN_ROLE;
