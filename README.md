# SSO Authentication & Authorization System

A comprehensive Next.js application demonstrating SSO-based authentication with NextAuth v4 and a complete RBAC + PBAC authorization layer. This project showcases role-based and permission-based access control without using any database.

## Project Overview

This application implements:

- **SSO Authentication**: Google and GitHub OAuth providers via NextAuth v4
- **JWT-based Sessions**: All user data stored in JWT tokens (no database required)
- **RBAC (Role-Based Access Control)**: Role-based authorization with admin, editor, and viewer roles
- **PBAC (Permission-Based Access Control)**: Granular permission-based UI control
- **Route Protection**: Proxy-based route protection with automatic redirects
- **Dynamic UI**: Permission-aware components that show/hide based on user roles and permissions

## Technology Stack

- **Next.js 16.0.7** (App Router + Pages Router for auth)
- **React 19.2.0**
- **TypeScript**
- **NextAuth v4.24.13** - Authentication (stable)
- **TailwindCSS v4** - Styling
- **JWT Strategy** - Session management (no database)

## Installation

1. Clone the repository and navigate to the project directory

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```

4. Configure environment variables (see [Environment Variables](#environment-variables) section)

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-generate-a-random-string
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
```

### Getting OAuth Credentials

#### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to **APIs & Services** > **Credentials**
4. Click **Create Credentials** > **OAuth client ID**
5. Configure the OAuth consent screen if prompted
6. Select **Web application** as the application type
7. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
8. Copy the **Client ID** and **Client Secret** to your `.env` file

#### GitHub OAuth Setup

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click **New OAuth App**
3. Fill in the application details:
   - **Application name**: Your app name
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. Click **Register application**
5. Copy the **Client ID** and generate a **Client Secret**
6. Add both to your `.env` file

#### Generating NEXTAUTH_SECRET

Generate a secure random string using:
```bash
openssl rand -base64 32
```

Or use an online generator: https://generate-secret.vercel.app/32

## User Personas

The application uses a static persona map that assigns roles based on email addresses. All authentication is handled via OAuth providers (Google/GitHub), and roles are assigned based on the email address returned by the provider.

### Personas

| Email | Role | Permissions |
|-------|------|-------------|
| `admin@example.com` | **Admin** | All permissions (read, write, delete, manage users, view analytics, manage settings, approve content) |
| `editor@example.com` | **Editor** | Read content, write content, approve content |
| `viewer@example.com` | **Viewer** | Read content only |
| Any other email | **Viewer** | Read content only (default) |

### Assigning Roles to Your Email

To assign a role to your real email address:

1. Open `lib/auth/personas.ts`
2. Add your email to the `PERSONA_MAP` object:
   - `'your-email@gmail.com': 'admin'` (or 'editor' or 'viewer')
3. Save the file and restart the dev server
4. Sign in with that email to get the assigned role

**Note**: Email matching is case-insensitive. Unknown emails default to viewer role.

## Architecture Overview

### Authentication Flow

User → Login Page → OAuth Provider (Google/GitHub) → NextAuth Callback → JWT Callback (assigns role/permissions) → Session Callback → User Session

### Authorization Layers

1. **Proxy Layer** (`proxy.ts`)
   - Protects routes at the edge
   - Redirects unauthenticated users to `/login`
   - Redirects unauthorized users to `/unauthorized`
   - Handles direct URL access attempts

2. **RBAC Layer** (`lib/auth/rbac.ts`)
   - Role-based access control
   - Helper functions: `hasRole()`, `hasAnyRole()`, `hasAllRoles()`

3. **PBAC Layer** (`lib/auth/pbac.ts`)
   - Permission-based access control
   - Helper functions: `hasPermission()`, `hasAnyPermission()`, `hasAllPermissions()`

4. **Route Configuration** (`lib/auth/routes.ts`)
   - Maps routes to required roles
   - Defines which routes require authentication

### File Structure

```
task-sso/
├── app/                    # App Router pages
│   ├── admin/              # Admin-only page
│   ├── editor/             # Editor/Admin page
│   ├── login/              # Login page
│   ├── profile/            # User profile (all authenticated)
│   ├── unauthorized/       # Unauthorized access page
│   └── page.tsx            # Home page
├── pages/                   # Pages Router
│   └── api/
│       └── auth/
│           └── [...nextauth].ts  # NextAuth handler
├── components/              # UI components
│   ├── Navigation.tsx      # Dynamic navigation menu
│   ├── ProtectedComponent.tsx    # Role/permission gated component
│   ├── PermissionButton.tsx      # Permission-aware button
│   └── Providers.tsx      # SessionProvider wrapper
├── lib/
│   └── auth/               # Authentication & authorization
│       ├── config.ts       # NextAuth configuration
│       ├── personas.ts    # Email-to-role mapping
│       ├── rbac.ts         # Role-based access control
│       ├── pbac.ts         # Permission-based access control
│       ├── routes.ts       # Route protection configuration
│       └── types.ts        # TypeScript type definitions
├── proxy.ts                # Route protection proxy
├── .env.example            # Environment variables template
└── README.md              # This file
```

