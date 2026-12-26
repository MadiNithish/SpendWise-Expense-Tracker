import dns from 'dns';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';

// Configure DNS before connecting to MongoDB
dns.setServers(['8.8.8.8', '8.8.4.4']);

dotenv.config();

const app = express();

// Allow local and deployed frontend origins
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map(origin => origin.trim());

app.use(cors({
  origin: allowedOrigins
}));

app.use(express.json());

// Root route
app.get('/', (_req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Welcome to SpendWise API!',
    health: '/api/health'
  });
});

app.get('/api/health', (_req, res) =>
  res.json({ status: 'ok', message: 'SpendWise API is running' })
);

app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () =>
      console.log(`SpendWise API listening on ${PORT}`)
    );
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  });
