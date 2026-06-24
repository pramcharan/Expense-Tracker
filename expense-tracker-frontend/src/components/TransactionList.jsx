import TransactionItem from "./TransactionItem";

export default function TransactionList({ transactions, onDelete }) {
    return (
        <div className="panel">
            <div className="panel-header">
                <span className="panel-header-icon">📋</span>
                <h2 className="panel-title">Transactions</h2>
            </div>

            <div className="tx-list">
                {transactions.length === 0 ? (
                    <div className="tx-empty">
                        <div className="tx-empty-icon">🧾</div>
                        <p className="tx-empty-text">No transactions yet. Add one above!</p>
                    </div>
                ) : (
                    transactions.map((transaction) => (
                        <TransactionItem
                            key={transaction._id}
                            transaction={transaction}
                            onDelete={onDelete}
                        />
                    ))
                )}
            </div>
        </div>
    );
}