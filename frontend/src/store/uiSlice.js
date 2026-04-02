import { createSlice } from "@reduxjs/toolkit";

const savedRole = typeof window !== "undefined" ? localStorage.getItem("Artha-role") : null;
const savedTheme = typeof window !== "undefined" ? localStorage.getItem("Artha-theme") : null;
const savedBudget = typeof window !== "undefined" ? localStorage.getItem("Artha-budget") : null;

const initialState = {
  role: savedRole || "admin",
  theme: savedTheme || "dark",
  sidebarOpen: true,
  monthlyBudget: savedBudget ? Number(savedBudget) : 0,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setRole(state, action) {
      state.role = action.payload;
      localStorage.setItem("Artha-role", action.payload);
    },
    toggleTheme(state) {
      state.theme = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("Artha-theme", state.theme);
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setBudget(state, action) {
      state.monthlyBudget = Number(action.payload);
      localStorage.setItem("Artha-budget", action.payload);
    },
  },
});

export const { setRole, toggleTheme, toggleSidebar, setBudget } = uiSlice.actions;
export default uiSlice.reducer;
