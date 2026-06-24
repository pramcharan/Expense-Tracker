const CATEGORY_EMOJI = {
    food: "🍔",
    transport: "🚗",
    salary: "💼",
    entertainment: "🎬",
    shopping: "🛍️",
    other: "📦",
};

export default function TransactionItem({ transaction, onDelete }) {
    const emoji = CATEGORY_EMOJI[transaction.category] ?? "📦";
    const isIncome = transaction.type === "income";

    const formattedDate = transaction.createdAt
        ? new Date(transaction.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
          })
        : "";

    return (
        <div className="tx-item">
            <div className={`tx-dot ${isIncome ? "income" : "expense"}`}>
                {emoji}
            </div>

            <div className="tx-info">
                <div className="tx-desc">{transaction.description}</div>
                <div className="tx-meta">
                    <span className="tx-category-badge">{transaction.category}</span>
                    {formattedDate && <span> · {formattedDate}</span>}
                </div>
            </div>

            <div className={`tx-amount ${isIncome ? "income" : "expense"}`}>
                {isIncome ? "+" : "-"}₹{transaction.amount.toFixed(2)}
            </div>

            <button
                className="tx-delete"
                onClick={() => onDelete(transaction._id)}
                title="Delete transaction"
            >
                🗑
            </button>
        </div>
    );
}