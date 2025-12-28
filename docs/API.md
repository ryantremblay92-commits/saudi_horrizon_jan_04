# Saudi Horizon API Reference

Complete API documentation for the Saudi Horizon B2B marketplace platform.

## Base URL
```
Development: http://localhost:3000
Production: https://api.machinehub.example.com
```

## Authentication

All API requests require authentication except for authentication endpoints themselves. Include the JWT access token in the Authorization header:

```
Authorization: Bearer <access_token>
```

### Token Refresh
When access tokens expire (after 1 day), use the refresh endpoint to get new tokens:

```javascript
const response = await fetch('/api/auth/refresh', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ refreshToken })
});
```

## Endpoints

### Authentication

#### GET /api/auth/config
Get authentication configuration.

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

#### POST /api/auth/login
Authenticate user with email and password.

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
  "_id": "user_id",
  "email": "user@example.com",
  "role": "user",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z",
  "accessToken": "jwt_access_token",
  "refreshToken": "jwt_refresh_token"
}
```

#### POST /api/auth/register
Create new user account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:** Same as login

#### POST /api/auth/logout
Log out current user.

**Response:**
```json
{
  "message": "User logged out successfully."
}
```

#### POST /api/auth/refresh
Refresh access token.

**Request:**
```json
{
  "refreshToken": "refresh_token_string"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "user_id",
    "email": "user@example.com",
    "role": "user",
    "accessToken": "new_access_token",
    "refreshToken": "new_refresh_token"
  }
}
```

#### GET /api/auth/me
Get current user information.

**Response:**
```json
{
  "_id": "user_id",
  "email": "user@example.com",
  "role": "user",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### Products API

#### GET /api/products
Get paginated list of products with optional filtering.

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 20)
- `category` (string): Filter by category
- `brand` (string): Filter by brand
- `minPrice` (number): Minimum price filter
- `maxPrice` (number): Maximum price filter
- `search` (string): Search query

**Response:**
```json
{
  "products": [
    {
      "id": "prod_1",
      "name": "Hydraulic Pump",
      "description": "High-quality hydraulic pump for construction equipment",
      "price": 2500.00,
      "brand": "Caterpillar",
      "category": "Hydraulics",
      "imageUrl": "/images/products/pump.jpg",
      "inStock": true,
      "rating": 4.5,
      "compatibility": ["CAT320", "CAT330"]
    }
  ],
  "total": 150,
  "page": 1,
  "limit": 20,
  "totalPages": 8
}
```

#### GET /api/products/:id
Get detailed product information.

**Response:**
```json
{
  "id": "prod_1",
  "name": "Hydraulic Pump",
  "description": "High-quality hydraulic pump for construction equipment",
  "price": 2500.00,
  "brand": "Caterpillar",
  "category": "Hydraulics",
  "images": ["/images/products/pump-1.jpg", "/images/products/pump-2.jpg"],
  "specifications": {
    "flowRate": "50 GPM",
    "pressure": "3000 PSI",
    "weight": "45 lbs"
  },
  "compatibility": ["CAT320", "CAT330"],
  "warranty": "2 years",
  "inStock": true,
  "rating": 4.5,
  "reviews": 23
}
```

### Categories API

#### GET /api/categories
Get all product categories with metadata.

**Response:**
```json
[
  {
    "id": "cat_1",
    "name": "Hydraulics",
    "description": "Hydraulic components and systems",
    "icon": "hydraulic-icon.svg",
    "image": "/images/categories/hydraulics.jpg",
    "productCount": 45,
    "subcategories": [
      {
        "id": "sub_1",
        "name": "Pumps",
        "productCount": 15
      }
    ]
  }
]
```

### Machinery API

#### GET /api/machinery
Get machinery listings with filtering.

**Query Parameters:**
- `type` (string): Machinery type (excavator, bulldozer, etc.)
- `brand` (string): Brand filter
- `minPrice` (number): Minimum price
- `maxPrice` (number): Maximum price
- `condition` (string): new/used
- `location` (string): Location filter

**Response:**
```json
{
  "machinery": [
    {
      "id": "mach_1",
      "name": "Caterpillar 320 Excavator",
      "type": "Excavator",
      "brand": "Caterpillar",
      "model": "320",
      "year": 2020,
      "price": 250000.00,
      "condition": "used",
      "location": "Texas, USA",
      "imageUrl": "/images/machinery/cat320.jpg",
      "specifications": {
        "engine": "C4.4 ACERT",
        "power": "110 HP",
        "weight": "52000 lbs"
      }
    }
  ],
  "total": 25
}
```

#### GET /api/machinery/:id
Get detailed machinery information.

**Response:** Detailed machinery object with specifications, images, and contact information.

### Orders API

#### POST /api/orders
Create new order.

