import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  deleteTransaction,
  setFilter,
  resetFilters,
} from "../store/transactionsSlice";
import { formatINR, parseDate, formatDatePretty, transactionsToCSV, downloadFile, categoryColors } from "../utils/helpers";
import { MerchantAvatar } from "../components/MerchantImage";
import TransactionModal from "../components/TransactionModal";
import { useToast } from "../components/Toast";

const allCategories = [
  "Food & Dining", "Transport", "Entertainment", "Shopping",
  "Health", "Utilities", "Education", "Income", "Investments",
];

/* Category → pastel background for icon circle */
const categoryBg = {
  "Food & Dining": "#FFF3E8",
  Transport: "#FFF3E8",
  Entertainment: "#FFE8EC",
  Shopping: "#FFF3E8",
  Health: "#E8FFF5",
  Utilities: "#E8F0FF",
  Education: "#F0E8FF",
  Income: "#E8FFF5",
  Investments: "#F0E8FF",
};

/* Category → pill styles */
const categoryPillBg = {
  "Food & Dining": "#FFF3E8",
  Transport: "#FFF3E8",
  Entertainment: "#FFE8EC",
  Shopping: "#FFF3E8",
  Health: "#E8FFF5",
  Utilities: "#E8F0FF",
  Education: "#F0E8FF",
  Income: "#E8FFF5",
  Investments: "#F0E8FF",
};

/* Left border accent color per type */
const borderAccent = {
  income: "#1D9E75",
  expense: "#D85A30",
  investment: "#534AB7",
};

