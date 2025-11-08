import React, { useEffect, useState } from "react";
import TransactionCard from "./components/TransactionCard";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/transactions.json")
      .then((res) => res.json())
      .then((data) => {
        setTransactions(data);
        setLoading(false);
      })
      .catch((err) => console.error("Error loading transactions:", err));
  }, []);

  if (loading) return <p className="loading">Carregando extrato...</p>;

  const totalCredit = transactions
    .filter((t) => t.amount > 0)
    .reduce((s, t) => s + t.amount, 0);
  const totalDebit = transactions
    .filter((t) => t.amount < 0)
    .reduce((s, t) => s + t.amount, 0);

  return (
    <div className="app">
      <header className="header">
        <h1>Extrato Bancário - TechMarket</h1>
        <div className="summary">
          <p>Entradas: <span className="credit">{totalCredit.toLocaleString("pt-BR",{style: "currency", currency: "BRL"})}</span></p>
          <p>Saídas: <span className="debit">{totalDebit.toLocaleString("pt-BR",{style: "currency", currency: "BRL"})}</span></p>
        </div>
      </header>

      <section id="transactions-list">
        {transactions.map((tx, i) => (
          <TransactionCard key={i} tx={tx} />
        ))}
      </section>
    </div>
  );
}

export default App;