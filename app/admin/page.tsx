'use client';

import { useSession } from 'next-auth/react';
import { ProtectedComponent } from '@/components/ProtectedComponent';
import { PermissionButton } from '@/components/PermissionButton';

export default function AdminPage() {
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
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Admin Dashboard
        </h1>

        <ProtectedComponent role="admin" fallback={<div>Access Denied</div>}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Analytics Widget - Admin Only */}
            <ProtectedComponent permission="view:analytics">
              <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Analytics Overview
                </h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Users</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">1,234</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Active Sessions</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">567</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Page Views</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">8,901</p>
                  </div>
                </div>
              </div>
            </ProtectedComponent>

            {/* User Management - Admin Only */}
            <ProtectedComponent permission="manage:users">
              <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  User Management
                </h2>
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Manage user roles and permissions
                  </p>
                  <PermissionButton
                    permission="manage:users"
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Manage Users
                  </PermissionButton>
                </div>
              </div>
            </ProtectedComponent>

            {/* Settings - Admin Only */}
            <ProtectedComponent permission="manage:settings">
              <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  System Settings
                </h2>
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Configure system-wide settings
                  </p>
                  <PermissionButton
                    permission="manage:settings"
                    className="w-full px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
                  >
                    Open Settings
                  </PermissionButton>
                </div>
              </div>
            </ProtectedComponent>

            {/* Content Management */}
            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Content Management
              </h2>
              <div className="space-y-3">
                <PermissionButton
                  permission="write:content"
                  className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
                >
                  Create Content
                </PermissionButton>
                <PermissionButton
                  permission="delete:content"
                  className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50"
                >
                  Delete Content
                </PermissionButton>
                <PermissionButton
                  permission="approve:content"
                  className="w-full px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 disabled:opacity-50"
                >
                  Approve Content
                </PermissionButton>
              </div>
            </div>

            {/* Current User Info */}
            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Current Session
              </h2>
              {session?.user && (
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="text-gray-600 dark:text-gray-400">Role:</span>{' '}
                    <span className="font-medium text-gray-900 dark:text-white">
                      {session.user.role}
                    </span>
                  </p>
                  <p>
                    <span className="text-gray-600 dark:text-gray-400">Email:</span>{' '}
                    <span className="font-medium text-gray-900 dark:text-white">
                      {session.user.email}
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </ProtectedComponent>
      </div>
    </div>
  );
}


