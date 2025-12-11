import type { Permission } from './types';

export interface UserWithPermissions {
  permissions: Permission[];
  role?: string;
}

/**
 * Check if user has a specific permission
 */
export function hasPermission(
  user: UserWithPermissions | null | undefined,
  permission: Permission
): boolean {
  if (!user || !user.permissions) return false;
  return user.permissions.includes(permission);
}

/**
 * Check if user has any of the specified permissions
 */
export function hasAnyPermission(
  user: UserWithPermissions | null | undefined,
  permissions: Permission[]
): boolean {
  if (!user || !user.permissions) return false;
  return permissions.some(permission => user.permissions.includes(permission));
}

/**
 * Check if user has all of the specified permissions
 */
export function hasAllPermissions(
  user: UserWithPermissions | null | undefined,
  permissions: Permission[]
): boolean {
  if (!user || !user.permissions) return false;
  return permissions.every(permission => user.permissions.includes(permission));
}


