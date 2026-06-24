import express from 'express';
import { getTransactions, createTransaction, deleteTransaction, getSummary } from '../controllers/transactionController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/', getTransactions);
router.post('/', createTransaction);
router.delete('/:id', deleteTransaction);
router.get('/summary', getSummary);

export default router;