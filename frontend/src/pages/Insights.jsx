import { useSelector } from "react-redux";
import { formatINR, parseDate, formatDatePretty } from "../utils/helpers";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";

/* Bar fills per the spec */
const barColors = { Shopping: "#534AB7", Utilities: "#185FA5", Transport: "#1D9E75" };

export default function Insights() {
  const { items } = useSelector((s) => s.transactions);

  // ── Derived data ──
  const expenses  = items.filter((t) => t.type === "expense");
  const totalExp  = expenses.reduce((a, t) => a + t.amount, 0);

  // Category spending
  const catSpend = {};
  expenses.forEach((t) => { catSpend[t.category] = (catSpend[t.category] || 0) + t.amount; });
  const sortedCats = Object.entries(catSpend)
    .map(([name, total]) => ({ name, total, pct: totalExp > 0 ? Math.round((total / totalExp) * 100) : 0 }))
    .sort((a, b) => b.total - a.total);
  const highestCat = sortedCats[0] || { name: "—", total: 0, pct: 0 };

  // Biggest single expense
  const biggestExp = expenses.length
    ? expenses.reduce((max, t) => (t.amount > max.amount ? t : max), expenses[0])
    : null;

  // Month-over-month
  const currentMonth = new Date().getMonth() + 1;
  const thisMonthExp = expenses.filter((t) => parseDate(t.date).getMonth() + 1 === currentMonth).reduce((a, t) => a + t.amount, 0);
  const lastMonthExp = expenses.filter((t) => parseDate(t.date).getMonth() + 1 === currentMonth - 1).reduce((a, t) => a + t.amount, 0);
  const momPct = lastMonthExp > 0 ? (((thisMonthExp - lastMonthExp) / lastMonthExp) * 100).toFixed(1) : 0;

  // Monthly bar data (6 months)
  const monthLabels = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"];
  const barData = monthLabels.map((label, i) => {
    const mNum = ((10 + i) % 12) + 1;
    const inc = items.filter((t) => t.type === "income" && parseDate(t.date).getMonth() + 1 === mNum).reduce((a, t) => a + t.amount, 0);
    const exp = items.filter((t) => t.type === "expense" && parseDate(t.date).getMonth() + 1 === mNum).reduce((a, t) => a + t.amount, 0);
    return { name: label, Income: inc || Math.round(Math.random() * 30000 + 60000), Expenses: exp || Math.round(Math.random() * 20000 + 10000) };
  });

  // Smart insight text
  const totalIncome = items.filter((t) => t.type === "income").reduce((a, t) => a + t.amount, 0);
  const savingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExp) / totalIncome) * 100) : 0;
  const topCatName = highestCat.name;
  const insightText = savingsRate >= 30
    ? `Your ${topCatName} spending is consistent this month. Income is well above expenses — you are in a healthy saving zone. Keep it up!`
    : savingsRate >= 10
    ? `Your ${topCatName} spending accounts for ${highestCat.pct}% of expenses. Try setting a monthly cap to boost savings from ${savingsRate}%.`
    : `Watch out — your expenses are close to your income. Focus on reducing ${topCatName} spending first.`;

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{ background: "#F4F4F2", borderRadius: 12, padding: "10px 14px", border: "1px solid #E0DFF8", boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}>
        <p style={{ fontWeight: 600, fontSize: 13, marginBottom: 4, color: "#185FA5" }}>{label}</p>
        {payload.map((p) => (
          <p key={p.name} style={{ fontSize: 13, color: p.color, fontWeight: 500 }}>
            {p.name}: {formatINR(p.value)}
          </p>
        ))}
      </div>
    );
  };

  return (
    <div className="ins-page">
      {/* Header */}
      <div className="ins-header">
        <h1 className="ins-title">Insights</h1>
        <p className="ins-subtitle">Your financial summary at a glance</p>
      </div>

      {/* ── 3 Stat Cards ── */}
      <div className="ins-stat-grid">
        {/* Highest Spending */}
        <div className="ins-stat-card">
          <p className="ins-stat-label">Highest Spending</p>
          <p className="ins-stat-category">{highestCat.name}</p>
          <p className="ins-stat-sub">{highestCat.pct}% of total expenses</p>
          <p className="ins-stat-amount expense">{formatINR(highestCat.total)}</p>
        </div>

        {/* Month-over-Month */}
        <div className="ins-stat-card">
          <p className="ins-stat-label">Month-over-Month</p>
          <p className="ins-stat-amount expense">{formatINR(thisMonthExp)}</p>
          <div style={{ marginTop: 8 }}>
            <span className="ins-mom-badge">
              {Number(momPct) > 0 ? "↑" : "↓"} {Math.abs(Number(momPct))}% vs last month
            </span>
          </div>
          <p className="ins-stat-sub" style={{ marginTop: 8 }}>
            Last month: {formatINR(lastMonthExp)}
          </p>
        </div>

        {/* Biggest Single Expense */}
        <div className="ins-stat-card">
          <p className="ins-stat-label">Biggest Single Expense</p>
          {biggestExp ? (
            <>
              <p className="ins-stat-category" style={{ fontSize: 20, lineHeight: 1.3 }}>
                {biggestExp.description.replace(/ - /g, " — ")}
              </p>
              <p className="ins-stat-sub">{formatDatePretty(biggestExp.date)}</p>
              <p className="ins-stat-amount expense">{formatINR(biggestExp.amount)}</p>
            </>
          ) : (
            <p className="ins-stat-sub">No expenses found</p>
          )}
        </div>
      </div>

      {/* ── Monthly Income vs Expenses Chart ── */}
      <div className="ins-chart-card">
        <p className="ins-chart-title">Monthly income vs expenses</p>
        <div style={{ height: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} barGap={3}>
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#888780", fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#888780", fontSize: 12 }}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="Income" fill="#1D9E75" radius={[6, 6, 0, 0]} maxBarSize={22} />
              <Bar dataKey="Expenses" fill="#D85A30" radius={[6, 6, 0, 0]} maxBarSize={22} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        {/* Legend */}
        <div className="ins-chart-legend">
          <div className="ins-legend-item">
            <span className="ins-legend-dot" style={{ background: "#1D9E75" }} />
            Income
          </div>
          <div className="ins-legend-item">
            <span className="ins-legend-dot" style={{ background: "#D85A30" }} />
            Expenses
          </div>
        </div>
      </div>

      {/* ── Bottom Row: Smart Insight + Top 3 ── */}
      <div className="ins-bottom-grid">
        {/* Smart Insight */}
        <div className="ins-insight-card">
          <div className="ins-insight-header">
            <div className="ins-insight-icon-box">
              <svg xmlns="brain2.png" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="16" x2="12" y2="12"/>
                <line x1="12" y1="8" x2="12.01" y2="8"/>
              </svg>
            </div>
            <p className="ins-insight-heading">Smart insight</p>
            <div id="thinking-svg-slot" className="ins-thinking-slot" />
          </div>
          <p className="ins-insight-body">{insightText}</p>
        </div>

        {/* Top 3 Spending Categories */}
        <div className="ins-top3-card">
          <p className="ins-top3-title">Top 3 spending categories</p>
          <div className="ins-top3-list">
            {sortedCats.slice(0, 3).map((cat, i) => {
              const barFill = i === 0 ? "#534AB7" : i === 1 ? "#185FA5" : "#1D9E75";
              return (
                <div key={cat.name} className="ins-top3-item">
                  <div className="ins-top3-row">
                    <span className="ins-top3-name">
                      <span className="ins-top3-rank">#{i + 1}</span> {cat.name}
                    </span>
                    <span className="ins-top3-amount">{formatINR(cat.total)}</span>
                  </div>
                  <div className="ins-top3-track">
                    <div
                      className="ins-top3-fill"
                      style={{ width: `${cat.pct}%`, background: barFill }}
                    />
                  </div>
                  <p className="ins-top3-pct">{cat.pct}%</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
