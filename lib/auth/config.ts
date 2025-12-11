import type { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import GitHubProvider from 'next-auth/providers/github';
import type { Session } from 'next-auth';
import { getRoleForEmail, getPermissionsForRole } from './personas';
import type { Role, Permission } from './types';

// Log environment variables (for debugging - remove in production)
if (process.env.NODE_ENV === 'development') {
  console.log('🔍 Auth Config - Environment Variables Check:');
  console.log('  NEXTAUTH_URL:', process.env.NEXTAUTH_URL || 'NOT SET');
  console.log('  NEXTAUTH_SECRET:', process.env.NEXTAUTH_SECRET ? 'SET' : 'NOT SET');
  console.log('  GOOGLE_CLIENT_ID:', process.env.GOOGLE_CLIENT_ID ? `${process.env.GOOGLE_CLIENT_ID.substring(0, 20)}...` : 'NOT SET');
  console.log('  GOOGLE_CLIENT_SECRET:', process.env.GOOGLE_CLIENT_SECRET ? 'SET' : 'NOT SET');
  console.log('  GITHUB_CLIENT_ID:', process.env.GITHUB_CLIENT_ID ? 'SET' : 'NOT SET');
  console.log('  GITHUB_CLIENT_SECRET:', process.env.GITHUB_CLIENT_SECRET ? 'SET' : 'NOT SET');
}

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID || '',
      clientSecret: process.env.GITHUB_CLIENT_SECRET || '',
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user, account, profile }) {
      // Initial sign in
      if (user && user.email) {
        const role = getRoleForEmail(user.email);
        const permissions = getPermissionsForRole(role);
        
        token.email = user.email;
        token.name = user.name || '';
        token.role = role;
        token.permissions = permissions;
        token.picture = user.image;
      }
      
      // Link multiple provider accounts - update role if not set
      if (account && !token.role) {
        const email = (profile as any)?.email || token.email;
        if (email) {
          const role = getRoleForEmail(email);
          const permissions = getPermissionsForRole(role);
          token.role = role;
          token.permissions = permissions;
        }
      }
      
      // Ensure role and permissions are always set
      if (!token.role && token.email) {
        const role = getRoleForEmail(token.email);
        const permissions = getPermissionsForRole(role);
        token.role = role;
        token.permissions = permissions;
      }
      
      return token;
    },
    async session({ session, token }): Promise<Session & { user: { role: Role; permissions: Permission[] } }> {
      if (session.user && token) {
        const role = token.role || getRoleForEmail(token.email as string || '');
        const permissions = token.permissions || getPermissionsForRole(role);
        
        session.user.email = (token.email as string) || '';
        session.user.name = (token.name as string) || '';
        session.user.role = role;
        session.user.permissions = permissions;
      }
      return session as Session & { user: { role: Role; permissions: Permission[] } };
    },
  },
  pages: {
    signIn: '/login',
  },
  secret: process.env.NEXTAUTH_SECRET,
};

declare module 'next-auth/jwt' {
  interface JWT {
    role?: Role;
    permissions?: Permission[];
  }
}

declare module 'next-auth' {
  interface User {
    role?: Role;
    permissions?: Permission[];
  }
  
  interface Session {
    user: {
      email: string;
      name: string;
      role: Role;
      permissions: Permission[];
    };
  }
}
