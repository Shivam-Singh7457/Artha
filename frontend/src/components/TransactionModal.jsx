import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTransaction, editTransaction } from "../store/transactionsSlice";
import { useToast } from "./Toast";

const categories = [
  "Food & Dining","Transport","Entertainment","Shopping",
  "Health","Utilities","Education","Income","Investments",
];

const emptyForm = {
  description: "",
  category: "",
  type: "expense",
  amount: "",
  date: "",
  merchantImage: "",
};

export default function TransactionModal({ isOpen, onClose, editData }) {
  const dispatch = useDispatch();
  const toast = useToast();
  const { theme } = useSelector((s) => s.ui);
  const isDark = theme === "dark";

  const [form, setForm] = useState(emptyForm);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (editData) {
      const [d, m, y] = editData.date.split("-");
      setForm({
        ...editData,
        amount: editData.amount.toString(),
        date: `${y}-${m}-${d}`,
      });
    } else setForm(emptyForm);
  }, [editData, isOpen]);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      onClose();
    }, 250);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const [y, m, d] = form.date.split("-");
    const txn = {
      id: editData ? editData.id : `txn-${Date.now()}`,
      ...form,
      amount: Number(form.amount),
      date: `${d}-${m}-${y}`,
    };
    editData ? dispatch(editTransaction(txn)) : dispatch(addTransaction(txn));
    toast("Saved ✓");
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-start justify-center p-6 pt-24 ${isDark ? "dark" : "light"}`}>
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity"
        onClick={handleClose}
      />

      {/* Modal Content */}
      <div className={`modal-premium ${closing ? "scale-95 opacity-0" : "scale-100 opacity-100 opacity-transition"} ${isDark ? "dark" : "light"}`}>
        
        <h2 className="modal-premium-title">
          {editData ? "Edit Transaction" : "Add Transaction"}
        </h2>

        <form onSubmit={handleSubmit}>
          
          {/* Description */}
          <div className="form-group-premium">
            <label className="form-label-premium">Description</label>
            <input
              className="form-input-premium"
              placeholder="e.g. Netflix subscription"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>

          {/* Amount */}
          <div className="form-group-premium">
            <label className="form-label-premium">Amount (₹)</label>
            <input
              type="number"
              step="0.01"
              className="form-input-premium text-lg"
              placeholder="0.00"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              required
            />
          </div>

          {/* Type Selector */}
          <div className="form-group-premium">
            <label className="form-label-premium">Type</label>
            <select
              className="form-input-premium appearance-none cursor-pointer"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              required
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
              <option value="investment">Investment</option>
            </select>
          </div>

          {/* Category */}
          <div className="form-group-premium">
            <label className="form-label-premium">Category</label>
            <select
              className="form-input-premium appearance-none cursor-pointer"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              required
            >
              <option value="">Select Category</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Date */}
          <div className="form-group-premium">
            <label className="form-label-premium">Date</label>
            <input
              type="date"
              className="form-input-premium"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              required
            />
          </div>

          {/* Actions */}
          <div className="modal-actions-row">
            <button
              type="button"
              onClick={handleClose}
              className="btn-cancel-premium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-brand-save"
            >
              {editData ? "Save Changes" : "Save Transaction"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}