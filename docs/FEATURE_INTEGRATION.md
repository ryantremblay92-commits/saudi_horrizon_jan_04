# Saudi Horizon Feature Integration Documentation

## Overview

This document details the integration of three major features into the Saudi Horizon platform:
1. **Live Chat System** - Real-time messaging between users
2. **React Native Mobile App** - Cross-platform mobile application
3. **Shipping API Integration** - Automated shipping rates, labels, and tracking

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB
- React Native development environment
- Shippo API key (for shipping)
- Environment variables configured

### Installation

#### Backend Dependencies
```bash
cd server
npm install socket.io @types/socket.io shippo
```

#### Frontend Dependencies
```bash
cd client
npm install socket.io-client
```

#### Mobile App Setup
```bash
cd mobile/MachineHubMobile
npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs @react-native-async-storage/async-storage axios @react-native-community/netinfo react-native-vector-icons react-native-screens react-native-safe-area-context
```

## 🔧 Configuration

### Environment Variables
Add these to your `.env` file:

```env
# Shipping
SHIPPO_API_KEY=your_shippo_api_key
WAREHOUSE_ADDRESS={"name":"Your Warehouse","street1":"123 Main St","city":"Anytown","state":"CA","zip":"12345","country":"US"}

# Chat
CLIENT_URL=http://localhost:5173
```

## 📱 Live Chat System

### Architecture
- **Backend**: Socket.io server with JWT authentication
- **Frontend**: React context provider with WebSocket client
- **Database**: MongoDB collections for messages and conversations

### Database Models

#### ChatMessage
```typescript
interface IChatMessage {
  sender: mongoose.Types.ObjectId;
  receiver: mongoose.Types.ObjectId;
  content: string;
  timestamp: Date;
  read: boolean;
}
```

#### Conversation
```typescript
interface IConversation {
  participants: mongoose.Types.ObjectId[];
  lastMessage: mongoose.Types.ObjectId;
  updatedAt: Date;
}
```

### API Events

#### Server Events
- `new_message` - New message received

#### Client Events
- `send_message` - Send a message
  ```typescript
  socket.emit('send_message', { receiverId: string, content: string });
  ```

### Frontend Usage

```tsx
import { ChatProvider, useChat } from './contexts/ChatContext';

function App() {
  return (
    <ChatProvider>
      <Chat />
    </ChatProvider>
  );
}

function Chat() {
  const { messages, sendMessage } = useChat();

  const handleSend = (receiverId: string, content: string) => {
    sendMessage(receiverId, content);
  };

  return (
    <div>
      {messages.map(msg => (
        <div key={msg._id}>{msg.sender}: {msg.content}</div>
      ))}
    </div>
  );
}
```

## 📱 React Native Mobile App

### Project Structure
```
mobile/MachineHubMobile/
├── src/
│   ├── api/           # API service functions
│   ├── components/    # Reusable components
│   ├── screens/       # App screens
│   ├── navigation/    # Navigation setup
│   ├── context/       # React contexts
│   ├── utils/         # Utilities
│   └── types/         # TypeScript types
├── App.tsx           # Main app component
└── package.json
```

### Authentication Flow

#### Login Screen
```tsx
import { login } from '../api/auth';

const handleLogin = async (email: string, password: string) => {
  try {
    const response = await login(email, password);
    await AsyncStorage.setItem('accessToken', response.accessToken);
    navigation.replace('MainTabs');
  } catch (error) {
    Alert.alert('Login Failed', error.message);
  }
};
```

#### Offline Support

```typescript
import { OfflineManager } from '../utils/offlineStorage';

// Check online status
const isOnline = await OfflineManager.isOnline();

// Queue request for later sync
await OfflineManager.queueRequest('/api/orders', orderData);

// Process queued requests when online
await OfflineManager.processQueue();
```

#### Navigation Setup
```tsx
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

## 🚚 Shipping API Integration

### Supported Carriers
- FedEx
- UPS
- DHL
- USPS
- And more via Shippo

### Backend Services

#### ShippingService
```typescript
import { ShippingService } from '../services/shippingService';

// Get shipping rates
const rates = await ShippingService.getRates(fromAddress, toAddress, parcel);

// Create shipping label
const label = await ShippingService.createLabel(fromAddress, toAddress, parcel, rateId);

// Track package
const tracking = await ShippingService.trackPackage(trackingNumber, carrier);
```

#### Order Routes

##### Get Shipping Rates
```http
POST /api/orders/shipping-rates
Content-Type: application/json

{
  "orderId": "order_id_here"
}
```

##### Create Shipping Label
```http
POST /api/orders/create-label
Content-Type: application/json

