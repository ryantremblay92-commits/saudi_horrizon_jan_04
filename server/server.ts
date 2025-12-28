import dotenv from 'dotenv';
import express from 'express';
import { Request, Response } from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import basicRoutes from './routes/index';
import authRoutes from './routes/authRoutes';
import orderRoutes from './routes/orderRoutes';
import chatbotRoutes from './routes/chatbotRoutes';
import productRoutes from './routes/productRoutes'; // Import product routes
import { connectDB } from './config/database';
import cors from 'cors';
import User from './models/User';
import ChatMessage from './models/ChatMessage';

// Load environment variables
dotenv.config();

if (!process.env.DATABASE_URL) {
  console.error("Error: DATABASE_URL variables in .env missing.");
  process.exit(-1);
}

const app = express();
const port = process.env.PORT || 3000;

// Pretty-print JSON responses
app.enable('json spaces');
// We want to be consistent with URL paths, so we enable strict routing
app.enable('strict routing');

app.use(cors({}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
connectDB();

const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

// Socket middleware for authentication
io.use(async (socket, next) => {
  const token = socket.handshake.auth.token;
  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
      socket.data.userId = decoded.sub;
      socket.data.user = await User.findById(decoded.sub);
    } catch (error) {
      return next(new Error('Authentication failed'));
    }
  }
  next();
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.data.userId);

  // Join user's room for private messages
  socket.join(`user_${socket.data.userId}`);

  // Handle new message
  socket.on('send_message', async (data) => {
    const message = new ChatMessage({
      sender: socket.data.userId,
      receiver: data.receiverId,
      content: data.content,
      timestamp: new Date()
    });
    await message.save();

    // Emit to receiver
    io.to(`user_${data.receiverId}`).emit('new_message', message);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.data.userId);
  });
});

// Basic Routes
app.use(basicRoutes);
// Authentication Routes
app.use('/api/auth', authRoutes);
// Order Routes
app.use('/api/orders', orderRoutes);
// Chatbot Routes
app.use('/api/chat', chatbotRoutes);
// Product Routes
app.use('/api/products', productRoutes);

// If no routes handled the request, it's a 404
app.use((req: Request, res: Response) => {
  res.status(404).send("Page not found.");
});

// Error handling
app.use((err: Error, req: Request, res: Response) => {
  console.error(`Unhandled application error: ${err.message}`);
  console.error(err.stack);
  res.status(500).send("There was an error serving your request.");
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