**Request:**
```json
{
  "items": [
    {
      "productId": "prod_1",
      "quantity": 2,
      "price": 2500.00
    }
  ],
  "shippingAddress": {
    "street": "123 Main St",
    "city": "Houston",
    "state": "TX",
    "zipCode": "77001",
    "country": "USA"
  },
  "billingAddress": {
    "street": "123 Main St",
    "city": "Houston",
    "state": "TX",
    "zipCode": "77001",
    "country": "USA"
  },
  "paymentMethod": "bank_transfer"
}
```

**Response:**
```json
{
  "orderId": "ord_123",
  "status": "pending",
  "total": 5000.00,
  "createdAt": "2024-01-01T10:00:00.000Z"
}
```

#### GET /api/orders
Get user's order history.

**Response:**
```json
{
  "orders": [
    {
      "id": "ord_123",
      "status": "shipped",
      "total": 5000.00,
      "createdAt": "2024-01-01T10:00:00.000Z",
      "items": [
        {
          "productId": "prod_1",
          "name": "Hydraulic Pump",
          "quantity": 2,
          "price": 2500.00
        }
      ]
    }
  ],
  "total": 5
}
```

#### GET /api/orders/:id
Get specific order details.

### Quotes API

#### POST /api/quotes
Submit quote request.

**Request:**
```json
{
  "items": [
    {
      "productId": "prod_1",
      "quantity": 10,
      "requirements": "Custom specifications needed"
    }
  ],
  "company": "ABC Construction",
  "contactPerson": "John Doe",
  "phone": "+1234567890",
  "notes": "Urgent requirement"
}
```

**Response:**
```json
{
  "quoteId": "quote_123",
  "status": "pending",
  "estimatedResponse": "2-3 business days"
}
```

#### GET /api/quotes
Get user's quote requests.

**Response:**
```json
{
  "quotes": [
    {
      "id": "quote_123",
      "status": "quoted",
      "total": 22500.00,
      "createdAt": "2024-01-01T10:00:00.000Z",
      "items": [...]
    }
  ]
}
```

### News & Events API

#### GET /api/news
Get news articles.

**Query Parameters:**
- `limit` (number): Number of articles (default: 10)
- `category` (string): News category filter

**Response:**
```json
{
  "news": [
    {
      "id": "news_1",
      "title": "New Emission Standards for Construction Equipment",
      "summary": "Industry update on upcoming emission regulations...",
      "content": "Full article content...",
      "category": "Industry News",
      "publishedAt": "2024-01-01T09:00:00.000Z",
      "imageUrl": "/images/news/emissions.jpg"
    }
  ]
}
```

#### GET /api/events
Get trade fair and event information.

**Response:**
```json
{
  "events": [
    {
      "id": "event_1",
      "title": "CONEXPO 2024",
      "description": "International Construction Equipment Exposition",
      "date": "2024-03-15T00:00:00.000Z",
      "location": "Las Vegas, NV",
      "booth": "B-123",
      "website": "https://conexpo.com"
    }
  ]
}
```

## Error Handling

All API errors follow a consistent format:

```json
{
  "message": "Error description",
  "error": "Detailed error information"
}
```

### Common HTTP Status Codes

- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (invalid/missing token)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found
- `429`: Too Many Requests (rate limited)
- `500`: Internal Server Error

## Rate Limiting

API endpoints are rate limited to prevent abuse:
- Authentication endpoints: 10 requests per minute
- General endpoints: 100 requests per minute
- File uploads: 5 requests per minute

Rate limit headers are included in responses:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1638360000
```

## File Uploads

For endpoints that accept file uploads, use `multipart/form-data` encoding:

```javascript
const formData = new FormData();
formData.append('file', fileInput.files[0]);
formData.append('metadata', JSON.stringify({ description: 'Product image' }));

fetch('/api/upload', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`
  },
  body: formData
});
```

## WebSocket Support

Real-time features use WebSocket connections for:
- Live chat support
- Order status updates
- Price alerts
- Inventory notifications

Connect to: `ws://localhost:3000/ws`

## SDKs and Libraries

### JavaScript/TypeScript Client
```javascript
import { MachineHubAPI } from '@machinehub/api-client';

const client = new MachineHubAPI({
  baseURL: 'http://localhost:3000',
  token: 'your_jwt_token'
});

// Authenticate
const user = await client.auth.login('email@example.com', 'password');

// Get products
const products = await client.products.list({ category: 'hydraulics' });
```

## Versioning

API versioning uses URL prefixes:
- Current version: No prefix (v1)
- Future versions: `/v2/endpoint`

## Support

For API support:
- Check this documentation first
- Review the [GitHub Issues](https://github.com/machinehub/api/issues) for known problems
- Contact support at api@machinehub.example.com

## Changelog

### Version 1.0.0
- Initial API release
- Basic CRUD operations for all resources
- JWT authentication
- Rate limiting
- Comprehensive error handling