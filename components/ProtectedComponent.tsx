'use client';

import { useSession } from 'next-auth/react';
import { ReactNode } from 'react';
import { hasRole } from '@/lib/auth/rbac';
import { hasPermission } from '@/lib/auth/pbac';
import type { Role, Permission } from '@/lib/auth/types';

interface ProtectedComponentProps {
  children: ReactNode;
  role?: Role | Role[];
  permission?: Permission | Permission[];
  fallback?: ReactNode;
  requireAll?: boolean; // If true, requires all roles/permissions; if false, requires any
}

export function ProtectedComponent({
  children,
  role,
  permission,
  fallback = null,
  requireAll = false,
}: ProtectedComponentProps) {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return <div className="animate-pulse">Loading...</div>;
  }

  if (!session?.user) {
    return <>{fallback}</>;
  }

  let hasAccess = true;

  // Check role-based access
  if (role) {
    if (Array.isArray(role)) {
      hasAccess = requireAll
        ? role.every(r => hasRole(session.user, r))
        : role.some(r => hasRole(session.user, r));
    } else {
      hasAccess = hasRole(session.user, role);
    }
  }

  // Check permission-based access
  if (permission && hasAccess) {
    if (Array.isArray(permission)) {
      hasAccess = requireAll
        ? permission.every(p => hasPermission(session.user, p))
        : permission.some(p => hasPermission(session.user, p));
    } else {
      hasAccess = hasPermission(session.user, permission);
    }
  }

  return hasAccess ? <>{children}</> : <>{fallback}</>;
}


