import express from 'express';
import { Request, Response } from 'express';
import adminRoutes from './adminRoutes';
import authRoutes from './authRoutes';
import orderRoutes from './orderRoutes';
import chatbotRoutes from './chatbotRoutes';

const router = express.Router();

// Root path response
router.get("/", (req: Request, res: Response) => {
  res.status(200).send("Welcome to Your Website!");
});

router.get("/ping", (req: Request, res: Response) => {
  res.status(200).send("pong");
});

// API routes
router.use('/admin', adminRoutes);
router.use('/auth', authRoutes);
router.use('/orders', orderRoutes);
router.use('/chatbot', chatbotRoutes);

export default router;