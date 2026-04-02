# Artha 🌅
### Personal Finance Redefined

Artha is a premium, high-performance personal finance dashboard designed to provide a "Sunset Coastal" aesthetic experience while giving you full control over your financial data. Track your income, manage expenses, and visualize your wealth journey through an elegant, professional interface.

---

## ✨ Key Features

- **Dynamic Financial Overview**: Real-time KPI tracking for Total Balance, Income, and Expenses, rebalanced for visual perfection.
- **Interactive Data Visualization**: 
  - **Balance Trend**: Smooth area chart illustrating your net worth growth over time.
  - **Spending Breakdown**: Beautiful donut charts giving you an instant categorical view of your habits.
- **Premium Transaction Management**: A meticulously designed "Add/Edit Transaction" modal with custom prefix icons, segmented controls, and real-time previews.
- **"Sunset Coastal" UI/UX**:
  - A warm, energetic palette featuring **Rose 400 (`#FB7185`)** transitions to **Orange 500 (`#F97316`)**.
  - Glassmorphic card surfaces and subtle micro-animations for a premium feel.
  - Responsive layout (Sidebar/TopBar) optimized for large-scale displays.
- **Theme Flexibility**: Full support for both a refreshing warm light mode and a sleek obsidian dark mode.
- **Robust Persistence**: Powered by Redux and Redux-Persist to ensure your local financial records are always safe across sessions.

---

## 🛠 Tech Stack

- **Core Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) + [Redux Persist](https://github.com/rt2zz/redux-persist)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Routing**: [React Router v7](https://reactrouter.com/)
- **Icons & Graphics**: Custom SVG iconography + [Lucide-React](https://lucide.dev/) (where applicable)

---

## 🚀 Getting Started

Follow these steps to get Artha running on your local machine:

### 1. Prerequisites
Ensure you have **Node.js (v18+)** and **npm** installed on your system.

### 2. Installation
Clone the repository and move into the frontend directory:

```bash
cd Artha/frontend
npm install
```

### 3. Running the Development Server
Launch the Vite development environment:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

---

## 🏗 Project Structure

```text
src/
├── components/      # Reusable UI parts (Modals, Nav, Layouts)
├── store/           # Redux slices and persistence configuration
├── pages/           # Main views (Dashboard, Transactions, Insights)
├── utils/           # Helper functions for formatting (INR, Dates)
├── App.jsx          # Main routing logic
└── index.css        # Global CSS variables and Tailwind design tokens
```

---

## 📈 Planned Roadmap
- [ ] Export transactions to CSV/PDF
- [ ] Multi-currency support
- [ ] Recurring transaction automation
- [ ] Detailed Budgeting vs. Actuals tracking

---

## 📄 License
This project is for demonstration and personal utility purposes. All UI/UX designs were crafted for the **Artha** branding experience.

---

*Crafted with ❤️ for better financial clarity.*
