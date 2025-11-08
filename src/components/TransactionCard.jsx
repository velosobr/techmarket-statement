import React from "react";

export default function TransactionCard({ tx }) {
  const isCredit = tx.amount > 0;
  const isHighValue = Math.abs(tx.amount) > 5000;

  return (
    <div
      className={`transaction-card ${isCredit ? "credit" : "debit"} ${
        isHighValue ? "highlight" : ""
      }`}
    >
      <div className="tx-info">
        <p className="tx-date">{tx.date}</p>
        <p className="tx-desc">{tx.description}</p>
      </div>
      <p className="tx-amount">
        {tx.amount.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
      </p>
    </div>
  );
}