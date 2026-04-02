import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-[#431407]/40 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        className={`relative w-full max-w-[650px] rounded-[28px] bg-white shadow-[0_20px_60px_rgba(251, 113, 133,0.15)] border border-[#FFEDD5] transition duration-300 ${
          closing ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
      >

        {/* HEADER */}
        <div className="flex justify-between items-center px-8 pt-8 pb-6 border-b border-[#FFFAF5]">
          <div className="flex items-center gap-4">
            <div className="w-[56px] h-[56px] rounded-[16px] bg-gradient-to-br from-[#FB7185] to-[#F97316] text-white flex items-center justify-center text-xl shadow-lg shadow-[#FB7185]/30">
              $
            </div>
            <div>
              <h2 className="text-[20px] font-semibold text-[#431407]">Add Transaction</h2>
              <p className="text-[13px] text-[#9A3412]">
                Track your expense or income with sunset warmth
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-9 h-9 rounded-full border border-[#FFEDD5] text-[#431407] hover:bg-[#FFF7ED] transition-colors flex items-center justify-center font-medium"
          >
            ✕
          </button>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="px-8 py-6 space-y-6"
        >

          {/* DESCRIPTION */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-[#9A3412]">Description</label>
            <input
              className="w-full h-[48px] px-4 rounded-xl border border-[#FFEDD5] bg-[#FFFAF5] text-[#431407] focus:border-[#FB7185] focus:ring-2 focus:ring-[#FB7185]/20 outline-none transition placeholder-[#D4C3C7]"
              placeholder="Zomato Order - Biryani"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          {/* CATEGORY + DATE */}
          <div className="flex gap-4">
            <div className="flex-1 space-y-2">
              <label className="text-xs font-medium text-[#9A3412]">Category</label>
              <select
                className="w-full h-[48px] px-4 rounded-xl border border-[#FFEDD5] bg-[#FFFAF5] text-[#431407] focus:border-[#FB7185] focus:ring-2 focus:ring-[#FB7185]/20 outline-none transition"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="">Select</option>
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div className="flex-1 space-y-2">
              <label className="text-xs font-medium text-[#9A3412]">Date</label>
              <input
                type="date"
                className="w-full h-[48px] px-4 rounded-xl border border-[#FFEDD5] bg-[#FFFAF5] text-[#431407] focus:border-[#FB7185] focus:ring-2 focus:ring-[#FB7185]/20 outline-none transition"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>
          </div>

          {/* TYPE */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-[#9A3412]">Type</label>
            <div className="flex gap-3">
              {["income","expense","investment"].map((t) => {
                let grad = "from-[#FB7185] to-[#F97316]";
                if (t === "income") grad = "from-[#7ADF96] to-[#5BC376]";
                if (t === "investment") grad = "from-[#7DC0FF] to-[#5CA6F8]";

                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setForm({ ...form, type: t })}
                    className={`flex-1 h-[44px] rounded-full transition-all font-medium capitalize border ${
                      form.type === t
                        ? `bg-gradient-to-r ${grad} text-white border-transparent shadow-md shadow-[#FB7185]/20`
                        : "bg-[#FFFAF5] text-[#9A3412] border-[#FFEDD5] hover:bg-[#FFF7ED]"
                    }`}
                  >
                    {t}
                  </button>
                )
              })}
            </div>
          </div>

          {/* AMOUNT */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-[#9A3412]">Amount</label>
            <div className="flex items-center h-[56px] rounded-xl border border-[#FFEDD5] bg-[#FFFAF5] focus-within:border-[#FB7185] focus-within:ring-2 focus-within:ring-[#FB7185]/20 px-3 transition">
              <span className="text-xl text-[#FB7185] font-semibold flex items-center justify-center w-8 mr-1">₹</span>
              <input
                type="number"
                className="flex-1 bg-transparent outline-none text-[18px] text-[#431407] placeholder-[#D4C3C7]"
                placeholder="0.00"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
              />
            </div>
          </div>

          {/* IMAGE */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-[#9A3412]">Image URL</label>
            <input
              className="w-full h-[48px] px-4 rounded-xl border border-[#FFEDD5] bg-[#FFFAF5] text-[#431407] focus:border-[#FB7185] focus:ring-2 focus:ring-[#FB7185]/20 outline-none transition placeholder-[#D4C3C7]"
              placeholder="https://..."
              value={form.merchantImage}
              onChange={(e) => setForm({ ...form, merchantImage: e.target.value })}
            />
          </div>

          {/* PREVIEW */}
          <div className="p-4 rounded-xl border border-[#FFEDD5] bg-[#FFF7ED] flex items-center gap-4 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FB7185] to-[#F97316] text-white flex items-center justify-center font-bold text-lg shadow-sm shadow-[#FB7185]/30">
              {form.description?.[0]?.toUpperCase() || "✧"}
            </div>
            <div>
              <p className="font-semibold text-[#431407]">
                {form.description || "Fresh Transaction"}
              </p>
              <p className="text-xs text-[#9A3412] font-medium mt-0.5">
                {form.category || "Select a category"}
              </p>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="w-[150px] h-[52px] rounded-xl bg-[#FFEDD5] hover:bg-[#FED7AA] text-[#F43F5E] font-semibold transition-colors border border-[#FED7AA]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 h-[52px] rounded-xl text-white font-semibold bg-gradient-to-r from-[#FB7185] to-[#F97316] shadow-lg shadow-[#FB7185]/25 hover:from-[#FB7185] hover:to-[#F97316] transition-all"
            >
              Save Transaction
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}