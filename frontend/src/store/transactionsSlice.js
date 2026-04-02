import { createSlice } from "@reduxjs/toolkit";
import mockTransactions from "../data/mockTransactions";

const initialState = {
  items: mockTransactions,
  filters: {
    search: "",
    category: [],
    type: "all", // "all" | "income" | "expense" | "investment"
    dateFrom: "",
    dateTo: "",
    sortBy: "date", // "date" | "amount"
    sortOrder: "desc", // "asc" | "desc"
    page: 1,
  },
};

const transactionsSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction(state, action) {
      state.items.unshift(action.payload);
    },
    editTransaction(state, action) {
      const idx = state.items.findIndex((t) => t.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
    deleteTransaction(state, action) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    setFilter(state, action) {
      const { key, value } = action.payload;
      state.filters[key] = value;
      if (key !== "page") state.filters.page = 1;
    },
    resetFilters(state) {
      state.filters = { ...initialState.filters };
    },
    resetToDefault(state) {
      state.items = mockTransactions;
      state.filters = { ...initialState.filters };
    },
  },
});

export const {
  addTransaction,
  editTransaction,
  deleteTransaction,
  setFilter,
  resetFilters,
  resetToDefault,
} = transactionsSlice.actions;

export default transactionsSlice.reducer;
