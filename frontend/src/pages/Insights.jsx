import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { formatINR, parseDate, getMonthlyTrend } from "../utils/helpers";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip,
  AreaChart, Area, CartesianGrid, ScatterChart, Scatter, ZAxis, Cell
} from "recharts";

export default function Insights() {
  const { items } = useSelector((s) => s.transactions);
  const { theme } = useSelector((s) => s.ui);
  const isDark = theme === "dark";

  // ── Fresh Palette Orchestration ──
  const palette = useMemo(() => ({
    // Premium Mode-Aware Palette
    income: isDark ? "#34D399" : "#059669",  // Emerald 400 vs 600
    expense: isDark ? "#F87171" : "#DC2626", // Red 400 vs 600
    savings: isDark ? "#818CF8" : "#4F46E5", // Indigo 400 vs 600
    accent: isDark ? "#FBBF24" : "#D97706",  // Amber 400 vs 600
    neutral: isDark ? "#A1A1AA" : "#52525B", // Zinc 400 vs 600
    grid: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)",
    textMuted: isDark ? "#94A3B8" : "#64748B",
    cardBg: isDark ? "rgba(30, 41, 59, 0.7)" : "#FFFFFF"
  }), [isDark]);

  const stats = useMemo(() => {
    const expenses = items.filter((t) => t.type === "expense");
    const income = items.filter((t) => t.type === "income");
    const totalExp = expenses.reduce((a, t) => a + t.amount, 0);
    const totalInc = income.reduce((a, t) => a + t.amount, 0);
    const savingsRate = totalInc > 0 ? Math.round(((totalInc - totalExp) / totalInc) * 100) : 0;

    const timelineData = getMonthlyTrend(items, 6);

    const catSpend = {};
    expenses.forEach((t) => { catSpend[t.category] = (catSpend[t.category] || 0) + t.amount; });
    const sortedCats = Object.entries(catSpend)
      .map(([name, total]) => ({
        name,
        total,
        pct: totalExp > 0 ? Math.round((total / totalExp) * 100) : 0,
        color: name === "Investments" || name === "Savings" ? palette.accent : 
               name === "Food & Dining" || name === "Shopping" ? palette.expense : 
               name === "Utilities" || name === "Transport" ? palette.income :
               name === "Entertainment" || name === "Travel" ? palette.savings :
               palette.neutral
      }))
      .sort((a, b) => b.total - a.total);

    // Bubble Graph Data Mapping (Spend Intensity)
    const bubbleData = sortedCats.map(cat => {
      const catCount = expenses.filter(t => t.category === cat.name).length;
      return {
        name: cat.name,
        x: catCount,           // Frequency
        y: cat.total,          // Impact
        z: cat.total / (catCount || 1), // Avg Transaction Size (Radius)
        color: cat.color
      };
    });

    const avgMonthlyExp = totalExp / 6;
    const latestExp = timelineData[timelineData.length - 1]?.expense || 0;
    const isLower = latestExp < avgMonthlyExp;
    const diffAmt = Math.abs(latestExp - avgMonthlyExp);

    // Extra dynamic insights
    const bestMonth = [...timelineData].sort((a, b) => (b.income - b.expense) - (a.income - a.expense))[0];
    const firstMonthInc = timelineData[0]?.income || 0;
    const lastMonthInc = timelineData[timelineData.length - 1]?.income || 0;
    const incomeGrowth = firstMonthInc > 0 
      ? (((lastMonthInc - firstMonthInc) / firstMonthInc) * 100).toFixed(1)
      : "0.0";

    return { 
      totalExp, totalInc, savingsRate, 
      timelineData, sortedCats, 
      bubbleData, 
      avgMonthlyExp, latestExp, isLower, diffAmt,
      bestMonth, incomeGrowth
    };
  }, [items, palette]);

  return (
    <div className={`pb-24 px-4 pt-6 md:pt-10 lg:pt-12 transition-colors duration-500 ins-container-main-wrap min-h-screen`}>
      <div className="ins-container-editorial">

        {/* KPI Grid */}
        <div className="ins-grid-kpi">
          <div className="ins-card-editorial">
            <p className="ins-label-caps">🏆 Top Spending Category</p>
            <p className="ins-value-hero">{stats.sortedCats[0]?.name || "Investment"}</p>
            <p className="ins-desc-text">
              You spent <span className="font-bold" style={{ color: palette.income }}>{formatINR(stats.sortedCats[0]?.total || 30000)}</span> on {stats.sortedCats[0]?.name || "Investment"}, making it your largest sector.
            </p>
            <div className="ins-progress-slim">
              <div
                className="ins-progress-fill"
                style={{ width: `${stats.sortedCats[0]?.pct || 40}%`, backgroundColor: palette.accent }}
              />
            </div>
          </div>

          <div className="ins-card-editorial">
            <p className="ins-label-caps">💡 Best Savings Month</p>
            <p className="ins-value-hero">{stats.bestMonth?.name || "N/A"}</p>
            <p className="ins-desc-text">
              You saved <span className="font-bold" style={{ color: palette.income }}>{formatINR(stats.bestMonth ? (stats.bestMonth.income - stats.bestMonth.expense) : 0)}</span> in {stats.bestMonth?.name || "your best month"}, your most efficient period.
            </p>
          </div>

          <div className="ins-card-editorial">
            <p className="ins-label-caps">📊 Latest vs Average</p>
            <p className="ins-value-hero">
              {stats.isLower ? "▼ Lower" : "▲ Higher"}
            </p>
            <p className="ins-desc-text">
              Spending is <span className="font-bold" style={{ color: stats.isLower ? palette.income : palette.expense }}>{formatINR(stats.diffAmt)}</span> {stats.isLower ? "below" : "above"} your average of {formatINR(stats.avgMonthlyExp || 19915)}.
            </p>
          </div>

          <div className="ins-card-editorial">
            <p className="ins-label-caps">📈 Income Growth</p>
            <p className="ins-value-hero">{stats.incomeGrowth}%</p>
            <p className="ins-desc-text">
              Your income has <span className="font-bold" style={{ color: palette.income }}>{Number(stats.incomeGrowth) >= 0 ? "grown" : "declined"}</span> since the start of the tracked period.
            </p>
          </div>

          <div className="ins-card-editorial">
            <p className="ins-label-caps">💰 Overall Savings Rate</p>
            <p className="ins-value-hero">{stats.savingsRate}%</p>
            <p className="ins-desc-text">
              You save <span className="font-bold" style={{ color: palette.income }}>{stats.savingsRate}%</span> of your income. Healthy rate ≥ 20%.
            </p>
            <div className="ins-progress-slim">
              <div
                className="ins-progress-fill"
                style={{ width: `${stats.savingsRate}%`, backgroundColor: palette.savings }}
              />
            </div>
          </div>

          <div className="ins-card-editorial">
            <p className="ins-label-caps">✈️ Expense Categories</p>
            <p className="ins-value-hero">{stats.sortedCats.length}</p>
            <p className="ins-desc-text">
              Expenses spread across <span className="font-bold" style={{ color: palette.income }}>{stats.sortedCats.length} categories</span>. Identifying savings opportunities.
            </p>
          </div>
        </div>

        {/* Charts & Distributions — With Balanced Spacing */}
        <div className="space-y-20 mt-4">

          <div className="ins-card-editorial">
            <div className="ins-chart-header">
              <p className="ins-chart-title">Monthly Comparison</p>
              <p className="ins-label-caps">Inflow vs Outflow</p>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.timelineData} barGap={12}>
                  <CartesianGrid vertical={false} stroke={palette.grid} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: palette.textMuted, fontSize: 11 }} dy={10} />
                  <YAxis hide domain={[0, 'dataMax + 20000']} />
                  <Tooltip cursor={{ fill: 'transparent' }} content={<CustomTooltip palette={palette} />} />
                  <Bar dataKey="income" fill={palette.income} radius={[4, 4, 0, 0]} barSize={12} />
                  <Bar dataKey="expense" fill={palette.expense} radius={[4, 4, 0, 0]} barSize={12} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="ins-card-editorial">
            <div className="ins-chart-header">
              <p className="ins-chart-title">Category Distribution</p>
              <p className="ins-label-caps">All time</p>
            </div>
            <div className="ins-dist-list">
              {stats.sortedCats.map((cat) => (
                <div key={cat.name} className="ins-dist-item">
                  <p className="ins-dist-label">
                    {cat.name}
                  </p>
                  <div className="ins-dist-bar-wrapper">
                    <div className="ins-progress-slim">
                      <div
                        className="ins-progress-fill"
                        style={{ width: `${cat.pct}%`, backgroundColor: cat.color }}
                      />
                    </div>
                    <p className="ins-dist-pct">{cat.pct}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <h2 className="text-xl font-bold uppercase tracking-widest opacity-40 mb-12 px-4 text-center">Behavioral DNA</h2>

            <div className="space-y-20">
              <div className="ins-card-editorial">
                <p className="ins-chart-title">The Wealth Gap (Area View)</p>
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%" minHeight={280} debounce={50}>
                    <AreaChart data={stats.timelineData}>
                      <defs>
                        <linearGradient id="gapColor" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={palette.income} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={palette.income} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid vertical={false} stroke={palette.grid} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: palette.textMuted, fontSize: 11 }} />
                      <YAxis hide />
                      <Tooltip content={<CustomTooltip palette={palette} />} />
                      <Area type="monotone" dataKey="income" stroke={palette.income} strokeWidth={4} fill="url(#gapColor)" />
                      <Area type="monotone" dataKey="expense" stroke={palette.expense} strokeWidth={3} fill="transparent" strokeDasharray="8 8" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="ins-card-editorial">
                <p className="ins-chart-title">Spend Intensity Map (Bubble Graph)</p>
                <div className="h-[320px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} />
                      <XAxis 
                        type="number" 
                        dataKey="x" 
                        name="Frequency" 
                        unit=" txns" 
                        label={{ value: 'Frequency', position: 'insideBottom', offset: -10, fill: palette.textMuted, fontSize: 10 }}
                        tick={{ fill: palette.textMuted, fontSize: 10 }}
                        axisLine={false}
                      />
                      <YAxis 
                        type="number" 
                        dataKey="y" 
                        name="Impact" 
                        unit="₹" 
                        label={{ value: 'Total Impact', angle: -90, position: 'insideLeft', fill: palette.textMuted, fontSize: 10 }}
                        tick={{ fill: palette.textMuted, fontSize: 10 }}
                        tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`}
                        axisLine={false}
                      />
                      <ZAxis type="number" dataKey="z" range={[100, 1500]} name="Avg Value" unit="₹" />
                      <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomBubbleTooltip palette={palette} />} />
                      <Scatter name="Categories" data={stats.bubbleData}>
                        {stats.bubbleData.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.color} 
                            fillOpacity={isDark ? 0.7 : 0.8} 
                            stroke={isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)"}
                            strokeWidth={1} 
                          />
                        ))}
                      </Scatter>
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, palette }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-slate-100 dark:border-white/10 min-w-[180px]">
        <p className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400 mb-3 tracking-widest">{payload[0].payload.name}</p>
        <div className="space-y-2">
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center justify-between gap-8">
              <span className="text-[11px] font-bold uppercase opacity-70 text-slate-600 dark:text-slate-300">
                {entry.name}
              </span>
              <span className="text-sm font-black tracking-tight text-slate-900 dark:text-white">{formatINR(entry.value)}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const CustomBubbleTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl p-5 rounded-2xl shadow-2xl border border-slate-100 dark:border-white/10 min-w-[200px]">
        <p className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400 mb-4 tracking-widest">{data.name}</p>
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-12">
            <span className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">Frequency</span>
            <span className="text-sm font-black tracking-tight text-slate-900 dark:text-white">{data.x} Transactions</span>
          </div>
          <div className="flex items-center justify-between gap-12">
            <span className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">Total Cost</span>
            <span className="text-sm font-black tracking-tight" style={{ color: data.color }}>{formatINR(data.y)}</span>
          </div>
          <div className="flex items-center justify-between gap-12">
            <span className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">Avg / Txn</span>
            <span className="text-sm font-black tracking-tight text-slate-900 dark:text-white">{formatINR(data.z)}</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};