import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { formatINR, parseDate } from "../utils/helpers";
import { MerchantAvatar } from "../components/MerchantImage";
import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import BudgetModal from "../components/BudgetModal";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const CHART_COLORS = ["#FB7185", "#F97316", "#22D3A5", "#FF5F7E", "#60A5FA"];

/* ─────────────── Animated Counter Hook ─────────────── */
function useAnimatedCounter(target, duration = 1600, delay = 0) {
  const [value, setValue] = useState(0);
  const startRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const animate = (timestamp) => {
        if (!startRef.current) startRef.current = timestamp;
        const elapsed = timestamp - startRef.current;
        const progress = Math.min(elapsed / duration, 1);
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setValue(Math.round(eased * target));
        if (progress < 1) frameRef.current = requestAnimationFrame(animate);
      };
      frameRef.current = requestAnimationFrame(animate);
    }, delay);
    return () => {
      clearTimeout(timeout);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [target, duration, delay]);

  return value;
}

/* ─────────────── Welcome Modal (Portaled to body) ─────────────── */
function WelcomeModal({ onClose }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 900),
      setTimeout(() => setPhase(3), 1700),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const modal = (
    <div className="welcome-overlay" onClick={phase >= 3 ? onClose : undefined}>
      {/* Animated background orbs */}
      <div className="welcome-orb welcome-orb-1" />
      <div className="welcome-orb welcome-orb-2" />
      <div className="welcome-orb welcome-orb-3" />

      {/* Sparkle dots */}
      <div className="welcome-sparkles">
        {Array.from({ length: 24 }).map((_, i) => (
          <div
            key={i}
            className="sparkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${Math.random() * 2 + 1.5}s`,
            }}
          />
        ))}
      </div>

      <div className="welcome-card" onClick={(e) => e.stopPropagation()}>
        <div className="welcome-card-border" />

        <div className="welcome-card-inner">
          {/* Logo */}
          <div className={`welcome-logo ${phase >= 0 ? "active" : ""}`}>
            <div className="welcome-logo-ring" />
            <div className="welcome-logo-letter">Z</div>
          </div>

          {/* Heading */}
          <div className={`welcome-text ${phase >= 1 ? "active" : ""}`}>
            <h2 className="welcome-greeting">नमस्कार! Welcome back! 👋</h2>
            <p className="welcome-subtitle">
              Your financial dashboard is ready
            </p>
          </div>

          {/* Feature pills */}
          <div className={`welcome-stats ${phase >= 2 ? "active" : ""}`}>
            <div className="welcome-stat">
              <div className="welcome-stat-icon income">📈</div>
              <span>Income tracked</span>
            </div>
            <div className="welcome-stat">
              <div className="welcome-stat-icon expense">📊</div>
              <span>Expenses analyzed</span>
            </div>
            <div className="welcome-stat">
              <div className="welcome-stat-icon invest">🚀</div>
              <span>Goals on track</span>
            </div>
          </div>

          {/* CTA */}
          <button
            className={`welcome-cta ${phase >= 3 ? "active" : ""}`}
            onClick={onClose}
          >
            <span>Let's Go</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}

/* ─────────────── KPI Card ─────────────── */
function KPICard({ label, value, formattedValue, trend, trendLabel, color, icon, delay, isDark, children }) {
  const animatedVal = useAnimatedCounter(value, 1600, delay + 400);

  return (
    <div className={`dash-card kpi-card stagger-in`} style={{ animationDelay: `${delay}ms` }}>
      <div className="kpi-card-glow" style={{ background: color }} />
      <div className="kpi-header">
        <div className="kpi-icon" style={{ background: `${color}18`, color }}>
          {icon}
        </div>
        <span className={`kpi-label ${isDark ? "text-muted-dark" : "text-muted-light"}`}>{label}</span>
      </div>
      <p className="kpi-value" style={{ color: color || (isDark ? "#FFFAF5" : "#0D0D12") }}>
        {formattedValue ? formattedValue(animatedVal) : formatINR(animatedVal)}
      </p>
      {trend !== undefined && (
        <div className="kpi-trend">
          <span className={`kpi-badge ${Number(trend) >= 0 ? "positive" : "negative"}`}>
            {Number(trend) >= 0 ? "↑" : "↓"} {Math.abs(trend)}%
          </span>
          {trendLabel && (
            <span className={`kpi-trend-label ${isDark ? "text-muted-dark" : "text-muted-light"}`}>
              {trendLabel}
            </span>
          )}
        </div>
      )}
      {children}
    </div>
  );
}

