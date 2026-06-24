import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

import Navbar from "../components/Navbar";
import SummaryCards from "../components/SummaryCards";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

import { api } from "../services/api";

export default function DashboardPage() {
    const { user } = useAuth();

    const [transactions, setTransactions] = useState([]);
    const [summary, setSummary] = useState({
        totalIncome: 0,
        totalExpenses: 0,
        balance: 0,
    });

    const loadData = async () => {
        try {
            const txRes = await api.getTransactions();
            const sumRes = await api.getSummary();
            setTransactions(txRes.data);
            setSummary(sumRes.data);
        } catch (error) {
            console.error("Failed to load data:", error);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleAdd = async (data) => {
        try {
            await api.createTransaction(data);
            loadData();
        } catch (error) {
            console.error("Failed to add transaction:", error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.deleteTransaction(id);
            loadData();
        } catch (error) {
            console.error("Failed to delete transaction:", error);
        }
    };

    // Greeting based on time of day
    const hour = new Date().getHours();
    const greeting =
        hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

    return (
        <>
            <Navbar />

            <div className="dashboard">
                {/* Header */}
                <div className="dashboard-header">
                    <h1 className="dashboard-title">
                        {greeting}, {user?.name?.split(" ")[0] ?? "there"} 👋
                    </h1>
                    <p className="dashboard-subtitle">
                        Here's your financial overview for today.
                    </p>
                </div>

                {/* Summary Cards */}
                <SummaryCards summary={summary} />

                {/* Form + List in a 2-col grid */}
                <div className="dashboard-grid">
                    <TransactionForm onAdd={handleAdd} />
                    <TransactionList
                        transactions={transactions}
                        onDelete={handleDelete}
                    />
                </div>
            </div>
        </>
    );
}