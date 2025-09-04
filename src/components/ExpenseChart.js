import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function ExpenseChart({ expenses }) {
  const categories = ["Food", "Travel", "Shopping", "Other"];
  const data = categories.map((cat) => ({
    name: cat,
    value: expenses.filter((e) => e.category === cat)
                   .reduce((acc, cur) => acc + cur.amount, 0),
  }));

  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042"];

  return (
    <div className="flex justify-center mb-6">
      <PieChart width={300} height={300}>
        <Pie data={data} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}
