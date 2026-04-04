# Artha 🌅 — Premium Fintech Engineering Case Study

**Live Demo**: [https://artha-red.vercel.app](https://artha-red.vercel.app)

Artha is a high-performance, purely client-side financial orchestration dashboard. Built with a "Production-First" mindset, it demonstrates how to manage complex data structures and sensitive UI states using a **Deterministic State Architecture** (Vite + Redux Toolkit).

Unlike standard dashboard implementations, Artha treats financial data as a living entity, prioritizing **data integrity, state predictability, and actionable intelligence.**

---

## 🚀 The Artha Advantage: Why This Engineering Matters

While most dashboard assignments focus on surface-level UI, Artha was engineered to address the core challenges of fintech frontend development:

1. **Deterministic State Management**: By utilizing **Redux Toolkit (RTK)** over basic Context API, Artha ensures a strict "Single Source of Truth." This allows for complex features like cross-component data synchronization and session persistence that remain bug-free as the dataset scales.
2. **Derived Data Intelligence**: Instead of hardcoding insights, Artha uses **Memoized Selectors** to calculate financial health metrics (MoM trends, top spending) in real-time. This ensures high-performance re-renders even with thousands of transactions.
3. **Intentional UX (The "Editorial" Approach)**: Financial data can be overwhelming. Artha uses a custom "Sunset Coastal" design system to create high visual contrast for key financial indicators while maintaining an "Apple-esque" minimalist aesthetic.

---

## 🛠️ Technical Architecture

### 1. State & Persistence Engine
The core of Artha is a centralized **Redux Store** designed for scalability:
- **Transactions Slice**: Manages the global ledger. It handles asynchronous-style updates and complex filtering logic without polluting component code.
- **RBAC Logic**: A dedicated UI slice handles the **Role-Based Simulation**. Switching roles triggers a global UI reconfiguration, demonstrating a "Security-First" frontend architecture where write-actions are gated at the state level, not just the CSS level.
- **Persistence Layer**: Integrated with **Redux Persist** to ensure that user data and preferences (like Dark Mode) survive browser refreshes, mimicking a real SaaS experience.

### 2. High-Fidelity Design System
Inspired by premium financial editorials, the UI uses a sophisticated "Sunset Coastal" palette:
- **Base**: Deep Indigo (`#1E1B4B`) for professional stability.
- **Accents**: Mint (`#22D3A5`) for growth/income and Rose (`#FB7185`) for debt/expenses.
- **Typography**: Optimized line-heights and high-letter-spacing labels to ensure financial legibility at a glance.

---

## 🎯 Compliance Checklist (Zorvyn Requirements)

| Requirement | Implementation Strategy |
| :--- | :--- |
| **1. Dashboard Overview** | Dynamic Summary Cards + Balance Trend Area Chart + Spending Donut. |
| **2. Transactions Ledger** | High-performance list with **Instant Search** and multi-category filtering. |
| **3. RBAC Simulation** | **Admin vs. Viewer** modes. Viewer mode implements a "Read-Only" state with contextual feedback on restricted actions. |
| **4. Actionable Insights** | Logic-driven insights that calculate the highest spending sector and Month-over-Month (MoM) comparisons. |
| **5. State Management** | Centralized **Redux Toolkit** store with custom middleware for data synchronization. |
| **6. Responsive Design** | Mobile-first CSS with a bottom-navigation transform for small viewports. |
| **7. Edge Case Handling** | Custom **Empty State** illustrations and Skeleton Loaders for data-less scenarios. |

---

## ⚡ Optional Enhancements (Included)
- ✅ **CSV Export**: Allow users to download their financial data for external use.
- ✅ **Dark Mode**: Fully implemented theme-switching via Tailwind CSS and Redux.
- ✅ **Micro-Animations**: Staggered entry transitions using `cubic-bezier` for a "premium" feel.
- ✅ **Data Persistence**: LocalStorage integration for a continuous user session.

---

## 🔧 Installation & Local Setup

1. **Clone the project & Navigate**:
   ```bash
   cd Artha/frontend
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   *Visit `http://localhost:5173` to view the app.*

4. **Production Build**:
   ```bash
   npm run build
   ```

---
*Crafted with ❤️ for Zorvyn.*