{
  "orderId": "order_id_here",
  "rateId": "rate_id_from_shippo"
}
```

##### Track Package
```http
GET /api/orders/track/:trackingNumber?carrier=fedex
```

### Frontend Components

#### ShippingCalculator
```tsx
import { ShippingCalculator } from './components/ShippingCalculator';

function Checkout() {
  const handleRateSelected = (rate: ShippingRate) => {
    // Handle rate selection
    console.log('Selected rate:', rate);
  };

  return (
    <ShippingCalculator
      orderId={orderId}
      onRateSelected={handleRateSelected}
    />
  );
}
```

## 🔒 Security Features

### Authentication
- JWT tokens with refresh mechanism
- Secure WebSocket connections
- Token storage in AsyncStorage (mobile) and localStorage (web)

### API Security
- Request interceptors for automatic token injection
- Automatic token refresh on 401/403 errors
- CORS configuration for cross-origin requests

## 🗄️ Database Schema

### New Collections

#### chatmessages
```json
{
  "_id": "ObjectId",
  "sender": "ObjectId",
  "receiver": "ObjectId",
  "content": "String",
  "timestamp": "Date",
  "read": "Boolean"
}
```

#### conversations
```json
{
  "_id": "ObjectId",
  "participants": ["ObjectId"],
  "lastMessage": "ObjectId",
  "updatedAt": "Date"
}
```

#### orders (updated)
```json
{
  "_id": "ObjectId",
  "user": "ObjectId",
  "items": [{
    "product": "ObjectId",
    "quantity": "Number",
    "price": "Number"
  }],
  "totalAmount": "Number",
  "shippingAddress": {
    "name": "String",
    "street1": "String",
    "city": "String",
    "state": "String",
    "zip": "String",
    "country": "String"
  },
  "status": "String",
  "trackingNumber": "String"
}
```

## 🚀 Deployment

### Server Deployment
```bash
cd server
npm run build
npm start
```

### Client Deployment
```bash
cd client
npm run build
# Deploy dist/ folder to your web server
```

### Mobile App Deployment
```bash
cd mobile/MachineHubMobile
# For Android
npx react-native run-android

# For iOS
npx react-native run-ios

# Build for production
npx react-native build-android
npx react-native build-ios
```

## 🔧 Development

### Running the Development Environment
```bash
# Start server
cd server && npm run dev

# Start client
cd client && npm run dev

# Start mobile app
cd mobile/MachineHubMobile && npx react-native start
```

### Testing
```bash
# Server tests
cd server && npm test

# Client tests
cd client && npm test

# Mobile tests
cd mobile/MachineHubMobile && npm test
```

## 📈 Performance Considerations

### WebSocket Optimization
- Connection pooling for multiple users
- Message compression for large payloads
- Room-based message routing

### Mobile App Optimization
- Offline data caching
- Lazy loading of components
- Optimized image loading

### Shipping API Optimization
- Rate caching for repeated requests
- Batch processing for multiple shipments
- Error retry mechanisms

## 🐛 Troubleshooting

### Common Issues

#### WebSocket Connection Fails
- Check JWT token validity
- Verify CLIENT_URL environment variable
- Ensure Socket.io server is running

#### Shipping API Errors
- Verify SHIPPO_API_KEY
- Check address format requirements
- Validate parcel dimensions

#### Mobile App Build Issues
- Clear Metro cache: `npx react-native start --reset-cache`
- Clean Android: `cd android && ./gradlew clean`
- Reinstall node_modules if needed

## 📚 API Reference

### Chat Endpoints
- `socket.emit('send_message', data)` - Send message
- `socket.on('new_message', callback)` - Receive message

### Shipping Endpoints
- `POST /api/orders/shipping-rates` - Get rates
- `POST /api/orders/create-label` - Create label
- `GET /api/orders/track/:trackingNumber` - Track package

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout

## 🔮 Future Enhancements

### Chat Features
- File sharing and media messages
- Typing indicators
- Message encryption
- Group chats

### Mobile Features
- AR equipment scanning
- Push notifications
- Offline data synchronization
- Biometric authentication

### Shipping Features
- Multi-carrier label printing
- Automated tracking updates
- Return shipping integration
- Customs documentation

## 📞 Support

For technical support or questions about this integration:
- Check the codebase documentation
- Review server logs for errors
- Test API endpoints with Postman
- Verify environment configuration

## 📝 Changelog

### Version 1.0.0
- Initial integration of live chat, mobile app, and shipping APIs
- Complete backend and frontend implementation
- Mobile app with authentication and navigation
- Shipping integration with Shippo API
- Comprehensive documentation and setup guides