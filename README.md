# Saudi Horizon

A comprehensive B2B marketplace platform for heavy equipment spare parts and machinery, built with modern web technologies.

## Overview

Saudi Horizon is a full-stack web application that serves as a B2B marketplace connecting buyers and sellers in the heavy equipment industry. The platform features product listings, machinery sales, user authentication, shopping cart functionality, and integrated communication tools.

## Architecture

The application follows a monorepo structure with three main modules:

- **Client**: React-based frontend application
- **Server**: Node.js/Express backend API
- **Shared**: TypeScript utilities and type definitions shared between client and server

## Tech Stack

### Frontend (Client)
- **React 18** with TypeScript
- **Vite** for build tooling
- **React Router** for client-side routing
- **Tailwind CSS** for styling
- **Radix UI** for accessible UI components
- **Axios** for API communication
- **React Hook Form** with Zod validation
- **Next Themes** for dark/light mode

### Backend (Server)
- **Node.js** with Express
- **TypeScript** for type safety
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcrypt** for password hashing
- **CORS** for cross-origin requests
- **OpenAI & Anthropic SDKs** for AI integration

### Shared
- **TypeScript** utilities and type definitions
- Reusable configurations and constants

## Project Structure

```
MachineHub-6448b4b/
├── client/                 # React frontend
│   ├── src/
│   │   ├── api/           # API service functions
│   │   ├── components/    # React components
│   │   ├── contexts/      # React contexts
│   │   ├── hooks/         # Custom React hooks
│   │   ├── pages/         # Page components
│   │   └── lib/           # Utilities
│   └── package.json
├── server/                 # Node.js backend
│   ├── config/            # Configuration files
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   └── utils/             # Utilities
├── shared/                 # Shared TypeScript modules
│   ├── config/            # Shared configurations
│   └── types/             # Type definitions
└── package.json           # Root package.json
```

## Features

### Core Functionality
- User registration and authentication
- Product catalog with filtering and search
- Machinery listings
- Shopping cart and checkout
- Quote request system
- News and events section
- Contact forms with WhatsApp integration

### Technical Features
- Responsive design with mobile support
- Dark/light theme toggle
- Protected routes and role-based access
- JWT token management
- Real-time notifications
- API error handling
- Form validation with Zod schemas

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- MongoDB database
- OpenAI API key (for AI features)
- Anthropic API key (for AI features)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd MachineHub-6448b4b
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create `.env` file in the `server` directory with:
```
DATABASE_URL=mongodb://localhost:27017/machinehub
PORT=3000
JWT_SECRET=your-secret-key
OPENAI_API_KEY=your-openai-key
ANTHROPIC_API_KEY=your-anthropic-key
```

4. Start the development servers:
```bash
npm run dev
```

This will start:
- Shared modules build (watch mode)
- Client development server (http://localhost:5173)
- Server development server (http://localhost:3000)

### Build for Production

```bash
# Build shared modules
npm run shared-build

# Build client
npm run client-install && cd client && npm run build

# Build server
npm run server-install && cd server && npm run build

# Start production servers
npm start
```

## Documentation

### Code Documentation

- **[Client Documentation](./client/README.md)**: Frontend architecture, components, state management, and development guide
- **[Server Documentation](./server/README.md)**: Backend architecture, database models, API endpoints, and implementation details
- **[Shared Module Documentation](./shared/README.md)**: Shared TypeScript utilities, types, and configurations

### API Documentation

The server provides RESTful APIs for user authentication, product management, order processing, and integrates with AI services for enhanced functionality.

- **[Complete API Reference](./docs/API.md)**: Detailed endpoint specifications, request/response formats, authentication, and usage examples
- **[Deployment Guide](./docs/DEPLOYMENT.md)**: Production deployment, server configuration, security, and monitoring

## Development

### Available Scripts

- `npm run dev` - Start all development servers
- `npm run client` - Start client development server
- `npm run server` - Start server development server
- `npm run shared-dev` - Start shared modules watch build
- `npm run lint` - Run ESLint on all modules
- `npm run debug` - Start server in debug mode

### Code Quality
- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting (via ESLint)

## Contributing

1. Follow the existing code style and TypeScript conventions
2. Write comprehensive tests for new features
3. Update documentation for API changes
4. Ensure all linting passes before committing

## License

ISC License

## Support

For support or questions, please use the contact form within the application or reach out via WhatsApp integration.