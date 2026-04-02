/**
 * Format a number as Indian Rupees with the Indian numbering system.
 * e.g. 123456 → "₹1,23,456"
 */
export function formatINR(amount) {
  const abs = Math.abs(amount);
  const formatted = abs.toLocaleString("en-IN", {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  });
  return `₹${formatted}`;
}

/**
 * Parse DD-MM-YYYY → Date object
 */
export function parseDate(dateStr) {
  const [d, m, y] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/**
 * Format DD-MM-YYYY → "05 Mar 2026"
 */
export function formatDatePretty(dateStr) {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const [d, m, y] = dateStr.split("-").map(Number);
  return `${String(d).padStart(2, "0")} ${months[m - 1]} ${y}`;
}

/**
 * Category → fixed color mapping
 */
export const categoryColors = {
  "Food & Dining": "#F97316",
  Transport: "#60A5FA",
  Entertainment: "#FF5F7E",
  Shopping: "#FB7185",
  Health: "#22D3A5",
  Utilities: "#60A5FA",
  Education: "#F97316",
  Income: "#22D3A5",
  Investments: "#FB7185",
};

/**
 * Generate a CSV string from an array of transactions.
 */
export function transactionsToCSV(transactions) {
  const headers = ["Date", "Description", "Category", "Type", "Amount (₹)"];
  const rows = transactions.map((t) =>
    [t.date, `"${t.description}"`, t.category, t.type, t.amount].join(",")
  );
  return [headers.join(","), ...rows].join("\n");
}

/**
 * Download a string as a file.
 */
export function downloadFile(content, filename, mime = "text/csv") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
