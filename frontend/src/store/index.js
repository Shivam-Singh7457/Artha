import { configureStore } from "@reduxjs/toolkit";
import transactionsReducer from "./transactionsSlice";
import uiReducer from "./uiSlice";

// Simple localStorage persistence for transactions
const loadTransactions = () => {
  try {
    const data = localStorage.getItem("Artha-transactions");
    return data ? JSON.parse(data) : undefined;
  } catch {
    return undefined;
  }
};

const savedTxn = loadTransactions();

const store = configureStore({
  reducer: {
    transactions: transactionsReducer,
    ui: uiReducer,
  },
  preloadedState: savedTxn
    ? { transactions: { ...savedTxn, filters: { search: "", category: [], type: "all", dateFrom: "", dateTo: "", sortBy: "date", sortOrder: "desc", page: 1 } } }
    : undefined,
});

// Persist transactions to localStorage on every change
store.subscribe(() => {
  const state = store.getState().transactions;
  localStorage.setItem(
    "Artha-transactions",
    JSON.stringify({ items: state.items })
  );
});

export default store;
