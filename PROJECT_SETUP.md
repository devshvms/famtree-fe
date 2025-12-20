# FamTree Frontend - Project Setup Guide

A comprehensive family tree management system built with React, TypeScript, and modern web technologies.

## Features

- **Authentication System**
  - Login with email/password
  - Tenant registration with admin account creation
  - First-time login flow with PIN and OTP verification
  - JWT-based authentication

- **Multi-Tenant Support**
  - Complete data isolation between families
  - Role-based access control (Tenant Admin, Standard User, Guest Viewer)
  - User management for admins

- **Dashboard**
  - Role-specific dashboards for Tenant Admin and Standard User
  - Quick access to family tree, profile, and management features
  - Empty layouts ready for 3D family tree visualization

- **Informational Pages**
  - About, Contact, FAQ, Documentation
  - Terms & Conditions, Privacy Policy
  - Pricing page (feature-flagged)

- **Theme System**
  - Matrix theme (futuristic, green-on-black)
  - Clean theme (light, modern)
  - Theme toggle in navigation

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Routing
- **Axios** - HTTP client
- **TailwindCSS** - Styling
- **Lucide React** - Icons

## Project Structure

```
src/
├── core/                 # Core infrastructure
│   ├── api/             # API client and services
│   │   ├── client.ts    # Axios client with interceptors
│   │   └── auth.api.ts  # Authentication API calls
│   ├── config/          # Feature flags and configuration
│   │   └── featureFlags.ts
│   ├── context/         # React contexts
│   │   ├── AuthContext.tsx
│   │   └── ThemeContext.tsx
│   ├── routes/          # Route configuration
│   │   └── index.tsx
│   └── types/           # TypeScript types
│       ├── auth.types.ts
│       └── common.types.ts
├── features/            # Feature modules
│   ├── auth/           # Authentication pages
│   │   ├── pages/
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   └── FirstLoginPage.tsx
│   │   └── index.ts
│   ├── dashboard/      # Dashboard pages
│   │   ├── pages/
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── FamilyTreePage.tsx
│   │   │   ├── ProfilePage.tsx
│   │   │   ├── UsersPage.tsx
│   │   │   └── AuditLogsPage.tsx
│   │   └── index.ts
│   └── info/           # Informational pages
│       ├── pages/
│       │   ├── AboutPage.tsx
│       │   ├── ContactPage.tsx
│       │   ├── FAQPage.tsx
│       │   ├── DocumentationPage.tsx
│       │   ├── TermsPage.tsx
│       │   ├── PrivacyPage.tsx
│       │   └── PricingPage.tsx
│       └── index.ts
└── shared/             # Shared components
    └── components/     # Reusable UI components
        ├── Button.tsx
        ├── Input.tsx
        ├── Card.tsx
        ├── Layout.tsx
        ├── ProtectedRoute.tsx
        └── index.ts
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Backend API running on http://localhost:8080

### Installation

1. Install dependencies
```bash
npm install
```

2. Create environment file
```bash
cp .env.example .env
```

3. Configure environment variables in `.env`
```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_FEATURE_PRICING=false
VITE_FEATURE_USAGE_LIMITS=false
```

4. Start development server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Integration

The frontend is configured to proxy API requests to the backend server. The API client automatically:

- Adds JWT token to requests from localStorage
- Handles authentication errors
- Redirects to login on 401 responses
- Provides error handling with typed responses

### Backend API Endpoints Used

- `POST /api/auth/login` - User login
- `POST /api/auth/tenants` - Create tenant
- `POST /api/auth/register-admin` - Register admin
- `POST /api/auth/first-login` - First-time login with PIN
- `POST /api/auth/verify-otp` - Verify OTP
- `POST /api/auth/set-password` - Set permanent password
- `GET /api/auth/validate` - Validate JWT token

## Authentication Flow

### Tenant Admin Registration
1. User visits `/register`
2. Creates tenant (family group)
3. Creates admin account with email/password
4. Redirected to login
5. Login with credentials
6. Access full admin dashboard

### Standard User Activation
1. Admin creates user account via dashboard
2. User receives welcome email with 6-digit PIN
3. User visits `/auth/first-login`
4. Enters email and PIN
5. System sends 6-digit OTP to email
6. User enters OTP to verify email
7. User sets permanent password
8. User can now login normally at `/login`

## Feature Flags

Configure features via environment variables:

- `VITE_FEATURE_PRICING` - Enable/disable pricing page
- `VITE_FEATURE_USAGE_LIMITS` - Enable/disable usage limits page

## Themes

Two themes available with CSS custom properties:

### Matrix Theme
- Dark background (#0d0d0d)
- Green primary color (#00e68a)
- Monospace font (Courier New)
- Futuristic aesthetic

### Clean Theme
- Light background (#ffffff)
- Blue primary color (#3b82f6)
- Sans-serif font (Inter)
- Modern, professional look

Toggle themes using the sun/moon icon in navigation.

## Protected Routes

### Public Routes
- `/login` - Login page
- `/register` - Registration page
- `/auth/first-login` - First-time login flow
- `/about` - About page
- `/contact` - Contact page
- `/faq` - FAQ page
- `/documentation` - Documentation
- `/terms` - Terms and Conditions
- `/privacy` - Privacy Policy
- `/pricing` - Pricing (if feature flag enabled)

### Authenticated Routes
- `/dashboard` - Main dashboard
- `/dashboard/family-tree` - Family tree viewer
- `/dashboard/profile` - User/Tenant profile

### Admin-Only Routes
- `/dashboard/users` - User management
- `/dashboard/audit-logs` - Audit logs viewer

## Component Architecture

### Shared Components

**Button** - Reusable button with variants (primary, secondary, outline, ghost, danger)
```tsx
<Button variant="primary" size="md" isLoading={false}>
  Click Me
