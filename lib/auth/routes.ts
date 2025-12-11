import type { Role } from './types';

export interface RouteConfig {
  path: string;
  allowedRoles: Role[];
  requiresAuth: boolean;
}

/**
 * Route access configuration
 * Maps routes to allowed roles
 */
export const ROUTE_CONFIG: RouteConfig[] = [
  {
    path: '/',
    allowedRoles: ['admin', 'editor', 'viewer'],
    requiresAuth: false, // Home page accessible to all
  },
  {
    path: '/login',
    allowedRoles: ['admin', 'editor', 'viewer'],
    requiresAuth: false,
  },
  {
    path: '/profile',
    allowedRoles: ['admin', 'editor', 'viewer'],
    requiresAuth: true,
  },
  {
    path: '/admin',
    allowedRoles: ['admin'],
    requiresAuth: true,
  },
  {
    path: '/editor',
    allowedRoles: ['admin', 'editor'],
    requiresAuth: true,
  },
  {
    path: '/unauthorized',
    allowedRoles: ['admin', 'editor', 'viewer'],
    requiresAuth: false,
  },
];

/**
 * Get route configuration for a given path
 */
export function getRouteConfig(pathname: string): RouteConfig | undefined {
  return ROUTE_CONFIG.find(config => config.path === pathname);
}

/**
 * Check if a route requires authentication
 */
export function routeRequiresAuth(pathname: string): boolean {
  const config = getRouteConfig(pathname);
  return config?.requiresAuth ?? false;
}

/**
 * Check if a user's role is allowed to access a route
 */
export function isRoleAllowedForRoute(role: Role | null | undefined, pathname: string): boolean {
  if (!role) return false;
  const config = getRouteConfig(pathname);
  if (!config) return true; // Unknown routes are accessible by default
  return config.allowedRoles.includes(role);
}


