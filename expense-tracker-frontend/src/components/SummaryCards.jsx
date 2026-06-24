const CATEGORY_EMOJI = {
    food: "🍔",
    transport: "🚗",
    salary: "💼",
    entertainment: "🎬",
    shopping: "🛍️",
    other: "📦",
};

export default function SummaryCards({ summary }) {
    return (
        <div className="summary-grid">
            <div className="summary-card income">
                <div className="summary-card-icon">📈</div>
                <div className="summary-card-label">Total Income</div>
                <div className="summary-card-value">
                    ₹{summary.totalIncome.toFixed(2)}
                </div>
            </div>

            <div className="summary-card expenses">
                <div className="summary-card-icon">📉</div>
                <div className="summary-card-label">Total Expenses</div>
                <div className="summary-card-value">
                    ₹{summary.totalExpenses.toFixed(2)}
                </div>
            </div>

            <div className="summary-card balance">
                <div className="summary-card-icon">💰</div>
                <div className="summary-card-label">Balance</div>
                <div className="summary-card-value">
                    ₹{summary.balance.toFixed(2)}
                </div>
            </div>
        </div>
    );
}