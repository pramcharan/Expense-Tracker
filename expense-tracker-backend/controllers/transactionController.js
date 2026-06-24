import Transaction from '../models/Transaction.js';

export const getTransactions = async (req, res, next) => {
    try {
        // req.user.id comes from JWT — set by protect middleware
        const transactions = await Transaction
            .find({ user: req.user.id })   // only THIS user's transactions
            .sort({ date: -1 });           // newest first

        res.status(200).json(transactions);
    } catch (err) {
        next(err);
    }
};

export const createTransaction = async (req, res, next) => {
    try {
        const transaction = await Transaction.create({
            ...req.body,
            user: req.user.id    // attach the logged-in user's ID
        });
        res.status(201).json(transaction);
    } catch (err) {
        next(err);
    }
};

export const deleteTransaction = async (req, res, next) => {
    try {
        const transaction = await Transaction.findById(req.params.id);
        if (!transaction) {
            return res.status(404).json({ message: 'Transaction not found' });
        }
        await transaction.deleteOne();
        res.status(200).json({ message: 'Transaction deleted successfully' });
    } catch (err) {
        next(err);
    }
};

export const getSummary = async (req, res, next) => {
    try {
        const transactions = await Transaction
            .find({ user: req.user.id });

        const totalIncome = transactions
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0);

        const totalExpenses = transactions
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0);

        res.status(200).json({
            totalIncome,
            totalExpenses,
            balance: totalIncome - totalExpenses
        });
    } catch (err) {
        next(err);
    }
};
