import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { formatINR, parseDate, getMonthlyTrend } from "../utils/helpers";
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
  ComposedChart,
  Bar,
  Line,
  CartesianGrid,
  Legend,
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
        <span className={`kpi-label ${isDark ? "text-muted-dark" : "text-muted-light"}`}>{label}</span>
        <div className="kpi-icon" style={{ background: `${color}18`, color }}>
          {icon}
        </div>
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
  const { theme, monthlyBudget, role } = useSelector((s) => s.ui);
  const navigate = useNavigate();
  const isDark = theme === "dark";
  const isAdmin = role === "admin";
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
  const latestDate = items.length > 0 ? parseDate(items[0].date) : new Date();
  const currentMonthNum = latestDate.getMonth() + 1;
  const currentYearNum = latestDate.getFullYear();

  const currentMonthIncome = items
    .filter((t) => {
      const d = parseDate(t.date);
      return t.type === "income" && d.getMonth() + 1 === currentMonthNum && d.getFullYear() === currentYearNum;
    })
    .reduce((a, t) => a + t.amount, 0);

  const currentMonthExpense = items
    .filter((t) => {
      const d = parseDate(t.date);
      return t.type === "expense" && d.getMonth() + 1 === currentMonthNum && d.getFullYear() === currentYearNum;
    })
    .reduce((a, t) => a + t.amount, 0);

  const lastMonthIncome = items
    .filter((t) => {
      const d = parseDate(t.date);
      const m = d.getMonth() + 1;
      const y = d.getFullYear();
      const prevM = currentMonthNum === 1 ? 12 : currentMonthNum - 1;
      const prevY = currentMonthNum === 1 ? currentYearNum - 1 : currentYearNum;
      return t.type === "income" && m === prevM && y === prevY;
    })
    .reduce((a, t) => a + t.amount, 0);

  const lastMonthExpense = items
    .filter((t) => {
      const d = parseDate(t.date);
      const m = d.getMonth() + 1;
      const y = d.getFullYear();
      const prevM = currentMonthNum === 1 ? 12 : currentMonthNum - 1;
      const prevY = currentMonthNum === 1 ? currentYearNum - 1 : currentYearNum;
      return t.type === "expense" && m === prevM && y === prevY;
    })
    .reduce((a, t) => a + t.amount, 0);

  const expenseChangePct = lastMonthExpense > 0 
    ? Math.round(((currentMonthExpense - lastMonthExpense) / lastMonthExpense) * 100)
    : 0;
  
  // ── Donut ──
  const categorySpend = {};
  items.filter((t) => t.type === "expense").forEach((t) => {
    categorySpend[t.category] = (categorySpend[t.category] || 0) + t.amount;
  });
  const donutData = Object.entries(categorySpend).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);

  const topCategory = donutData.length > 0 ? donutData[0].name : "N/A";

  const budgetUsedPct = monthlyBudget > 0 ? Math.round((currentMonthExpense / monthlyBudget) * 100) : 0;

  // ── Chart data ──
  const chartData = getMonthlyTrend(items);

  // ── Missing Metrics Calculation ──
  const avgMonthlyExpense = totalExpense / 6; // Averaging over the 6 months shown in chart

  // ── Recent 5 ──
  const recent = [...items].sort((a, b) => parseDate(b.date) - parseDate(a.date)).slice(0, 5);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  const [activePieIndex, setActivePieIndex] = useState(-1);
  const onPieEnter = (_, index) => setActivePieIndex(index);
  const onPieLeave = () => setActivePieIndex(-1);

  const CustomChartTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-chart-tooltip">
          <p className="tooltip-date">{label} 2026</p>
          <div className="tooltip-row">
            <span className="row-label" style={{ color: "#22D3A5" }}>Income :</span>
            <span className="row-value" style={{ color: "#22D3A5" }}>{formatINR(payload[0].value)}</span>
          </div>
          <div className="tooltip-row">
            <span className="row-label" style={{ color: "#FF5F7E" }}>Expenses :</span>
            <span className="row-value" style={{ color: "#FF5F7E" }}>{formatINR(payload[1].value)}</span>
          </div>
          <div className="tooltip-row">
            <span className="row-label" style={{ color: "#60A5FA" }}>Balance :</span>
            <span className="row-value" style={{ color: "#60A5FA" }}>{formatINR(payload[2].value)}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <>
      {showWelcome && <WelcomeModal onClose={handleCloseWelcome} />}

      <div className="dashboard-root">
        {/* Welcome Greeting & Smart Insights */}
        <div className="dash-greeting-area stagger-in" style={{ animationDelay: "100ms", marginBottom: '24px' }}>
          <div>
            <h1 className={`dash-greeting ${isDark ? "text-slate-100" : "text-slate-900"}`}>{greeting}, {isAdmin ? "Sir" : "Guest"}</h1>
            <p className={`dash-sub-greeting ${isDark ? "text-slate-100" : "text-slate-900"}`}>Here's a snapshot of your finances today.</p>
          </div>
          <div className="dash-smart-insights-mini">
             <div className="insight-pill bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-800/30">
                <span className="insight-emoji">🧠</span>
                <p className="insight-text text-indigo-600 dark:text-indigo-400">
                  You spent <strong>{Math.abs(expenseChangePct)}% {expenseChangePct >= 0 ? "more" : "less"}</strong> than last month. 
                  <span className="mx-2 opacity-30">|</span>
                  <strong>{topCategory}</strong> is your top category.
                </p>
             </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="kpi-grid stagger-in">
          <KPICard
            label="Total Balance"
            value={totalBalance}
            color="#22D3A5"
            icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" /><path d="M3 5v14a2 2 0 0 0 2 2h16v-5" /><path d="M18 12a2 2 0 0 0 0 4h4v-4Z" /></svg>}
            delay={100}
            isDark={isDark}
          />
          <KPICard
            label="Total Income"
            value={totalIncome}
            color="#22D3A5"
            icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></svg>}
            delay={200}
            isDark={isDark}
          />
          <KPICard
            label="Total Expenses"
            value={totalExpense}
            color="#FF5F7E"
            icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7" /><polyline points="16 17 22 17 22 11" /></svg>}
            delay={300}
            isDark={isDark}
          />
          <KPICard
            label="Savings Rate"
            value={savingsRate}
            formattedValue={(v) => `${v.toFixed(1)}%`}
            color="#3b82f6"
            icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-1.5c2-1.5 2-2.7 2-4.5 0-5.3-7.5-6.5-11-5" /><path d="M7 14h.01" /><path d="M11 14h.01" /><path d="M15 14h.01" /></svg>}
            delay={400}
            isDark={isDark}
          />
          <KPICard
            label="Avg Monthly"
            value={avgMonthlyExpense}
            color="#22D3A5"
            icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>}
            delay={500}
            isDark={isDark}
          />
        </div>

        {/* Charts */}
        <div className="charts-grid">
          {/* Balance Trend Chart */}
          <div className={`chart-card stagger-in ${isDark ? "dark" : "light"}`} style={{ animationDelay: "600ms" }}>
            <div className="chart-header" style={{ marginBottom: 20 }}>
              <div>
                <p className={`chart-title ${isDark ? "text-[#F8FAFC]" : "text-[#0F172A]"}`} style={{ fontSize: '11px', letterSpacing: '0.1em', opacity: 0.6 }}>BALANCE TREND</p>
                <div className="chart-legend-inline">
                  <div className="legend-item">
                    <div className="legend-dot-small" style={{ backgroundColor: '#22D3A5' }} />
                    <span>Income</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-dot-small" style={{ backgroundColor: '#FF5F7E' }} />
                    <span>Expenses</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-dot-small" style={{ backgroundColor: '#3B82F6' }} />
                    <span>Balance</span>
                  </div>
                </div>
              </div>

            </div>

            <div className="chart-container-wrapper" style={{ height: 350, marginTop: 20 }}>
              <ResponsiveContainer width="100%" height="100%" minHeight={350} debounce={50}>
                <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} strokeOpacity={0.05} strokeDasharray="3 3" />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94A3B8", fontSize: 12, fontWeight: 600 }}
                    dy={10}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94A3B8", fontSize: 11, fontWeight: 600 }}
                    tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip content={<CustomChartTooltip />} cursor={{ fill: "rgba(0,0,0,0.02)" }} />
                  <Bar dataKey="income" fill="#22D3A5" stackId="stack" radius={[0, 0, 0, 0]} barSize={32} />
                  <Bar dataKey="expense" fill="#FF5F7E" stackId="stack" radius={[8, 8, 0, 0]} barSize={32} />
                  <Area
                    type="monotone"
                    dataKey="balance"
                    stroke="#3B82F6"
                    strokeWidth={4}
                    fillOpacity={1}
                    fill="url(#colorBalance)"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <div className="dash-chart-footer">
              <div className="footer-metric">
                <span className="metric-label">Avg Income</span>
                <span className="metric-value" style={{ color: "#22D3A5" }}>{formatINR(totalIncome / 6)}</span>
              </div>
              <div className="footer-metric">
                <span className="metric-label">Avg Expense</span>
                <span className="metric-value" style={{ color: "#FF5F7E" }}>{formatINR(totalExpense / 6)}</span>
              </div>
              <div className="footer-metric">
                <span className="metric-label">Net Saved</span>
                <span className="metric-value" style={{ color: "#60A5FA" }}>{formatINR(totalIncome - totalExpense)}</span>
              </div>
            </div>
          </div>

          {/* Spending Breakdown Donut */}
          <div className={`chart-card stagger-in ${isDark ? "dark" : "light"}`} style={{ animationDelay: "800ms" }}>
            <div className="chart-header">
              <div>
                <p className={`chart-title ${isDark ? "text-main-dark" : "text-main-light"}`}>SPENDING BREAKDOWN</p>
              </div>
            </div>

            <div className="donut-area-wrapper" style={{ minHeight: 320 }}>
              <div className="donut-visual">
                <ResponsiveContainer width="100%" height={320} minHeight={320} debounce={50}>
                  <PieChart>
                    <Pie
                      data={donutData}
                      cx="50%"
                      cy="50%"
                      innerRadius={isMobile ? 65 : 80}
                      outerRadius={isMobile ? 95 : 110}
                      paddingAngle={5}
                      dataKey="value"
                      onMouseEnter={onPieEnter}
                      onMouseLeave={onPieLeave}
                      stroke="none"
                      animationBegin={0}
                      animationDuration={1400}
                      animationEasing="ease-out"
                    >
                      {donutData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={CHART_COLORS[index % CHART_COLORS.length]}
                          opacity={activePieIndex === -1 ? 1 : activePieIndex === index ? 1 : 0.4}
                          scale={activePieIndex === index ? 1.1 : 1}
                          transition="all 0.3s ease"
                          style={{
                            transform: activePieIndex === index ? 'scale(1.05)' : 'scale(1)',
                            transformOrigin: 'center',
                            transition: 'all 0.3s ease'
                          }}
                        />
                      ))}
                    </Pie>
                    <Tooltip content={({ active, payload }) => {
                      if (active && payload?.length) {
                        return (
                          <div className="custom-chart-tooltip" style={{ minWidth: "auto", padding: "8px 12px" }}>
                            <p className="row-value" style={{ margin: 0 }}>{payload[0].name}: {formatINR(payload[0].value)}</p>
                          </div>
                        )
                      }
                      return null;
                    }} />
                  </PieChart>
                </ResponsiveContainer>
                {/* Total Center Text */}
                <div style={{ position: 'absolute', textAlign: 'center', pointerEvents: 'none', transform: 'translateY(-2px)' }}>
                  <p style={{ fontSize: isMobile ? '20px' : '24px', fontWeight: '800', margin: 0, color: isDark ? "#F8FAFC" : "#0F172A", letterSpacing: '-0.02em' }}>{formatINR(totalExpense)}</p>
                  <p style={{ fontSize: isMobile ? '9px' : '11px', fontWeight: '700', color: isDark ? "#94A3B8" : "#64748B", textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 2 }}>Monthly Total</p>
                </div>
              </div>

              <div className="donut-legend-side">
                {donutData.map((d, i) => (
                  <div key={d.name} className="legend-item-row" onMouseEnter={() => onPieEnter(null, i)} onMouseLeave={onPieLeave} style={{ opacity: activePieIndex === -1 ? 1 : activePieIndex === i ? 1 : 0.5, cursor: 'default' }}>
                    <div className="legend-left">
                      <div className="legend-dot" style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }} />
                      <span className="legend-cat-name">{d.name}</span>
                    </div>
                    <div className="legend-right">
                      <span className="legend-pct">{((d.value / totalExpense) * 100).toFixed(1)}%</span>
                      <span className="legend-amount">{formatINR(d.value)}</span>
                    </div>
                  </div>
                ))}
              </div>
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
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                  </span>
                  <span className="dash-quick-btn-text">
                    <span className={`dash-quick-btn-title ${isDark ? "text-main-dark" : "text-main-light"}`}>Add Transaction</span>
                    <span className={isDark ? "text-muted-dark" : "text-muted-light"}>New entry</span>
                  </span>
                </button>
                <button className="dash-quick-btn" onClick={() => navigate("/insights")}
                  style={{ "--qb-color": "#FB7185", "--qb-bg": "rgba(251, 113, 133,0.1)" }}>
                  <span className="dash-quick-btn-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
                  </span>
                  <span className="dash-quick-btn-text">
                    <span className={`dash-quick-btn-title ${isDark ? "text-main-dark" : "text-main-light"}`}>View Insights</span>
                    <span className={isDark ? "text-muted-dark" : "text-muted-light"}>Analytics</span>
                  </span>
                </button>
                <button className="dash-quick-btn" onClick={() => setShowBudgetModal(true)}
                  style={{ "--qb-color": "#F97316", "--qb-bg": "rgba(249,115,22,0.1)" }}>
                  <span className="dash-quick-btn-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                  </span>
                  <span className="dash-quick-btn-text">
                    <span className={`dash-quick-btn-title ${isDark ? "text-main-dark" : "text-main-light"}`}>Set Budget</span>
                    <span className={isDark ? "text-muted-dark" : "text-muted-light"}>Monthly limit</span>
                  </span>
                </button>
                <button className="dash-quick-btn" onClick={() => navigate("/settings")}
                  style={{ "--qb-color": "#60A5FA", "--qb-bg": "rgba(96,165,250,0.1)" }}>
                  <span className="dash-quick-btn-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
                  </span>
                  <span className="dash-quick-btn-text">
                    <span className={`dash-quick-btn-title ${isDark ? "text-main-dark" : "text-main-light"}`}>Settings</span>
                    <span className={isDark ? "text-muted-dark" : "text-muted-light"}>Preferences</span>
                  </span>
                </button>
              </div>
            </div>

            <div className={`dash-card stagger-in`} style={{ animationDelay: "1250ms" }}>
              <p className={`chart-title ${isDark ? "text-main-dark" : "text-main-light"}`} style={{ marginBottom: 14 }}>Financial Health</p>

              <div className="dash-health-meter">
                <AnimatedBar percent={Math.min(savingsRate, 100)} color={savingsRate >= 30 ? "#22D3A5" : savingsRate >= 15 ? "#F97316" : "#FF5F7E"} delay={1350} />
                <div className="dash-health-labels">
                  <span className={isDark ? "text-muted-dark" : "text-muted-light"}>Savings rate</span>
                  <span style={{ color: savingsRate >= 30 ? "#22D3A5" : savingsRate >= 15 ? "#F97316" : "#FF5F7E", fontWeight: 600, fontSize: "1rem" }}>
                    {savingsRate}%
                  </span>
                </div>
              </div>

              {monthlyBudget > 0 && (
                <div className="dash-health-meter" style={{ marginTop: 16 }}>
                  <AnimatedBar percent={Math.min(budgetUsedPct, 100)} color={budgetUsedPct > 100 ? "#FF5F7E" : budgetUsedPct > 85 ? "#F97316" : "#60A5FA"} delay={1450} />
                  <div className="dash-health-labels">
                    <span className={isDark ? "text-muted-dark" : "text-muted-light"}>
                      Budget used {budgetUsedPct > 100 && <span style={{ color: "#FF5F7E", fontWeight: 600 }}> (Exceeded)</span>}
                    </span>
                    <span style={{ color: budgetUsedPct > 100 ? "#FF5F7E" : "#60A5FA", fontWeight: 600, fontSize: "1rem" }}>
                      {budgetUsedPct}%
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
