'use client';

import { useSession } from 'next-auth/react';
import { ProtectedComponent } from '@/components/ProtectedComponent';
import { PermissionButton } from '@/components/PermissionButton';

export default function EditorPage() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Editor Dashboard
        </h1>

        <ProtectedComponent role={['admin', 'editor']} fallback={<div>Access Denied</div>}>
          <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Content Editor
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              This page is accessible to editors and administrators. Use the tools below to manage
              content.
            </p>

            <div className="space-y-4">
              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                  Sample Article
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  This is a sample article that can be edited by users with write permissions.
                </p>
                <div className="flex space-x-3">
                  <PermissionButton
                    permission="write:content"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Edit
                  </PermissionButton>
                  <PermissionButton
                    permission="approve:content"
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Approve
                  </PermissionButton>
                  <PermissionButton
                    permission="delete:content"
                    className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Delete
                  </PermissionButton>
                </div>
              </div>

              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                  Draft Article
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  This is a draft article pending approval.
                </p>
                <div className="flex space-x-3">
                  <PermissionButton
                    permission="write:content"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Edit
                  </PermissionButton>
                  <PermissionButton
                    permission="approve:content"
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Approve
                  </PermissionButton>
                </div>
              </div>
            </div>
          </div>

          {/* Admin-only section */}
          <ProtectedComponent role="admin">
            <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-purple-900 dark:text-purple-200 mb-4">
                Admin-Only Section
              </h2>
              <p className="text-purple-800 dark:text-purple-300 mb-4">
                This section is only visible to administrators, even on the editor page.
              </p>
              <PermissionButton
                permission="manage:users"
                className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
              >
                Manage Users
              </PermissionButton>
            </div>
          </ProtectedComponent>

          {/* Current User Info */}
          {session?.user && (
            <div className="mt-6 bg-white dark:bg-gray-800 shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Your Permissions
              </h2>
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
          )}
        </ProtectedComponent>
      </div>
    </div>
  );
}


