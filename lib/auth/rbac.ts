import type { Role } from './types';
import { getPermissionsForRole } from './personas';

export interface UserWithRole {
  role: Role;
  permissions?: string[];
}

/**
 * Check if user has a specific role
 */
export function hasRole(user: UserWithRole | null | undefined, role: Role): boolean {
  if (!user) return false;
  return user.role === role;
}

/**
 * Check if user has any of the specified roles
 */
export function hasAnyRole(user: UserWithRole | null | undefined, roles: Role[]): boolean {
  if (!user) return false;
  return roles.includes(user.role);
}

/**
 * Check if user has all of the specified roles (typically used for single role check)
 */
export function hasAllRoles(user: UserWithRole | null | undefined, roles: Role[]): boolean {
  if (!user) return false;
  return roles.every(role => user.role === role);
}

/**
 * Get all permissions for a user's role
 */
export function getUserPermissions(user: UserWithRole | null | undefined): string[] {
  if (!user) return [];
  return getPermissionsForRole(user.role);
}


