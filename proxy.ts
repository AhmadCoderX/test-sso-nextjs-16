import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isRoleAllowedForRoute, routeRequiresAuth } from '@/lib/auth/routes';
import type { Role } from '@/lib/auth/types';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const pathname = req.nextUrl.pathname;

    // Check if route requires authentication
    if (routeRequiresAuth(pathname)) {
      // If not authenticated, redirect to login
      if (!token) {
        const loginUrl = new URL('/login', req.url);
        loginUrl.searchParams.set('callbackUrl', pathname);
        return NextResponse.redirect(loginUrl);
      }

      // Check if user's role is allowed for this route
      const userRole = token.role as Role | undefined;
      if (!isRoleAllowedForRoute(userRole, pathname)) {
        return NextResponse.redirect(new URL('/unauthorized', req.url));
      }
    }

    // If user is authenticated and tries to access login, redirect to home
    if (pathname === '/login' && token) {
      return NextResponse.redirect(new URL('/', req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const pathname = req.nextUrl.pathname;
        
        // Public routes that don't require auth
        if (pathname === '/login' || pathname === '/unauthorized') {
          return true;
        }

        // Check if route requires auth
        if (routeRequiresAuth(pathname)) {
          return !!token;
        }

        // All other routes are accessible
        return true;
      },
    },
  }
);

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
