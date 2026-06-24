import { useState } from "react";

const CATEGORIES = [
    { value: "other", label: "Other", emoji: "📦" },
    { value: "food", label: "Food", emoji: "🍔" },
    { value: "transport", label: "Transport", emoji: "🚗" },
    { value: "salary", label: "Salary", emoji: "💼" },
    { value: "entertainment", label: "Entertainment", emoji: "🎬" },
    { value: "shopping", label: "Shopping", emoji: "🛍️" },
];

export default function TransactionForm({ onAdd }) {
    const [form, setForm] = useState({
        description: "",
        amount: "",
        type: "expense",
        category: "other",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd({ ...form, amount: Number(form.amount) });
        setForm({ description: "", amount: "", type: "expense", category: "other" });
    };

    return (
        <div className="panel">
            <div className="panel-header">
                <span className="panel-header-icon">➕</span>
                <h2 className="panel-title">Add Transaction</h2>
            </div>
            <div className="panel-body">
                <form onSubmit={handleSubmit} className="tx-form">
                    {/* Type toggle */}
                    <div className="type-toggle">
                        <button
                            type="button"
                            className={`type-btn ${form.type === "income" ? "active-income" : ""}`}
                            onClick={() => setForm({ ...form, type: "income" })}
                        >
                            📈 Income
                        </button>
                        <button
                            type="button"
                            className={`type-btn ${form.type === "expense" ? "active-expense" : ""}`}
                            onClick={() => setForm({ ...form, type: "expense" })}
                        >
                            📉 Expense
                        </button>
                    </div>

                    {/* Description */}
                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <input
                            className="form-input"
                            type="text"
                            placeholder="e.g. Grocery shopping"
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            required
                        />
                    </div>

                    {/* Amount */}
                    <div className="form-group">
                        <label className="form-label">Amount (₹)</label>
                        <input
                            className="form-input"
                            type="number"
                            placeholder="0.00"
                            min="0.01"
                            step="0.01"
                            value={form.amount}
                            onChange={(e) => setForm({ ...form, amount: e.target.value })}
                            required
                        />
                    </div>

                    {/* Category */}
                    <div className="form-group">
                        <label className="form-label">Category</label>
                        <select
                            className="form-select"
                            value={form.category}
                            onChange={(e) => setForm({ ...form, category: e.target.value })}
                        >
                            {CATEGORIES.map((cat) => (
                                <option key={cat.value} value={cat.value}>
                                    {cat.emoji} {cat.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button type="submit" className="btn-add">
                        ➕ Add Transaction
                    </button>
                </form>
            </div>
        </div>
    );
}