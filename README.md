# Artha 🌅 — Premium Fintech Dashboard

Artha is a high-fidelity personal finance dashboard designed to provide a "Sunset Coastal" editorial experience. This project was built to demonstrate advanced frontend engineering principles, including robust state management, responsive design, and smart data visualization.

## 🔗 Project Links
- **Repository Root**: [Zoryvn/](file:///c:/Users/Dell/Desktop/Zoryvn)
- **Frontend Source**: [frontend/src/](file:///c:/Users/Dell/Desktop/Zoryvn/frontend/src)

---

## 🎯 Compliance Checklist (Assignment Requirements)

| Requirement | Status | Implementation Detail |
| :--- | :---: | :--- |
| **1. Dashboard Overview** | ✅ | Summary cards (Balance, Income, Exp) + Balance Trend (Area) + Category Donut. |
| **2. Transactions Section** | ✅ | Full CRUD ledger with granular filtering by type, category, and date-range + Global Search. |
| **3. Role-Based UI (RBAC)** | ✅ | Simulated **Admin vs. Viewer** roles. Admin has full Add/Edit permissions; Viewer is Read-Only. |
| **4. Smart Insights** | ✅ | Dynamic engine calculating MoM spending % and identifying top spending sectors. |
| **5. State Management** | ✅ | Centralized store using **Redux Toolkit** for predictable data flow. |
| **6. UI/UX Excellence** | ✅ | "Apple-esque" editorial design, responsive layouts, and empty-state handling. |
| **7. Data Persistence** | ✅ | **Redux Persist** + `localStorage` integration for session-proof data. |
| **8. Optional Extras** | ✅ | Dark Mode, CSV Export, Premium Animations, Advanced Category Filtering. |

---

## 🧠 Technical Deep-Dive

### 1. State Management & Data Architecture
We chose **Redux Toolkit** for its efficiency and scalability. 
- **Transactions Slice**: Handles the global ledger. Metrics are derived in real-time from this single source of truth, ensuring the Dashboard and Transactions pages are always in sync.
- **UI Slice**: Manages global theme states and User Roles. switching between **Admin** and **Viewer** instantly reconfigures the UI across all components.

### 2. Design Philosophy: "Sunset Coastal Editorial"
The aesthetic is inspired by premium financial magazines.
- **Palette**: Deep Indigo backgrounds with vibrant Mint (`#22D3A5`) and Rose (`#FB7185`) accents for financial status legibility.
- **Typography**: High-letter-spacing uppercase labels for a professional, "Fintech-first" feel.
- **Interactions**: Subtle `cubic-bezier` transitions and staggered entry animations (using CSS `stagger-in`) provide a buttery-smooth UX.

### 3. Responsiveness & Adaptive UI
The application uses a **mobile-first** CSS strategy. 
- **Adaptive Layout**: Sidebars transform into bottom-navigation bars on mobile.
- **Dynamic Chart Scaling**: Recharts containers are synchronized with a custom `isMobile` hook to adjust radii and margins dynamically for smaller viewports.

### 4. Role-Based Simulator
We implemented a non-blocking RBAC simulation:
- **Admin**: Has access to the `+ Add Transaction` modal and "Edit" buttons on the ledger.
- **Viewer**: Sees an informative "Read Only" state, where write-actions are hidden to represent a secure, restricted profile.

---

## 🛠️ Installation & Setup

1. **Clone & Navigate**:
   ```bash
   cd Zoryvn/frontend
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Development Mode**:
   ```bash
   npm run dev
   ```
   *The app will be available at `http://localhost:5173`.*

---

## 📄 Implementation Features Mapping

### Core Ledger (#1)
- Handled via a robust array-based state in Redux.
- Categories mapped to custom brand colors for instant visual recognition.

### Data Visuals (#2)
- **Balance Trend**: Uses `ComposedChart` to overlay Income/Expense bars with a smooth Balance line.
- **Spending Breakdown**: Uses a dynamic `PieChart` with custom legend positioning for mobile.

### RBAC Simulation (#3)
- Toggle the role in the **Settings** or the **Top Navigation Bar** to see the UI adapt instantly.

---

*Crafted for Excellence by the Zorvyn Engineering Team.*
