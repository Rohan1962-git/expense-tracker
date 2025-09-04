import React from "react";
import { saveAs } from "file-saver";

export default function ExportData({ expenses }) {
  const exportCSV = () => {
    const csv = [
      ["Title", "Amount", "Category", "Date"],
      ...expenses.map((e) => [e.title, e.amount, e.category, e.date]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "expenses.csv");
  };

  return (
    <button
      onClick={exportCSV}
      className="bg-green-500 text-white px-4 py-2 rounded"
    >
      Export CSV
    </button>
  );
}
