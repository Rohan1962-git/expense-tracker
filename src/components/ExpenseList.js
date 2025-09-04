import React from "react";
import { FaTrash } from "react-icons/fa";

export default function ExpenseList({ expenses, setExpenses }) {
  const handleDelete = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  return (
    <ul className="mb-6">
      {expenses.map((exp) => (
        <li key={exp.id} className="flex justify-between items-center border-b py-2">
          <span>{exp.title} - ₹{exp.amount} ({exp.category})</span>
          <button onClick={() => handleDelete(exp.id)} className="text-red-500">
            <FaTrash />
          </button>
        </li>
      ))}
    </ul>
  );
}
