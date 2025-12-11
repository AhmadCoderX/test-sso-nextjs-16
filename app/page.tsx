'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { ProtectedComponent } from '@/components/ProtectedComponent';
import { PermissionButton } from '@/components/PermissionButton';

export default function Home() {
  const { data: session, status } = useSession();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
            SSO Authentication & Authorization Demo
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 dark:text-gray-400 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Demonstrating RBAC and PBAC with NextAuth, Google, and GitHub SSO
          </p>
        </div>

        {status === 'loading' ? (
          <div className="text-center">
            <div className="text-lg text-gray-600 dark:text-gray-400">Loading session...</div>
          </div>
        ) : !session?.user ? (
          <div className="text-center">
            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-8 max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Welcome! Please sign in
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Sign in with Google or GitHub to explore the authorization system.
              </p>
              <Link
                href="/login"
                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium"
              >
                Sign In
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Welcome Section */}
            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Welcome, {session.user.name}!
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                You are signed in as <strong>{session.user.email}</strong> with the role of{' '}
                <strong>{session.user.role}</strong>.
              </p>
              <div className="flex flex-wrap gap-2">
                {session.user.permissions.map((permission) => (
                  <span
                    key={permission}
                    className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                  >
                    {permission}
                  </span>
                ))}
              </div>
            </div>

            {/* Role-Based Content Demonstration */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Admin-Only Content */}
              <ProtectedComponent role="admin">
                <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-200 mb-2">
                    🔐 Admin Section
                  </h3>
                  <p className="text-sm text-purple-800 dark:text-purple-300 mb-4">
                    This section is only visible to administrators.
                  </p>
                  <Link
                    href="/admin"
                    className="text-sm text-purple-700 dark:text-purple-300 hover:underline"
                  >
                    Go to Admin Dashboard →
                  </Link>
                </div>
              </ProtectedComponent>

              {/* Editor/Admin Content */}
              <ProtectedComponent role={['admin', 'editor']}>
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-200 mb-2">
                    ✏️ Editor Section
                  </h3>
                  <p className="text-sm text-blue-800 dark:text-blue-300 mb-4">
                    This section is visible to editors and administrators.
                  </p>
                  <Link
                    href="/editor"
                    className="text-sm text-blue-700 dark:text-blue-300 hover:underline"
                  >
                    Go to Editor Dashboard →
                  </Link>
                </div>
              </ProtectedComponent>

              {/* Viewer Content */}
              <ProtectedComponent role="viewer">
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-green-900 dark:text-green-200 mb-2">
                    👁️ Viewer Section
                  </h3>
                  <p className="text-sm text-green-800 dark:text-green-300 mb-4">
                    This section is visible to all authenticated users.
                  </p>
                  <Link
                    href="/profile"
                    className="text-sm text-green-700 dark:text-green-300 hover:underline"
                  >
                    View Profile →
                  </Link>
                </div>
              </ProtectedComponent>
            </div>

            {/* Permission-Based Button Demonstration */}
            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Permission-Based Actions
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                These buttons are enabled or disabled based on your permissions:
              </p>
              <div className="flex flex-wrap gap-4">
                <PermissionButton
                  permission="read:content"
                  className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Read Content (All Users)
                </PermissionButton>
                <PermissionButton
                  permission="write:content"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Write Content
                </PermissionButton>
                <PermissionButton
                  permission="delete:content"
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Delete Content
                </PermissionButton>
                <PermissionButton
                  permission="manage:users"
                  className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Manage Users
                </PermissionButton>
                <PermissionButton
                  permission="view:analytics"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  View Analytics
                </PermissionButton>
                <PermissionButton
                  permission="approve:content"
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Approve Content
                </PermissionButton>
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Quick Links
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Link
                  href="/profile"
                  className="block p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  <div className="font-medium text-gray-900 dark:text-white">Profile</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">View your profile</div>
                </Link>
                <ProtectedComponent role={['admin', 'editor']}>
                  <Link
                    href="/editor"
                    className="block p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                  >
                    <div className="font-medium text-gray-900 dark:text-white">Editor</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      Content editor dashboard
                    </div>
                  </Link>
                </ProtectedComponent>
                <ProtectedComponent role="admin">
                  <Link
                    href="/admin"
                    className="block p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                  >
                    <div className="font-medium text-gray-900 dark:text-white">Admin</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      Admin dashboard
                    </div>
                  </Link>
                </ProtectedComponent>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
