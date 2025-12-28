# Saudi Horizon Client

The React-based frontend application for the Saudi Horizon B2B marketplace platform.

## Overview

The client application provides a modern, responsive user interface for browsing heavy equipment spare parts and machinery, managing user accounts, processing orders, and handling quote requests.

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **React Router** for client-side routing
- **Tailwind CSS** for utility-first styling
- **Radix UI** components for accessible UI primitives
- **Axios** for HTTP requests
- **React Hook Form** with Zod for form validation
- **Next Themes** for theme management

## Project Structure

```
client/
├── src/
│   ├── api/              # API service functions and types
│   │   ├── api.ts        # Axios instance and interceptors
│   │   ├── auth.ts       # Authentication API calls
│   │   ├── cart.ts       # Shopping cart local storage utilities
│   │   ├── categories.ts # Product category API
│   │   ├── machinery.ts  # Machinery listings API
│   │   ├── news.ts       # News and events API
│   │   ├── orders.ts     # Order management API
│   │   ├── products.ts   # Product catalog API
│   │   └── quotes.ts     # Quote request API
│   ├── components/       # React components
│   │   ├── ui/           # Reusable UI components (Radix UI based)
│   │   ├── FilterSidebar.tsx    # Product filtering sidebar
│   │   ├── Footer.tsx           # Site footer
│   │   ├── Header.tsx           # Site header with navigation
│   │   ├── Layout.tsx           # Main layout wrapper
│   │   ├── MachineryCard.tsx    # Machinery listing card
│   │   ├── ProductCard.tsx      # Product listing card
│   │   ├── ProtectedRoute.tsx   # Route protection component
│   │   ├── QuickInquiryDialog.tsx # WhatsApp inquiry modal
│   │   └── WhatsAppButton.tsx   # WhatsApp contact button
│   ├── contexts/         # React context providers
│   │   └── AuthContext.tsx # Authentication state management
│   ├── hooks/            # Custom React hooks
│   │   ├── useMobile.tsx # Mobile viewport detection
│   │   └── useToast.ts   # Toast notification hook
│   ├── lib/              # Utility libraries
│   │   └── utils.ts      # Class name utilities
│   ├── pages/            # Page components
│   │   ├── About.tsx     # About page
│   │   ├── Cart.tsx      # Shopping cart page
│   │   ├── Checkout.tsx  # Checkout process
│   │   ├── Contact.tsx   # Contact form page
│   │   ├── Home.tsx      # Landing page
│   │   ├── Login.tsx     # User login
│   │   ├── Machinery.tsx # Machinery listings
│   │   ├── MachineryDetail.tsx # Machinery detail page
│   │   ├── News.tsx      # News and events
│   │   ├── ProductDetail.tsx # Product detail page
│   │   ├── Products.tsx  # Product catalog
│   │   ├── Register.tsx  # User registration
│   │   └── BlankPage.tsx # Placeholder page
│   ├── App.tsx           # Main application component
│   ├── index.css         # Global styles
│   ├── main.tsx          # Application entry point
│   └── vite-env.d.ts     # Vite type definitions
├── public/               # Static assets
├── index.html            # HTML template
├── vite.config.ts        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies and scripts
```

## Key Features

### Authentication & User Management
- Login and registration forms
- JWT token-based authentication
- Protected routes for authenticated users
- OAuth integration support
- User context management

### Product Catalog
- Product listings with filtering and search
- Category-based organization
- Product detail pages
- Machinery listings
- Price range filtering
- Brand filtering

### Shopping & Commerce
- Local storage-based shopping cart
- Cart management (add, remove, update quantities)
- Checkout process with order/quote options
- Order history and tracking
- Quote request system

### UI/UX Features
- Responsive design for mobile and desktop
- Dark/light theme toggle
- Toast notifications
- Loading states and error handling
- Accessible components with Radix UI

### Communication
- WhatsApp integration for inquiries
- Contact forms
- Quick inquiry dialogs

## Component Architecture

### UI Components (Radix UI)
The application uses a comprehensive set of UI components built on Radix UI primitives, including:
- Form controls (Button, Input, Select, etc.)
- Layout components (Card, Dialog, Sheet, etc.)
- Navigation (Tabs, Accordion, etc.)
- Feedback (Toast, Alert, etc.)
- Data display (Table, Badge, etc.)

### Custom Components
- **Header**: Navigation bar with cart badge and theme toggle
- **Footer**: Site footer with contact information
- **Layout**: Main application layout wrapper
- **ProtectedRoute**: Route guard for authentication
- **ProductCard**: Product display with actions
- **FilterSidebar**: Product filtering interface

## API Integration

The client communicates with the backend API through service functions in the `api/` directory. Key integrations include:

- **Authentication**: Login, register, token refresh
- **Products**: Catalog browsing, search, filtering
- **Orders**: Order creation, tracking
- **Quotes**: Quote requests and management
- **News**: Content fetching for news and events

## State Management

- **AuthContext**: User authentication state and actions
- **Local Storage**: Cart persistence and user tokens
- **React Router**: Client-side routing state

## Development

### Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

### Environment Setup
The client proxies API requests to the backend server during development (configured in `vite.config.ts`).

### Styling
- Tailwind CSS for utility classes
- Custom CSS variables for theme colors
- Responsive design with mobile-first approach

## Build Process

1. **Development**: Vite provides fast HMR and hot reloading
2. **Production**: Optimized build with code splitting and minification
3. **Assets**: Static assets served from `public/` directory

## Browser Support

Modern browsers with ES2020 support (Chrome, Firefox, Safari, Edge).

## Contributing

When adding new components:
1. Use TypeScript for type safety
2. Follow the existing component patterns
3. Use Radix UI components where possible
4. Implement proper error handling
5. Add loading states for async operations
6. Ensure mobile responsiveness
7. Update this documentation