export default function Transactions() {
  const dispatch = useDispatch();
  const addToast = useToast();
  const { items, filters } = useSelector((s) => s.transactions);
  const { role, theme } = useSelector((s) => s.ui);
  const isDark = theme === "dark";
  const isAdmin = role === "admin";

  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // ── Filtering ──
  let filtered = [...items];
  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(
      (t) => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
    );
  }
  if (filters.category.length > 0) {
    filtered = filtered.filter((t) => filters.category.includes(t.category));
  }
  if (filters.type !== "all") {
    filtered = filtered.filter((t) => t.type === filters.type);
  }
  if (filters.dateFrom) {
    const from = new Date(filters.dateFrom);
    filtered = filtered.filter((t) => parseDate(t.date) >= from);
  }
  if (filters.dateTo) {
    const to = new Date(filters.dateTo);
    filtered = filtered.filter((t) => parseDate(t.date) <= to);
  }

  // ── Sorting ──
  filtered.sort((a, b) => {
    let cmp = filters.sortBy === "date"
      ? parseDate(a.date) - parseDate(b.date)
      : a.amount - b.amount;
    return filters.sortOrder === "desc" ? -cmp : cmp;
  });

  // ── Pagination ──
  const perPage = 10;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const page = Math.min(filters.page, totalPages);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const handleDelete = (id) => {
    dispatch(deleteTransaction(id));
    setConfirmDelete(null);
    addToast("Transaction deleted ✓", "error");
  };

  const handleExport = () => {
    const csv = transactionsToCSV(filtered);
    downloadFile(csv, "Artha-transactions.csv");
    addToast("CSV exported successfully ✓", "info");
  };

  const inputClass = `txn-filter-input ${isDark ? "dark" : "light"}`;

  return (
    <div className="txn-page">
      {/* Header */}
      <div className="txn-page-header">
        <div>
          <h1 className="txn-page-title">Transactions</h1>
          <p className="txn-page-subtitle">
            Showing {filtered.length} of {items.length} entries
          </p>
        </div>
        <div className="txn-page-actions">
          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`txn-action-btn ${isDark ? "dark" : "light"}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
            Filters
          </button>
          {isAdmin && (
            <button id="export-csv" onClick={handleExport} className={`txn-action-btn ${isDark ? "dark" : "light"}`}>
              Export CSV
            </button>
          )}
          {isAdmin && (
            <button
              id="add-transaction"
              onClick={() => { setEditData(null); setModalOpen(true); }}
              className="txn-add-btn"
            >
              + Add
            </button>
          )}
        </div>
      </div>

      {/* Collapsible Filters */}
      {showFilters && (
        <div className={`txn-filters-bar ${isDark ? "dark" : "light"}`}>
          <input
            id="txn-search"
            type="text"
            placeholder="Search description…"
            value={filters.search}
            onChange={(e) => dispatch(setFilter({ key: "search", value: e.target.value }))}
            className={inputClass}
          />
          <select
            id="txn-category-filter"
            value=""
            onChange={(e) => {
              const val = e.target.value;
              if (val && !filters.category.includes(val)) {
                dispatch(setFilter({ key: "category", value: [...filters.category, val] }));
              }
            }}
            className={inputClass}
          >
            <option value="">+ Category</option>
            {allCategories.filter((c) => !filters.category.includes(c)).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {filters.category.map((c) => (
            <span key={c} className="txn-chip"
              onClick={() => dispatch(setFilter({ key: "category", value: filters.category.filter((x) => x !== c) }))}>
              {c} ✕
            </span>
          ))}

          <div className="txn-type-pills">
            {["all", "income", "expense", "investment"].map((t) => (
              <button key={t}
                onClick={() => dispatch(setFilter({ key: "type", value: t }))}
                className={`txn-type-pill ${filters.type === t ? "active" : ""}`}>
                {t}
              </button>
            ))}
          </div>

          <button onClick={() => dispatch(resetFilters())} className="txn-clear-btn">Clear</button>
        </div>
      )}

      {/* Transaction Cards */}
      {paginated.length === 0 ? (
        <div className={`txn-empty ${isDark ? "dark" : "light"}`}>
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8885A8" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <p>No transactions found</p>
          <button onClick={() => dispatch(resetFilters())} className="txn-clear-btn">Clear Filters</button>
        </div>
      ) : (
        <div className="txn-card-list">
          {paginated.map((txn) => {
            const catColor = categoryColors[txn.category] || "#FB7185";
            const bgColor = categoryBg[txn.category] || "#F0E8FF";
            const pillBg = categoryPillBg[txn.category] || "#F0E8FF";
            const accent = borderAccent[txn.type] || "#534AB7";

            return (
              <div
                key={txn.id}
                className={`txn-card ${isDark ? "dark" : "light"}`}
                style={{ borderLeftColor: accent }}
              >
                {/* Icon */}
                <div className="txn-card-icon" style={{ background: bgColor }}>
                  <MerchantAvatar
                    src={txn.merchantImage}
                    name={txn.description}
                    category={txn.category}
                    size={32}
                  />
                </div>

                {/* Info */}
                <div className="txn-card-info">
                  <p className="txn-card-desc">
                    {txn.description.replace(/ - /g, " — ")}
                  </p>
                  <p className="txn-card-date">{formatDatePretty(txn.date)}</p>
                </div>

                {/* Amount + Category */}
                <div className="txn-card-right">
                  <p className={`txn-card-amount ${txn.type}`}>
                    {txn.type === "income" ? "+" : txn.type === "expense" ? "−" : ""}
                    {formatINR(txn.amount)}
                  </p>
                  <span className="txn-card-pill" style={{ background: pillBg, color: catColor }}>
                    {txn.category}
                  </span>
                </div>

                {/* Admin actions */}
                {isAdmin && (
                  <div className="txn-card-actions">
                    <button
                      onClick={() => { setEditData(txn); setModalOpen(true); }}
                      className="txn-card-action-btn edit"
                      title="Edit"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button
                      onClick={() => setConfirmDelete(txn.id)}
                      className="txn-card-action-btn delete"
                      title="Delete"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {paginated.length > 0 && (
        <div className="txn-pagination">
          <p className="txn-pagination-text">
            Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length}
          </p>
          <div className="txn-pagination-btns">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => dispatch(setFilter({ key: "page", value: p }))}
                className={`txn-page-btn ${p === page ? "active" : ""}`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Confirm Delete Dialog */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 overlay-enter" onClick={() => setConfirmDelete(null)} />
          <div className={`txn-confirm-dialog ${isDark ? "dark" : "light"}`}>
            <p className="txn-confirm-title">Delete Transaction?</p>
            <p className="txn-confirm-sub">This action cannot be undone.</p>
            <div className="flex gap-2 justify-end">
              <button onClick={() => setConfirmDelete(null)} className={`txn-action-btn ${isDark ? "dark" : "light"}`}>
                Cancel
              </button>
              <button onClick={() => handleDelete(confirmDelete)} className="txn-delete-confirm-btn">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal */}
      <TransactionModal isOpen={modalOpen} onClose={() => setModalOpen(false)} editData={editData} />
    </div>
  );
}
