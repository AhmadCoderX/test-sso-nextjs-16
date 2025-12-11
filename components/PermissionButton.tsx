'use client';

import { useSession } from 'next-auth/react';
import { ReactNode, ButtonHTMLAttributes } from 'react';
import { hasPermission } from '@/lib/auth/pbac';
import type { Permission } from '@/lib/auth/types';

interface PermissionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  permission: Permission | Permission[];
  children: ReactNode;
  hideWhenDisabled?: boolean;
  requireAll?: boolean; // If true, requires all permissions; if false, requires any
}

export function PermissionButton({
  permission,
  children,
  hideWhenDisabled = false,
  requireAll = false,
  ...buttonProps
}: PermissionButtonProps) {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return null;
  }

  if (!session?.user) {
    return hideWhenDisabled ? null : (
      <button {...buttonProps} disabled>
        {children}
      </button>
    );
  }

  let hasAccess = false;

  if (Array.isArray(permission)) {
    hasAccess = requireAll
      ? permission.every(p => hasPermission(session.user, p))
      : permission.some(p => hasPermission(session.user, p));
  } else {
    hasAccess = hasPermission(session.user, permission);
  }

  if (!hasAccess && hideWhenDisabled) {
    return null;
  }

  return (
    <button {...buttonProps} disabled={!hasAccess || buttonProps.disabled}>
      {children}
    </button>
  );
}


