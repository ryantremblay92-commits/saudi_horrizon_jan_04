# Saudi Horizon Server

The Node.js/Express backend API for the Saudi Horizon B2B marketplace platform.

## Overview

The server provides RESTful APIs for user authentication, product management, order processing, and integrates with AI services for enhanced functionality.

## Tech Stack

- **Node.js** with Express framework
- **TypeScript** for type safety
- **MongoDB** with Mongoose ODM
- **JWT** for authentication tokens
- **bcrypt** for password hashing
- **OpenID Connect** for OAuth integration
- **OpenAI & Anthropic SDKs** for AI services
- **CORS** for cross-origin requests

## Project Structure

```
server/
├── config/            # Configuration files
│   └── database.ts    # MongoDB connection setup
├── models/            # Database models and schemas
│   ├── init.ts        # Database initialization
│   └── User.ts        # User model
├── routes/            # API route handlers
│   ├── index.ts       # Root routes
│   ├── authRoutes.ts  # Authentication endpoints
│   └── middlewares/   # Route middleware
│       └── auth.ts    # Authentication middleware
├── services/          # Business logic layer
│   ├── llmService.ts  # AI service integration
│   └── userService.ts # User management service
├── utils/             # Utility functions
│   ├── auth.ts        # JWT token utilities
│   └── password.ts    # Password hashing utilities
├── server.ts          # Application entry point
├── tsconfig.json      # TypeScript configuration
├── eslint.config.js   # ESLint configuration
└── package.json       # Dependencies and scripts
```

## API Endpoints

### Authentication (`/api/auth`)

#### GET /api/auth/config
Returns authentication configuration including strategy and OAuth settings.

**Response:**
```json
{
  "strategy": "email",
  "oauth": {
    "authorizeUrl": "https://idp.example.com/oauth/authorize",
    "clientId": "client_id",
    "scope": "openid profile email"
  }
}
```

#### POST /api/auth/login (Email Strategy)
Authenticates user with email and password.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "email": "user@example.com",
  "role": "user",
  "accessToken": "jwt_access_token",
  "refreshToken": "jwt_refresh_token"
}
```

#### POST /api/auth/register (Email Strategy)
Creates a new user account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:** Same as login response

#### POST /api/auth/oauth/exchange (OAuth Strategy)
Exchanges OAuth authorization code for JWT tokens.

**Request:**
```json
{
  "code": "authorization_code",
  "redirectUri": "http://localhost:5173/login"
}
```

#### POST /api/auth/logout
Logs out the authenticated user.

**Headers:** `Authorization: Bearer <access_token>`

#### POST /api/auth/refresh
Refreshes access token using refresh token.

**Request:**
```json
{
  "refreshToken": "refresh_token"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "email": "user@example.com",
    "accessToken": "new_access_token",
    "refreshToken": "new_refresh_token"
  }
}
```

#### GET /api/auth/me
Returns current authenticated user information.

**Headers:** `Authorization: Bearer <access_token>`

## Authentication Strategies

### Email Strategy
- Traditional email/password authentication
- Password hashing with bcrypt
- JWT tokens for session management

### OAuth Strategy
- OpenID Connect integration
- Support for Pythagora Identity Provider
- Automatic user creation for OAuth users

## Middleware

### Authentication Middleware (`requireUser`)
- Validates JWT access tokens
- Extracts user information from tokens
- Supports role-based access control

**Usage:**
```typescript
router.get('/protected', requireUser(['admin']), (req, res) => {
  // Only authenticated users with 'admin' role can access
});
```

## Database Models

### User Model
MongoDB schema for user accounts with the following fields:
- `email`: User's email address (unique)
- `password`: Hashed password (nullable for OAuth users)
- `role`: User role ('admin' | 'user')
- `oauthProvider`: OAuth provider name
- `oauthId`: OAuth provider user ID
- `refreshToken`: Current refresh token
- `createdAt`: Account creation timestamp
- `updatedAt`: Last update timestamp

## Services

### UserService
Handles user-related business logic:
- User creation and validation
- Password authentication
- User lookup by email or ID

### LLM Service
Provides unified interface for AI services:
- OpenAI GPT integration
- Anthropic Claude integration
- Retry logic and error handling

**Usage:**
```typescript
import { sendLLMRequest } from '../services/llmService';

const response = await sendLLMRequest('openai', {
  model: 'gpt-3.5-turbo',
  messages: [{ role: 'user', content: 'Hello!' }]
});
```

## Utilities

### Authentication Utils
- `generateAccessToken(user)`: Creates 1-day access token
- `generateRefreshToken(user)`: Creates 30-day refresh token

### Password Utils
- `generatePasswordHash(password)`: Hashes password with bcrypt
- `validatePassword(password, hash)`: Validates password against hash

## Environment Variables

Required environment variables in `.env` file:

```env
# Database
DATABASE_URL=mongodb://localhost:27017/machinehub

# Server
PORT=3000

# JWT Tokens
JWT_SECRET=your-jwt-secret
REFRESH_TOKEN_SECRET=your-refresh-token-secret

# Authentication Strategy
AUTH_STRATEGY=email  # or 'pythagora_oauth'

# OAuth Configuration (if using OAuth)
PYTHAGORA_IDP_URL=https://idp.pythagora.ai
OAUTH_CLIENT_ID=your-client-id
OAUTH_CLIENT_SECRET=your-client-secret

# AI Services
OPENAI_API_KEY=your-openai-key
ANTHROPIC_API_KEY=your-anthropic-key
```

## Development

### Scripts
```bash
npm run dev      # Start with tsx watch
npm run build    # Compile TypeScript
npm run start    # Start compiled server
npm run lint     # Run ESLint
```

### Database Connection
The server connects to MongoDB using Mongoose with connection pooling and automatic reconnection on failure.

### Error Handling
- Global error handler for uncaught exceptions
- Structured error responses
- Request logging with Pino

### Security Features
- CORS enabled for cross-origin requests
- Helmet for security headers (planned)
- Rate limiting (planned)
- Input validation with Joi/Zod (planned)

## API Response Format

All API responses follow a consistent format:

**Success Response:**
```json
{
  "data": { ... },
  "message": "Operation successful"
}
```

**Error Response:**
```json
{
  "message": "Error description",
  "error": "Error details"
}
```

## Testing

Run tests with:
```bash
npm test
```

## Deployment

1. Build the application:
```bash
npm run build
```

2. Set environment variables for production

3. Start the server:
```bash
npm start
```

## Contributing

When adding new endpoints:
1. Use TypeScript interfaces for request/response types
2. Implement proper error handling
3. Add authentication middleware where needed
4. Update this documentation
5. Follow existing code patterns and structure