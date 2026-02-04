# User Account Management Documentation

## Saudi Horizon Co. Heavy Equipment Spare Parts E-Commerce Platform

---

## Table of Contents

1. [Overview](#overview)
2. [Authentication System](#authentication-system)
3. [User Management (Admin)](#user-management-admin)
4. [Authentication Guards](#authentication-guards)
5. [API Integration](#api-integration)
6. [Visual Hierarchy](#visual-hierarchy)

---

## Overview

The Saudi Horizon Co. platform provides a user account management system with authentication, session management, and user administration features.

### Technology Stack

- **Frontend**: React with TypeScript
- **Routing**: React Router v6
- **State Management**: React Context API
- **Styling**: Tailwind CSS
- **Authentication**: JWT-based with refresh tokens
- **Languages**: English (en), Arabic (ar)

### Brand Identity

- **Primary Color**: Vibrant Orange (#FF6B00)
- **Secondary Color**: Dark Charcoal (#1a1a1a)
- **Theme**: Industrial, professional, reliable

---

## Authentication System

### Authentication Strategies

| Strategy | Description |
|----------|-------------|
| `email` | Traditional email/password authentication |
| `pythagora_oauth` | Pythagora SSO integration |
| `google_oauth` | Google OAuth 2.0 |
| `multi_oauth` | Multiple OAuth providers |

### User Roles

| Role | Description | Permissions |
|------|-------------|-------------|
| `user` | Standard customer | Browse, cart, checkout, orders |
| `admin` | Administrator | Full system access |

### Data Models

```typescript
// User interface
interface User {
  _id: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: string;
  updatedAt: string;
  lastLoginAt: string;
  isActive: boolean;
}
```

### Authentication Context

```typescript
type AuthContextType = {
  isAuthenticated: boolean;
  user: User | null;
  authStrategy: AuthStrategy | null;
  authConfig: AuthConfig | null;
  login: (email: string, password: string) => Promise<void>;
  loginWithOAuth: (provider?: string) => void;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setAuthData: (accessToken: string, refreshToken: string, userData: User) => void;
};
```

### Session Management

Tokens stored in `localStorage`:

| Storage Key | Description |
|-------------|-------------|
| `accessToken` | JWT access token (short-lived) |
| `refreshToken` | JWT refresh token (long-lived) |
| `userData` | Serialized user object |

---

## Login Page

### Route: `/login`

### Features

- **Email/Password Login**: Traditional authentication
- **OAuth Login**: Google, Pythagora SSO
- **Auto-redirect**: Authenticated users redirect to home
- **State preservation**: Redirect to original page after login

### User Interface

```
┌─────────────────────────────────┐
│         Login Card              │
├─────────────────────────────────┤
│  Welcome back                   │
│  Enter your credentials         │
│                                 │
│  Email: [email input]           │
│  Password: [password input]     │
│                                 │
│  [ Sign In Button ]             │
│                                 │
│  ───────── Or ─────────        │
│                                 │
│  [ Continue with Google ]       │
│  [ Continue with Pythagora]    │
│                                 │
│  Don't have an account? Sign up │
└─────────────────────────────────┘
```

### API Endpoints

```typescript
// Get auth configuration
GET /api/auth/config

// Email/password login
POST /api/auth/login
Request: { email: string, password: string }
Response: { accessToken, refreshToken, user fields }

// OAuth token exchange
POST /api/auth/oauth/exchange
Request: { code, redirectUri, provider }
```

---

## Registration Page

### Route: `/register`

### Features

- **Email/Password Registration**: Create new account
- **OAuth Strategy Handling**: Redirect to login if OAuth-only
- **Validation**: Email format, password requirements

### API Endpoint

```typescript
POST /api/auth/register
Request: { email: string, password: string }
Response: { email, message }
```

---

## Logout

Clears authentication state and reloads the page.

```typescript
const logout = () => {
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("accessToken");
  localStorage.removeItem("userData");
  setUser(null);
  setIsAuthenticated(false);
  window.location.reload();
};
```

---

## User Management (Admin)

### Route: `/admin/users`

### Features

- **User List**: Display all users with pagination
- **Search**: Search by email or ID
- **Filter**: By role (user/admin) and status (active/inactive)
- **Bulk Actions**: Activate, deactivate, change role
- **Export**: Export user data

### User Table Columns

| Column | Description |
|--------|-------------|
| User | Email, ID |
| Role | Administrator / User |
| Status | Active / Inactive |
| Created | Registration date |
| Last Login | Last login timestamp |
| Actions | Role/status management |

### CRUD Operations

```typescript
// Get users
GET /api/admin/users

// Update user role
PUT /api/admin/users/:id/role
Request: { role: string }

// Update user status
PUT /api/admin/users/:id/status
Request: { isActive: boolean }

// Bulk update
PUT /api/admin/users/bulk
Request: { userIds: string[], updateData: object }

// Export users
GET /api/admin/users/export
```

### Pagination

- 10 users per page
- Previous/Next navigation
- Page number display
- Results count indicator

---

## Authentication Guards

### ProtectedRoute

Restricts access to authenticated users.

```typescript
export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
```

### AdminProtectedRoute

Restricts access to admin users only.

```typescript
export function AdminProtectedRoute({ children }: AdminProtectedRouteProps) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== ROLES.ADMIN) {
    return <AccessDeniedPage />;
  }

  return <>{children}</>;
}
```

### Route Configuration

```typescript
const routes = [
  // Public routes
  { path: '/', element: <Home /> },
  { path: '/products', element: <Products /> },
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  
  // Protected routes
  { path: '/profile', element: <ProtectedRoute><Profile /></ProtectedRoute> },
  { path: '/orders', element: <ProtectedRoute><Orders /></ProtectedRoute> },
  { path: '/cart', element: <ProtectedRoute><Cart /></ProtectedRoute> },
  
  // Admin routes
  { path: '/admin/*', element: <AdminProtectedRoute><AdminLayout /></AdminProtectedRoute> },
];
```

### Permission Matrix

| Feature | User | Admin |
|---------|------|-------|
| Browse Products | ✅ | ✅ |
| Add to Cart | ✅ | ✅ |
| Place Orders | ✅ | ✅ |
| View Orders | ✅ | ✅ |
| View Profile | ✅ | ✅ |
| Edit Profile | ✅ | ✅ |
| User Management | ❌ | ✅ |
| Product Management | ❌ | ✅ |
| Order Management | ❌ | ✅ |
| Admin Dashboard | ❌ | ✅ |

---

## API Integration

### Base Configuration

```typescript
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor for auth tokens
api.interceptors.request.use((config) => {
  const accessToken = localStorage.getItem('accessToken');
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// Token refresh on 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const response = await axios.post('/api/auth/refresh', { refreshToken });
        localStorage.setItem('accessToken', response.data.accessToken);
        return axios(error.config);
      } catch {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);
```

### Auth API

```typescript
GET  /api/auth/config     // Get auth configuration
POST /api/auth/login      // Email/password login
POST /api/auth/register   // User registration
POST /api/auth/logout    // Logout
POST /api/auth/refresh   // Refresh token
POST /api/auth/oauth/exchange  // OAuth token exchange
```

### Admin API

```typescript
GET  /api/admin/stats              // Dashboard stats
GET  /api/admin/users             // List users
GET  /api/admin/users/:id         // Get user
PUT  /api/admin/users/:id/role    // Update role
PUT  /api/admin/users/:id/status // Update status
PUT  /api/admin/users/bulk        // Bulk update
GET  /api/admin/users/export      // Export users
GET  /api/admin/products          // List products
POST /api/admin/products         // Create product
PUT  /api/admin/products/:id     // Update product
DELETE /api/admin/products/:id  // Delete product
GET  /api/admin/orders           // List orders
PUT  /api/admin/orders/:id/status // Update order status
```

---

## Visual Hierarchy

```
┌─────────────────────────────────────────────────────┐
│                     HEADER                            │
│  [Logo] [Products] [About] [Contact] [Cart] [User] │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│                    HOME PAGE                          │
├─────────────────────────────────────────────────────┤
│                    Hero Section                       │
│                 [Hero Image + CTA]                    │
├─────────────────────────────────────────────────────┤
│               Brands Marquee                          │
├─────────────────────────────────────────────────────┤
│               Why Choose Us                          │
├─────────────────────────────────────────────────────┤
│              Product Categories                       │
├─────────────────────────────────────────────────────┤
│              Featured Products                        │
├─────────────────────────────────────────────────────┤
│                   Stats                               │
├─────────────────────────────────────────────────────┤
│              Latest News                              │
├─────────────────────────────────────────────────────┤
│                CTA Section                           │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐│
│  │ Profile │  │ Orders  │  │ Address │  │ Security││
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘│
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│               ADMIN DASHBOARD                         │
├─────────────────────────────────────────────────────┤
│  [Stats] [Users] [Products] [Orders] [Analytics]    │
├─────────────────────────────────────────────────────┤
│                    Users Table                        │
│   [Search] [Filter] [Bulk Actions] [Export]         │
│   ┌─────────────────────────────────────────────┐   │
│   │ Email │ Role │ Status │ Created │ Actions │   │
│   └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

---

## Error Handling

### Error Codes

| Code | Description | Action |
|------|-------------|--------|
| 400 | Bad Request | Show validation errors |
| 401 | Unauthorized | Redirect to login |
| 403 | Forbidden | Show access denied |
| 404 | Not Found | Show 404 page |
| 500 | Server Error | Show error boundary |

---

## Responsive Behavior

### Breakpoints

| Breakpoint | Width | Target |
|------------|-------|--------|
| xs | < 640px | Mobile |
| sm | 640-767px | Large phones |
| md | 768-1023px | Tablets |
| lg | 1024-1279px | Small laptops |
| xl | ≥ 1280px | Desktops |

---

## Document Information

- **Version**: 1.0
- **Last Updated**: 2024-03-01
- **Scope**: Core user account management features
