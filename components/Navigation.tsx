'use client';

import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { hasRole } from '@/lib/auth/rbac';
import { hasPermission } from '@/lib/auth/pbac';
import type { Role, Permission } from '@/lib/auth/types';

interface NavItem {
  label: string;
  href: string;
  role?: Role | Role[];
  permission?: Permission | Permission[];
  requireAll?: boolean;
}

const navItems: NavItem[] = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'Profile',
    href: '/profile',
    permission: 'read:content', // All authenticated users have this
  },
  {
    label: 'Editor',
    href: '/editor',
    role: ['admin', 'editor'],
  },
  {
    label: 'Admin',
    href: '/admin',
    role: 'admin',
  },
];

export function Navigation() {
  const { data: session, status } = useSession();
  const pathname = usePathname();

  const isItemVisible = (item: NavItem): boolean => {
    if (!session?.user) {
      // Show only public items when not authenticated
      return !item.role && !item.permission;
    }

    // Check role requirement
    if (item.role) {
      if (Array.isArray(item.role)) {
        const hasAnyRole = item.role.some(role => hasRole(session.user, role));
        if (!hasAnyRole) return false;
      } else {
        if (!hasRole(session.user, item.role)) return false;
      }
    }

    // Check permission requirement
    if (item.permission) {
      if (Array.isArray(item.permission)) {
        const hasAnyPermission = item.permission.some(perm =>
          hasPermission(session.user, perm)
        );
        if (!hasAnyPermission) return false;
      } else {
        if (!hasPermission(session.user, item.permission)) return false;
      }
    }

    return true;
  };

  return (
    <nav className="border-b border-gray-200 bg-white dark:bg-gray-900 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="text-xl font-bold text-gray-900 dark:text-white">
                SSO App
              </Link>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              {navItems
                .filter(isItemVisible)
                .map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                      pathname === item.href
                        ? 'border-blue-500 text-gray-900 dark:text-white'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
            </div>
          </div>
          <div className="flex items-center">
            {status === 'loading' ? (
              <div className="text-sm text-gray-500 dark:text-gray-400">Loading...</div>
            ) : session?.user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {session.user.name} ({session.user.role})
                </span>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}