/* ─────────────── Animated Progress Bar ─────────────── */
function AnimatedBar({ percent, color, delay }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(percent), delay + 600);
    return () => clearTimeout(t);
  }, [percent, delay]);

  return (
    <div className="progress-track">
      <div
        className="progress-fill"
        style={{
          width: `${width}%`,
          background: `linear-gradient(90deg, ${color}, ${color}99)`,
          transition: "width 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
    </div>
  );
}

/* ═══════════════ MAIN DASHBOARD ═══════════════ */
export default function Dashboard() {
  const { items } = useSelector((s) => s.transactions);
  const { theme, monthlyBudget } = useSelector((s) => s.ui);
  const navigate = useNavigate();
  const isDark = theme === "dark";
  const [showBudgetModal, setShowBudgetModal] = useState(false);

  // Welcome popup — once per session
  const [showWelcome, setShowWelcome] = useState(() => {
    return !sessionStorage.getItem("Artha-welcome-seen");
  });

  const handleCloseWelcome = useCallback(() => {
    setShowWelcome(false);
    sessionStorage.setItem("Artha-welcome-seen", "1");
  }, []);

  // ── KPIs ──
  const totalIncome = items.filter((t) => t.type === "income").reduce((a, t) => a + t.amount, 0);
  const totalExpense = items.filter((t) => t.type === "expense").reduce((a, t) => a + t.amount, 0);
  const totalInvestment = items.filter((t) => t.type === "investment").reduce((a, t) => a + t.amount, 0);
  const totalBalance = totalIncome - totalExpense - totalInvestment;
  const savingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;

  // ── Month comparison ──
  const currentMonth = 4;
  const currentMonthIncome = items
    .filter((t) => { const d = parseDate(t.date); return t.type === "income" && d.getMonth() + 1 === currentMonth; })
    .reduce((a, t) => a + t.amount, 0);
  const lastMonthIncome = items
    .filter((t) => { const d = parseDate(t.date); return t.type === "income" && d.getMonth() + 1 === currentMonth - 1; })
    .reduce((a, t) => a + t.amount, 0);
  const balanceTrend = lastMonthIncome > 0
    ? (((currentMonthIncome - lastMonthIncome) / lastMonthIncome) * 100).toFixed(1) : 0;

  // ── Chart data ──
  const months = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"];
  const balanceData = months.map((label, i) => {
    const mNum = ((10 + i) % 12) + 1;
    const inc = items.filter((t) => t.type === "income" && parseDate(t.date).getMonth() + 1 === mNum).reduce((a, t) => a + t.amount, 0);
    const exp = items.filter((t) => t.type === "expense" && parseDate(t.date).getMonth() + 1 === mNum).reduce((a, t) => a + t.amount, 0);
    return { name: label, balance: inc - exp || Math.round(Math.random() * 40000 + 20000) };
  });

  // ── Donut ──
  const categorySpend = {};
  items.filter((t) => t.type === "expense").forEach((t) => {
    categorySpend[t.category] = (categorySpend[t.category] || 0) + t.amount;
  });
  const donutData = Object.entries(categorySpend).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);

  // ── Recent 5 ──
  const recent = [...items].sort((a, b) => parseDate(b.date) - parseDate(a.date)).slice(0, 5);

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className={`chart-tooltip ${isDark ? "dark" : "light"}`}>
        <p className="chart-tooltip-label">{label}</p>
        <p className="chart-tooltip-value">{formatINR(payload[0].value)}</p>
      </div>
    );
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <>
      {showWelcome && <WelcomeModal onClose={handleCloseWelcome} />}

      <div className="dashboard-root">
        {/* Greeting */}
        <div className="dash-greeting stagger-in" style={{ animationDelay: "100ms" }}>
          <div>
            <h2 className={`dash-greeting-title ${isDark ? "text-main-dark" : "text-main-light"}`}>
              {greeting} ✨
            </h2>
            <p className={`dash-greeting-sub ${isDark ? "text-muted-dark" : "text-muted-light"}`}>
              Here's what's happening with your finances today
            </p>
          </div>
          <div className={`dash-date-pill ${isDark ? "dark" : "light"}`}>
            {new Date().toLocaleDateString("en-IN", {
              weekday: "short",
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </div>
        </div>

        {/* KPI Cards */}
        <div className="kpi-grid">
          <KPICard
            label="Total Balance"
            value={totalBalance}
            color="#FB7185"
            icon="💰"
            trend={balanceTrend}
            trendLabel="vs last month"
            delay={150}
            isDark={isDark}
          />
          <KPICard
            label="Total Income"
            value={totalIncome}
            color="#22D3A5"
            icon="📈"
            delay={300}
            isDark={isDark}
          >
            <AnimatedBar percent={100} color="#22D3A5" delay={300} />
          </KPICard>
          <KPICard
            label="Total Expenses"
            value={totalExpense}
            color="#FF5F7E"
            icon="💸"
            delay={450}
            isDark={isDark}
          >
            <AnimatedBar
              percent={totalIncome > 0 ? Math.min((totalExpense / totalIncome) * 100, 100) : 0}
              color="#FF5F7E"
              delay={450}
            />
          </KPICard>

        </div>

        {/* Charts */}
        <div className="charts-grid">
          {/* Area Chart */}
          <div className="dash-card chart-card chart-wide stagger-in" style={{ animationDelay: "750ms" }}>
            <div className="chart-header">
              <div>
                <p className={`chart-title ${isDark ? "text-main-dark" : "text-main-light"}`}>Balance Trend</p>
                <p className={`chart-subtitle ${isDark ? "text-muted-dark" : "text-muted-light"}`}>Last 6 months overview</p>
              </div>
              <div className="chart-legend-pills">
                <span className="legend-pill" style={{ "--pill-color": "#FB7185" }}>Balance</span>
              </div>
            </div>
            <div className="chart-area">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={balanceData}>
                  <defs>
                    <linearGradient id="gradPurple" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FB7185" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#FB7185" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false}
                    tick={{ fill: isDark ? "#8885A8" : "#9A3412", fontSize: 13 }} />
                  <YAxis axisLine={false} tickLine={false}
                    tick={{ fill: isDark ? "#8885A8" : "#9A3412", fontSize: 13 }}
                    tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="balance" stroke="#FB7185" strokeWidth={2.5}
                    fill="url(#gradPurple)"
                    dot={{ r: 4, fill: "#FB7185", strokeWidth: 2, stroke: isDark ? "#16161F" : "#fff" }}
                    activeDot={{ r: 6, fill: "#FB7185", strokeWidth: 3, stroke: isDark ? "#16161F" : "#fff" }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Donut Chart */}
          <div className="dash-card chart-card stagger-in" style={{ animationDelay: "900ms" }}>
            <div className="chart-header">
              <div>
                <p className={`chart-title ${isDark ? "text-main-dark" : "text-main-light"}`}>Spending Breakdown</p>
                <p className={`chart-subtitle ${isDark ? "text-muted-dark" : "text-muted-light"}`}>By category</p>
              </div>
            </div>
            <div className="donut-area">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={donutData} cx="50%" cy="50%" innerRadius={50} outerRadius={78}
                    paddingAngle={3} dataKey="value" animationBegin={900} animationDuration={1200}>
                    {donutData.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatINR(value)}
                    contentStyle={{
                      background: isDark ? "#1E1E2E" : "#fff",
                      border: `1px solid ${isDark ? "#2A2A3D" : "#FFEDD5"}`,
                      borderRadius: 12, fontSize: 14,
                      color: isDark ? "#FFFAF5" : "#0D0D12",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="donut-legend">
              {donutData.slice(0, 5).map((d, i) => (
                <div key={d.name} className="donut-legend-item">
                  <div className="donut-legend-dot" style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }} />
                  <span className={isDark ? "text-muted-dark" : "text-muted-light"}>{d.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Recent Transactions + Quick Actions */}
        <div className="dash-bottom-grid">
          {/* Recent Transactions */}
          <div className={`dash-card stagger-in`} style={{ animationDelay: "1050ms" }}>
            <div className="txn-header">
              <div>
                <p className={`chart-title ${isDark ? "text-main-dark" : "text-main-light"}`}>Recent Transactions</p>
                <p className={`chart-subtitle ${isDark ? "text-muted-dark" : "text-muted-light"}`}>Your latest activity</p>
              </div>
              <button onClick={() => navigate("/transactions")} className="view-all-btn">
                View All
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
            <div className="txn-list">
              {recent.map((txn, idx) => (
                <div key={txn.id}
                  className={`txn-row stagger-in ${isDark ? "dark" : "light"}`}
                  style={{ animationDelay: `${1150 + idx * 80}ms` }}
                >
                  <MerchantAvatar src={txn.merchantImage} name={txn.description} category={txn.category} size={42} />
                  <div className="txn-info">
                    <p className={`txn-name ${isDark ? "text-main-dark" : "text-main-light"}`}>{txn.description}</p>
                    <p className={`txn-meta ${isDark ? "text-muted-dark" : "text-muted-light"}`}>
                      {txn.date} · {txn.category}
                    </p>
                  </div>
                  <p className={`txn-amount ${txn.type === "income" ? "income" : txn.type === "expense" ? "expense" : "invest"}`}>
                    {txn.type === "income" ? "+" : txn.type === "expense" ? "−" : ""}
                    {formatINR(txn.amount)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions + Upcoming */}
          <div className="dash-quick-col">
            {/* Quick Actions Card */}
            <div className={`dash-card stagger-in`} style={{ animationDelay: "1150ms" }}>
              <p className={`chart-title ${isDark ? "text-main-dark" : "text-main-light"}`} style={{ marginBottom: 4 }}>Quick Actions</p>
              <p className={`chart-subtitle ${isDark ? "text-muted-dark" : "text-muted-light"}`} style={{ marginBottom: 16 }}>Frequently used tools</p>
              <div className="dash-quick-actions">
                <button className="dash-quick-btn" onClick={() => navigate("/transactions")}
                  style={{ "--qb-color": "#22D3A5", "--qb-bg": "rgba(34,211,165,0.1)" }}>
                  <span className="dash-quick-btn-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  </span>
                  <span className="dash-quick-btn-text">
                    <span className={`dash-quick-btn-title ${isDark ? "text-main-dark" : "text-main-light"}`}>Add Transaction</span>
                    <span className={isDark ? "text-muted-dark" : "text-muted-light"}>New entry</span>
                  </span>
                </button>
                <button className="dash-quick-btn" onClick={() => navigate("/insights")}
                  style={{ "--qb-color": "#FB7185", "--qb-bg": "rgba(251, 113, 133,0.1)" }}>
                  <span className="dash-quick-btn-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                  </span>
                  <span className="dash-quick-btn-text">
                    <span className={`dash-quick-btn-title ${isDark ? "text-main-dark" : "text-main-light"}`}>View Insights</span>
                    <span className={isDark ? "text-muted-dark" : "text-muted-light"}>Analytics</span>
                  </span>
                </button>
                <button className="dash-quick-btn" onClick={() => setShowBudgetModal(true)}
                  style={{ "--qb-color": "#F97316", "--qb-bg": "rgba(249,115,22,0.1)" }}>
                  <span className="dash-quick-btn-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  </span>
                  <span className="dash-quick-btn-text">
                    <span className={`dash-quick-btn-title ${isDark ? "text-main-dark" : "text-main-light"}`}>Set Budget</span>
                    <span className={isDark ? "text-muted-dark" : "text-muted-light"}>Monthly limit</span>
                  </span>
                </button>
                <button className="dash-quick-btn" onClick={() => navigate("/settings")}
                  style={{ "--qb-color": "#60A5FA", "--qb-bg": "rgba(96,165,250,0.1)" }}>
                  <span className="dash-quick-btn-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                  </span>
                  <span className="dash-quick-btn-text">
                    <span className={`dash-quick-btn-title ${isDark ? "text-main-dark" : "text-main-light"}`}>Settings</span>
                    <span className={isDark ? "text-muted-dark" : "text-muted-light"}>Preferences</span>
                  </span>
                </button>
              </div>
            </div>

            {/* Financial Health Mini Card */}
            <div className={`dash-card stagger-in`} style={{ animationDelay: "1250ms" }}>
              <p className={`chart-title ${isDark ? "text-main-dark" : "text-main-light"}`} style={{ marginBottom: 14 }}>Financial Health</p>
              <div className="dash-health-meter">
                <div className="dash-health-bar-track">
                  <div className="dash-health-bar-fill" style={{
                    width: `${Math.min(savingsRate, 100)}%`,
                    background: savingsRate >= 30 ? "linear-gradient(90deg, #22D3A5, #1D9E75)" : savingsRate >= 15 ? "linear-gradient(90deg, #F97316, #e67020)" : "linear-gradient(90deg, #FF5F7E, #e5506e)",
                  }} />
                </div>
                <div className="dash-health-labels">
                  <span className={isDark ? "text-muted-dark" : "text-muted-light"}>Savings rate</span>
                  <span style={{ color: savingsRate >= 30 ? "#22D3A5" : savingsRate >= 15 ? "#F97316" : "#FF5F7E", fontWeight: 600, fontSize: "1rem" }}>
                    {savingsRate}%
                  </span>
                </div>
              </div>

              {monthlyBudget > 0 && (
                <div className="dash-health-meter" style={{ marginTop: 16 }}>
                  <div className="dash-health-bar-track">
                    <div className="dash-health-bar-fill" style={{
                      width: `${Math.min((totalExpense / monthlyBudget) * 100, 100)}%`,
                      background: totalExpense > monthlyBudget ? "linear-gradient(90deg, #FF5F7E, #e5506e)" : "linear-gradient(90deg, #60A5FA, #2563EB)",
                    }} />
                  </div>
                  <div className="dash-health-labels">
                    <span className={isDark ? "text-muted-dark" : "text-muted-light"}>
                      Budget used {totalExpense > monthlyBudget && <span style={{ color: "#FF5F7E", fontWeight: 600 }}> (Exceeded)</span>}
                    </span>
                    <span style={{ color: totalExpense > monthlyBudget ? "#FF5F7E" : "#60A5FA", fontWeight: 600, fontSize: "1rem" }}>
                      {Math.round((totalExpense / monthlyBudget) * 100)}%
                    </span>
                  </div>
                </div>
              )}
              <div className="dash-health-stats">
                <div className="dash-health-stat">
                  <span className={isDark ? "text-muted-dark" : "text-muted-light"}>Income</span>
                  <span style={{ color: "#22D3A5", fontWeight: 600 }}>{formatINR(totalIncome)}</span>
                </div>
                <div className="dash-health-stat">
                  <span className={isDark ? "text-muted-dark" : "text-muted-light"}>Expenses</span>
                  <span style={{ color: "#FF5F7E", fontWeight: 600 }}>{formatINR(totalExpense)}</span>
                </div>
                <div className="dash-health-stat">
                  <span className={isDark ? "text-muted-dark" : "text-muted-light"}>Invested</span>
                  <span style={{ color: "#60A5FA", fontWeight: 600 }}>{formatINR(totalInvestment)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Budget Modal */}
      <BudgetModal isOpen={showBudgetModal} onClose={() => setShowBudgetModal(false)} />
    </>
  );
}
