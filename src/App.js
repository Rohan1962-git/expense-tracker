import React, { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseChart from "./components/ExpenseChart";
import ExportData from "./components/ExportData";

function App() {
  // Load saved expenses from localStorage OR empty array
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  // Save expenses whenever they change
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-center">💰 Expense Tracker Dashboard</h1>
      
      {/* Add new expense */}
      <ExpenseForm setExpenses={setExpenses} />
      
      {/* Show list of expenses */}
      <ExpenseList expenses={expenses} setExpenses={setExpenses} />
      
      {/* Show chart */}
      <ExpenseChart expenses={expenses} />
      
      {/* Export data */}
      <div className="flex justify-center mt-4">
        <ExportData expenses={expenses} />
      </div>
    </div>
  );
}

export default App;