## RBAC/PBAC Implementation

### Roles

- **Admin**: Full system access with all permissions
- **Editor**: Can read, write, and approve content
- **Viewer**: Read-only access

### Permissions

- `read:content` - View content (all users)
- `write:content` - Create/edit content (editor, admin)
- `delete:content` - Delete content (admin only)
- `manage:users` - Manage user accounts (admin only)
- `view:analytics` - View analytics dashboard (admin only)
- `manage:settings` - Manage system settings (admin only)
- `approve:content` - Approve content (editor, admin)

## Testing Role Differences

### Test Scenarios

1. **Unauthenticated Access**
   - Try accessing `/admin` or `/editor` without signing in
   - Expected: Redirect to `/login`

2. **Viewer Role**
   - Sign in with `viewer@example.com` (or your email mapped to viewer)
   - Try accessing `/admin` → Redirect to `/unauthorized`
   - Try accessing `/editor` → Redirect to `/unauthorized`
   - Check home page: Only viewer-specific content visible
   - Check profile: Only read permissions shown

3. **Editor Role**
   - Sign in with `editor@example.com` (or your email mapped to editor)
   - Access `/editor`: Should work
   - Access `/admin`: Should redirect to `/unauthorized`
   - Check buttons: Write and approve buttons enabled, delete and manage users disabled

4. **Admin Role**
   - Sign in with `admin@example.com` (or your email mapped to admin)
   - Access all pages: Should work
   - Check navigation: All menu items visible
   - Check buttons: All buttons enabled
   - Check components: All sections visible

### UI Differences by Role

- **Navigation Menu**: Shows/hides items based on role
- **Buttons**: Enabled/disabled based on permissions
- **Components**: Conditionally rendered based on role/permissions
- **Content**: Different content sections for different roles
- **Pages**: Some pages only accessible to specific roles

## Route Protection

### How It Works

1. **Proxy** (`proxy.ts`) intercepts all requests
2. Checks if route requires authentication
3. Validates user session
4. Checks if user's role is allowed for the route
5. Redirects accordingly:
   - Unauthenticated → `/login`
   - Unauthorized → `/unauthorized`
   - Authorized → Allow access

### Protected Routes

| Route | Required Role | Requires Auth |
|-------|--------------|---------------|
| `/` | All | No |
| `/login` | All | No |
| `/profile` | All authenticated | Yes |
| `/editor` | Admin, Editor | Yes |
| `/admin` | Admin | Yes |
| `/unauthorized` | All | No |

### Testing Route Protection

1. **Direct URL Access**
   - Open a new incognito window
   - Navigate directly to `http://localhost:3000/admin`
   - Expected: Redirect to login page

2. **Unauthorized Access**
   - Sign in as viewer
   - Navigate to `http://localhost:3000/admin`
   - Expected: Redirect to unauthorized page

3. **Authorized Access**
   - Sign in as admin
   - Navigate to any protected route
   - Expected: Access granted

## Implementation Details

### Authentication

- NextAuth v4 configured in Pages Router (`pages/api/auth/[...nextauth].ts`)
- JWT strategy for session management
- Session callbacks attach role and permissions to tokens
- Persona map assigns roles based on email addresses

### Authorization

- RBAC: Role-based checks using `hasRole()` helper
- PBAC: Permission-based checks using `hasPermission()` helper
- Route protection via proxy with role validation
- Client-side authorization in React components

### UI Components

- **Navigation**: Dynamically shows/hides menu items based on permissions
- **ProtectedComponent**: Conditionally renders children based on role/permission
- **PermissionButton**: Enables/disables or hides based on permissions
- All components use `useSession()` hook for client-side checks

## Key Features

1. **No Database**: All user data stored in JWT tokens
2. **Static Personas**: Role assignment based on email mapping in `lib/auth/personas.ts`
3. **Proxy Protection**: All route protection at the edge via `proxy.ts`
4. **Client + Server Authorization**: Authorization checks on both client and server
5. **Type Safety**: Full TypeScript support with proper type definitions
6. **Pages Router for Auth**: NextAuth v4 in Pages Router for better compatibility

## Troubleshooting

### Common Issues

1. **"Invalid credentials" error**
   - Check that OAuth credentials are correctly set in `.env`
   - Verify redirect URIs match in OAuth provider settings

2. **Session not persisting**
   - Ensure `NEXTAUTH_SECRET` is set
   - Check that `NEXTAUTH_URL` matches your application URL

3. **Role not assigned correctly**
   - Verify email in persona map (`lib/auth/personas.ts`)
   - Check that email from OAuth provider matches exactly (case-insensitive)

4. **Redirect loops**
   - Check proxy configuration
   - Verify route protection settings in `lib/auth/routes.ts`

5. **Google OAuth Connection Issues**
   - NextAuth v4 is configured in Pages Router (better network support)
   - If issues persist, check firewall/proxy settings
   - GitHub OAuth works as an alternative

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License

This project is created for demonstration purposes.

## Author

Built as a demonstration of SSO authentication and comprehensive authorization systems in Next.js.
