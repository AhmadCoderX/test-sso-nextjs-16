import type { Role, Permission } from './types';

// Role to permissions mapping
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  admin: [
    'read:content',
    'write:content',
    'delete:content',
    'manage:users',
    'view:analytics',
    'manage:settings',
    'approve:content',
  ],
  editor: [
    'read:content',
    'write:content',
    'approve:content',
  ],
  viewer: [
    'read:content',
  ],
};

// Email to role mapping (persona map)
// Add your real email addresses here to assign roles
// You can add multiple emails to the same role
export const PERSONA_MAP: Record<string, Role> = {
  // Demo personas (for testing)
  'admin@example.com': 'admin',
  'editor@example.com': 'editor',
  'viewer@example.com': 'viewer',
  
  // Add your real email addresses here:
  'heyahmadhassan@gmail.com': 'admin',
  'itzahmadhasan@gmail.com': 'editor',
  // 'team-member@company.com': 'viewer',
};

/**
 * Get role for a given email address
 * Defaults to 'viewer' for unknown emails
 */
export function getRoleForEmail(email: string): Role {
  return PERSONA_MAP[email.toLowerCase()] || 'viewer';
}

/**
 * Get permissions for a given role
 */
export function getPermissionsForRole(role: Role): Permission[] {
  return ROLE_PERMISSIONS[role];
}


