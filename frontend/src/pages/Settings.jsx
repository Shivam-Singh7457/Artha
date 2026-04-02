import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../store/uiSlice";
import { resetToDefault } from "../store/transactionsSlice";
import { useToast } from "../components/Toast";

export default function Settings() {
  const dispatch = useDispatch();
  const addToast = useToast();
  const { role, theme } = useSelector((s) => s.ui);
  const isDark = theme === "dark";

  return (
    <div className="settings-page">
      {/* Header */}
      <div>
        <h1 className="txn-page-title">Settings</h1>
        <p className="txn-page-subtitle">Manage your preferences</p>
      </div>

      {/* APPEARANCE */}
      <div className="settings-group">
        <p className="settings-section-label">Appearance</p>
        <div className={`settings-card ${isDark ? "dark" : "light"}`}>
          <div className="settings-card-icon" style={{ background: "#F0E8FF" }}>
            🎨
          </div>
          <div className="settings-card-info">
            <p className="settings-card-title">Dark mode</p>
            <p className="settings-card-desc">Toggle between dark and light mode</p>
          </div>
          <button
            id="settings-theme-toggle"
            onClick={() => dispatch(toggleTheme())}
            className={`settings-toggle ${isDark ? "on" : "off"}`}
          >
            <div className="settings-toggle-knob">
              {isDark ? "🌙" : "☀️"}
            </div>
          </button>
        </div>
      </div>

      {/* ACCOUNT */}
      <div className="settings-group">
        <p className="settings-section-label">Account</p>
        <div className={`settings-card ${isDark ? "dark" : "light"}`}>
          <div className="settings-card-icon" style={{ background: "#E8F0FF" }}>
            👤
          </div>
          <div className="settings-card-info">
            <p className="settings-card-title">Current role</p>
            <p className="settings-card-desc">Change your role from the top bar dropdown</p>
          </div>
          <span
            className="settings-role-badge"
            style={role === "admin"
              ? { color: "#3C3489", background: "#EEEDFE" }
              : { color: "#F97316", background: "#FFF3E8" }
            }
          >
            {role === "admin" ? "⚡ Admin" : "👁 Viewer"}
          </span>
        </div>
      </div>

      {/* DATA */}
      <div className="settings-group">
        <p className="settings-section-label">Data</p>
        <div className={`settings-card ${isDark ? "dark" : "light"}`}>
          <div className="settings-card-icon" style={{ background: "#FFE8EC" }}>
            🗄️
          </div>
          <div className="settings-card-info">
            <p className="settings-card-title">Data management</p>
            <p className="settings-card-desc">Reset all transactions to the default mock data</p>
          </div>
          <button
            id="reset-data"
            onClick={() => {
              dispatch(resetToDefault());
              addToast("Data reset to default ✓", "info");
            }}
            className="settings-reset-btn"
          >
            Reset to Default
          </button>
        </div>
      </div>

      {/* ABOUT */}
      <div className="settings-group">
        <p className="settings-section-label">About</p>
        <div className={`settings-card about-card ${isDark ? "dark" : "light"}`}>
          <div className="settings-about-grid">
            {[
              ["App", "Artha Finance Dashboard"],
              ["Version", "1.0.0"],
              ["Stack", "React 19 · Redux Toolkit · Tailwind CSS · Recharts"],
              ["Design", "Inspired by Artha.io — Ultra-clean SaaS aesthetic"],
            ].map(([label, value]) => (
              <div key={label} className="settings-about-row">
                <span className="settings-about-key">{label}</span>
                <span className="settings-about-val">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
