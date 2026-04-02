import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setBudget } from "../store/uiSlice";
import { useToast } from "./Toast";
import { formatINR } from "../utils/helpers";

const presets = [10000, 15000, 20000, 25000, 30000, 50000];

export default function BudgetModal({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const addToast = useToast();
  const { monthlyBudget, theme } = useSelector((s) => s.ui);
  const isDark = theme === "dark";
  const [value, setValue] = useState(monthlyBudget || "");

  if (!isOpen) return null;

  const handleSave = () => {
    const num = Number(value);
    if (!num || num <= 0) return;
    dispatch(setBudget(num));
    addToast(`Budget set to ${formatINR(num)} ✓`, "info");
    onClose();
  };

  const handleClear = () => {
    dispatch(setBudget(0));
    setValue("");
    addToast("Budget cleared", "info");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 overlay-enter" onClick={onClose} />
      <div className={`budget-modal ${isDark ? "dark" : "light"}`}>
        {/* Header */}
        <div className="budget-modal-header">
          <div className="budget-modal-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          <div>
            <h3 className="budget-modal-title">Set Monthly Budget</h3>
            <p className="budget-modal-sub">Control your spending with a limit</p>
          </div>
        </div>

        {/* Current budget display */}
        {monthlyBudget > 0 && (
          <div className="budget-current">
            <span className="budget-current-label">Current budget</span>
            <span className="budget-current-value">{formatINR(monthlyBudget)}</span>
          </div>
        )}

        {/* Input */}
        <div className="budget-input-wrap">
          <span className="budget-currency">₹</span>
          <input
            type="number"
            id="budget-input"
            className={`budget-input ${isDark ? "dark" : "light"}`}
            placeholder="Enter amount"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            autoFocus
          />
        </div>

        {/* Preset pills */}
        <div className="budget-presets">
          {presets.map((p) => (
            <button
              key={p}
              onClick={() => setValue(p)}
              className={`budget-preset-pill ${Number(value) === p ? "active" : ""}`}
            >
              {formatINR(p)}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="budget-actions">
          {monthlyBudget > 0 && (
            <button onClick={handleClear} className="budget-clear-btn">
              Clear Budget
            </button>
          )}
          <div className="flex-1" />
          <button onClick={onClose} className={`budget-cancel-btn ${isDark ? "dark" : "light"}`}>
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="budget-save-btn"
            disabled={!value || Number(value) <= 0}
          >
            Save Budget
          </button>
        </div>
      </div>
    </div>
  );
}
