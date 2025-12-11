export type Role = 'admin' | 'editor' | 'viewer';

export type Permission =
  | 'read:content'
  | 'write:content'
  | 'delete:content'
  | 'manage:users'
  | 'view:analytics'
  | 'manage:settings'
  | 'approve:content';

export interface UserPermissions {
  role: Role;
  permissions: Permission[];
}

export interface UserSession {
  user: {
    email: string;
    name: string;
    role: Role;
    permissions: Permission[];
  };
}


