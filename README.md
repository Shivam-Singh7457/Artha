# 💰 Artha — Premium Fintech Orchestration Dashboard

<div align="center">

**A high-fidelity, purely client-side financial orchestration dashboard built as a masterclass in frontend engineering.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![Redux](https://img.shields.io/badge/Redux_Toolkit-2.0-764ABC?style=for-the-badge&logo=redux)](https://redux-toolkit.js.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Recharts](https://img.shields.io/badge/Charts-Recharts-FF6384?style=for-the-badge)](https://recharts.org/)
[![Vercel](https://img.shields.io/badge/Deployed-Vercel-black?style=for-the-badge&logo=vercel)](https://artha-red.vercel.app)

</div>

---

## 🌐 Live Demo
**Experience the production build here**: [https://artha-red.vercel.app](https://artha-red.vercel.app)

---

## 🚀 Why Artha is the Best Submission

While many submissions focus on surface-level UI, **Artha** was engineered to solve real-world fintech challenges:

1. **Deterministic State Architecture**: Unlike standard Context-based apps, Artha utilizes **Redux Toolkit (RTK)** to ensure a strict "Single Source of Truth." This allows for complex features like cross-component data synchronization and session persistence that remain bug-free as the dataset scales.
2. **Actionable Financial Intelligence**: Artha doesn't just show data; it interprets it. Our **Smart Insights Engine** calculates Month-over-Month (MoM) variance and identifies spending anomalies in real-time using memoized derived state.
3. **Intentional "Editorial" Design**: Inspired by premium financial magazines, Artha uses a custom **"Coastal Mint & Royal Indigo"** design system. This provides high visual hierarchy, ensuring that critical indicators (Income/Expense/Balance) are instantly recognizable.

---

## 📋 Assignment Requirements Coverage

| Requirement | Status | Engineering Implementation |
| :--- | :---: | :--- |
| **Summary Cards** | ✅ | 5 High-density KPI cards with animated value interpolation. |
| **Time-based Visuals** | ✅ | **Balance Trend**: Multi-layered ComposedChart (Bar + Area) with custom Y-axis formatting (`Lakhs`). |
| **Categorical Visuals** | ✅ | **Spending Breakdown**: Interactive Donut chart with dynamic radius-scaling for mobile viewports. |
| **Transaction Ledger** | ✅ | Full CRUD system with Date, Merchant, Category, and Type tracking. |
| **Granular Filtering** | ✅ | Triple-filtered system: **Type** (Income/Exp), **Category**, and **Search Query**. |
| **Sorting & Search** | ✅ | Instant-feedback search + multi-column sorting (Date/Amount). |
| **Role-Based UI** | ✅ | Real-time **Admin vs. Viewer** simulation. Admin gains full write-access; Viewer is strictly read-only. |
| **Insights Section** | ✅ | **🧠 Smart Insights**: Calculated MoM spending changes and "Top Sector" identification. |
| **State Management** | ✅ | **Redux Toolkit** store with custom persistence middleware. |
| **Responsive Design** | ✅ | Mobile-First architecture with bottom-NAV transform and chart auto-reflow. |
| **Empty Data Handling** | ✅ | Graceful skeleton-loaders and descriptive empty-states. |
| **Optional: Dark Mode** | ✅ | Built-in theme-switch with **Obsidian Dark** and **Coastal Light** modes. |
| **Optional: Persistence** | ✅ | **Redux Persist** + `localStorage` keeps your data safe across sessions. |
| **Optional: CSV Export** | ✅ | One-click ledger export for external reconciliation. |
| **Optional: Animations** | ✅ | Staggered CSS entry transitions and buttery-smooth `cubic-bezier` hover states. |

---

## 🏗️ Technical Architecture & Stack

### State Management (The "Engine")
We rejected simple state hooks in favor of a professional **Redux** architecture:
- **Transaction Store**: Manages the global ledger with optimistic updates.
- **UI Store**: Handles global theme (Dark/Light) and user-role permissions.
- **Derived Logic**: All dashboard metrics are calculated via selectors, ensuring that complex math never blocks the Main UI Thread.

### Tech Stack Details
| Layer | Choice | Why? |
| :--- | :--- | :--- |
| **Framework** | React 19 + Vite | Maximum performance and developer velocity. |
| **State** | Redux Toolkit | Industrial-grade predictability and debugging. |
| **Styling** | Tailwind CSS v4 | Utility-first speed with a custom design token system. |
| **Visualization**| Recharts | Accessible and highly customizable SVG-based charts. |
| **Persistence** | Redux Persist | Flawless session management across reloads. |

---

## 🏠 Features Overview

### 1. Dashboard Overview
- **KPI Strip**: Instant glance at Balance, Income, Expenses, and Health metrics.
- **Smart Analytics**: Area charts with custom tooltips and gradient fills.
- **Personalized Greeting**: Dynamic "Sir" vs "Guest" greeting based on the active role.

### 2. Advanced Transactions Ledger
- **Live Search**: Find any expense by merchant or category instantly.
- **Status Badges**: Visual indicators for completed vs. pending transactions.
- **Export Control**: Download your entire financial history as a clean CSV.

### 3. Role-Based Simulator
- Switch between **Admin** and **Viewer** via the Top Bar.
- **Admin**: Can create new categories and log transactions.
- **Viewer**: Read-only access with restricted buttons hidden automatically to protect data integrity.

---

## 🛠️ Local Development & Quick Start

### 1. Prerequisite
Ensure you have **Node.js (v18+)** installed.

### 2. Setup
```bash
# Clone the repository
git clone https://github.com/Shivam-Singh7457/Artha.git

# Enter the frontend folder
cd Artha/frontend

# Install dependencies
npm install
```

### 3. Run Locally
```bash
npm run dev
```
*Visit `https://artha-red.vercel.app` to experience Artha.*

---

## 📁 Project Structure

```text
src/
├── store/           # Redux Slices (Core Logic & RBAC)
├── pages/           # High-level Views (Dashboard, Transactions, Insights)
├── components/      # UI Atoms (Cards, Charts, Modals)
├── utils/           # Formatting Engine (INR, Dates, Aggregators)
├── index.css        # Tailwind V4 Design Tokens & Custom Themes
└── App.jsx          # Secure Routing & Provider Configuration
```

---

<div align="center">
  <strong>Crafted with Engineering Excellence for Zorvyn. 🌅</strong>
</div>