</Button>
```

**Input** - Form input with label, error, and helper text
```tsx
<Input
  label="Email"
  type="email"
  error={error}
  helperText="Enter your email"
/>
```

**Card** - Container with header, content, and footer sections
```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>
```

**Layout** - Main layout with navigation and footer
**ProtectedRoute** - Route wrapper for authentication/authorization

### Context Providers

**AuthContext** - Manages authentication state
- `user` - Current user object
- `token` - JWT token
- `isAuthenticated` - Boolean auth status
- `login()` - Login function
- `logout()` - Logout function

**ThemeContext** - Manages theme state
- `theme` - Current theme ('matrix' | 'clean')
- `setTheme()` - Set theme
- `toggleTheme()` - Toggle between themes

## Development Guidelines

### Adding New Features

1. Create feature module in `src/features/<feature-name>/`
2. Add pages in `pages/` subdirectory
3. Export from feature `index.ts`
4. Add routes in `src/core/routes/index.tsx`
5. Update navigation in `Layout.tsx` if needed

### Creating Components

- Shared components → `src/shared/components/`
- Feature-specific components → stay in feature module
- Use TypeScript interfaces for props
- Follow existing component patterns
- Export from `index.ts` files

### API Integration

1. Define TypeScript types in `src/core/types/`
2. Create API service in `src/core/api/`
3. Use API service in components/pages
4. Handle errors with try-catch
5. Show loading states during requests

## Styling with TailwindCSS

The project uses TailwindCSS with custom theme variables:

```css
/* CSS Custom Properties */
--background
--foreground
--primary
--primary-foreground
--secondary
--muted
--accent
--destructive
--border
--input
--ring
```

Use Tailwind utility classes with theme-aware colors:
```tsx
<div className="bg-background text-foreground border-border">
  <button className="bg-primary text-primary-foreground">
    Button
  </button>
</div>
```

## Backend Integration

This frontend requires the FamTree backend API. Ensure:

1. Backend is running on `http://localhost:8080`
2. CORS is configured to allow `http://localhost:3000`
3. All required endpoints are implemented
4. JWT secret matches between frontend/backend

## Troubleshooting

### API Connection Issues
- Check backend is running
- Verify `VITE_API_BASE_URL` in `.env`
- Check browser console for CORS errors
- Verify proxy configuration in `vite.config.ts`

### Authentication Issues
- Clear localStorage and try again
- Check JWT token expiry (24 hours)
- Verify backend authentication endpoints
- Check browser console for 401 errors

### Build Issues
- Delete `node_modules` and reinstall
- Clear Vite cache: `rm -rf node_modules/.vite`
- Check TypeScript errors: `npm run build`

## Next Steps

The following features are ready for implementation:

1. **3D Family Tree Visualization** - Replace placeholder in `FamilyTreePage.tsx`
2. **User Management** - Implement CRUD operations in `UsersPage.tsx`
3. **Audit Logs Viewer** - Add filtering and pagination in `AuditLogsPage.tsx`
4. **Profile Management** - Connect password change to API
5. **Family Member Forms** - Create forms for adding/editing people
6. **Relationship Management** - UI for creating parent-child, spousal relationships
7. **Event Management** - Forms for creating and managing life events
8. **Location Browser** - Hierarchical location selector

## Contributing

Follow these principles:

1. **Modularity** - Features should be independently developable and replaceable
2. **Extensibility** - Design for unknown future requirements
3. **Upgradeability** - Keep public interfaces stable
4. **Type Safety** - Use TypeScript strictly
5. **Component Reusability** - Extract common patterns to shared components

## License

[Your License Here]
