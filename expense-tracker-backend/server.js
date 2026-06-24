import express from 'express';
import 'dotenv/config';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';
import cors from 'cors';

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
    res.send('Expense Tracker API is running');
});

app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});