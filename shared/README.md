# Saudi Horizon Shared

Shared TypeScript utilities, types, and configurations used across the Saudi Horizon application.

## Overview

The shared module contains common code that is used by both the client and server applications. It provides type definitions, configuration constants, and utility functions that ensure consistency across the entire codebase.

## Project Structure

```
shared/
├── config/            # Configuration constants
│   └── roles.ts       # User role definitions
├── types/             # TypeScript type definitions
│   └── user.ts        # User interface definitions
├── index.ts           # Main export file
├── package.json       # Package configuration
├── tsconfig.json      # TypeScript configuration
├── eslint.config.js   # ESLint configuration
└── README.md          # This file
```

## User Roles Configuration

### `config/roles.ts`

Defines user roles and permissions for the application.

```typescript
export const ROLES = {
  ADMIN: 'admin',
  USER: 'user'
} as const;

export const ALL_ROLES: RoleValues[] = Object.values(ROLES);
export type RoleValues = typeof ROLES[keyof typeof ROLES];
```

**Available Roles:**
- `admin`: Administrative users with full system access
- `user`: Standard users with basic marketplace access

## Type Definitions

### `types/user.ts`

Core user interface used throughout the application.

```typescript
import { RoleValues } from '../config/roles';

export interface User {
  _id: string;           // MongoDB ObjectId as string
  email: string;         // User's email address
  role: RoleValues;      // User's role (admin | user)
  createdAt: string;     // ISO date string
  updatedAt: string;     // ISO date string
  lastLoginAt: string;   // ISO date string
  isActive: boolean;     // Account activation status
}
```

## Usage

### Importing in Client Code

```typescript
import { ROLES, ALL_ROLES, User } from 'shared';

console.log(ROLES.ADMIN); // 'admin'
console.log(ALL_ROLES);   // ['admin', 'user']
```

### Importing in Server Code

```typescript
import { ROLES, User } from 'shared';

function checkAdmin(user: User): boolean {
  return user.role === ROLES.ADMIN;
}
```

## Build Process

The shared module is built as a TypeScript library that can be consumed by both Node.js and browser environments.

### Development
```bash
npm run dev    # Watch mode compilation
npm run build  # Production build
npm run clean  # Clean dist directory
```

### Build Output
- `dist/index.js` - Compiled JavaScript
- `dist/index.d.ts` - TypeScript declarations
- ESM format for modern module support

## Dependencies

### Development Dependencies
- **TypeScript**: Type checking and compilation
- **ESLint**: Code linting with TypeScript support
- **@eslint/js**: ESLint configuration

## Design Principles

### Type Safety
All exports are strongly typed with TypeScript to ensure type safety across the entire application.

### Immutability
Configuration objects use `as const` assertions to ensure immutability.

### Consistency
Shared types and constants ensure consistent usage patterns between client and server.

## Extending the Shared Module

### Adding New Types
1. Create new `.ts` files in the `types/` directory
2. Export interfaces and types from `index.ts`
3. Ensure types work in both Node.js and browser environments

### Adding Configuration
1. Add constants to appropriate config files
2. Use `as const` for object literals
3. Export from `index.ts`

### Best Practices
- Keep types minimal and focused
- Use descriptive names
- Include JSDoc comments for complex types
- Ensure cross-platform compatibility
- Test compilation in both environments

## Version Management

The shared module follows semantic versioning. When making changes:

- **PATCH**: Bug fixes, documentation updates
- **MINOR**: New features, non-breaking API changes
- **MAJOR**: Breaking API changes

## Testing

Currently, the shared module contains configuration and types only. Future additions may include utilities that require unit testing.

## Contributing

When contributing to the shared module:
1. Ensure all code compiles without errors
2. Update exports in `index.ts` if adding new modules
3. Maintain backward compatibility where possible
4. Document any new types or configurations
5. Test integration in both client and server applications