import { Download, Calendar } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

interface ReportsProps { darkMode: boolean; }

const submissionData = [
  { month: "Jan", Submitted: 42, Approved: 35, Rejected: 4, Pending: 3 },
  { month: "Feb", Submitted: 58, Approved: 48, Rejected: 6, Pending: 4 },
  { month: "Mar", Submitted: 71, Approved: 60, Rejected: 8, Pending: 3 },
  { month: "Apr", Submitted: 65, Approved: 55, Rejected: 7, Pending: 3 },
  { month: "May", Submitted: 89, Approved: 75, Rejected: 10, Pending: 4 },
];

const activityBreakdown = [
  { name: "Sports", value: 32, color: "#4f7fff" },
  { name: "Cultural", value: 24, color: "#8b5cf6" },
  { name: "Academic", value: 28, color: "#22d3ee" },
  { name: "Health", value: 10, color: "#34d399" },
  { name: "Social", value: 6, color: "#f59e0b" },
];

const monthlyActivity = [
  { month: "Jan", Activities: 18, Videos: 8, Photos: 22 },
  { month: "Feb", Activities: 22, Videos: 10, Photos: 28 },
  { month: "Mar", Activities: 19, Videos: 12, Photos: 31 },
  { month: "Apr", Activities: 25, Videos: 14, Photos: 35 },
  { month: "May", Activities: 28, Videos: 16, Photos: 40 },
];

const insights = [
  { label: "Best Performing Month", value: "May 2024", color: "#34d399" },
  { label: "Approval Rate", value: "84%", color: "#4f7fff" },
  { label: "Avg. Monthly Uploads", value: "65", color: "#8b5cf6" },
  { label: "Total Activities", value: "128", color: "#f59e0b" },
];

export function Reports({ darkMode }: ReportsProps) {
  const cardBg = darkMode ? "rgba(255,255,255,0.04)" : "#fff";
  const cardBorder = darkMode ? "1px solid rgba(255,255,255,0.07)" : "1px solid rgba(0,0,0,0.06)";
  const cardShadow = darkMode ? "none" : "0 2px 12px rgba(0,0,0,0.06)";
  const textPrimary = darkMode ? "#e2e8f0" : "#0f172a";
  const textMuted = darkMode ? "#8892a4" : "#64748b";
  const gridLine = darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)";

  return (
    <div className="space-y-6">
      {/* Header actions */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {["01 Apr 2024 – 31 May 2024"].map(r => (
            <button key={r} className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm"
              style={{ background: cardBg, border: cardBorder, color: textMuted }}>
              <Calendar size={14} /> {r}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all hover:opacity-80"
          style={{ background: "linear-gradient(135deg, #4f7fff, #8b5cf6)", color: "#fff" }}>
          <Download size={14} /> Download Report
        </button>
      </div>

      {/* Performance Insights row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {insights.map((ins, i) => (
          <div key={i} className="rounded-2xl p-4" style={{ background: cardBg, border: cardBorder, boxShadow: cardShadow }}>
            <div className="font-bold" style={{ color: ins.color, fontSize: "1.5rem", lineHeight: 1 }}>{ins.value}</div>
            <div className="text-sm mt-1" style={{ color: textMuted }}>{ins.label}</div>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl p-5" style={{ background: cardBg, border: cardBorder, boxShadow: cardShadow }}>
          <h3 className="font-semibold mb-1" style={{ color: textPrimary }}>Submission Analytics</h3>
          <p className="text-xs mb-4" style={{ color: textMuted }}>Last 5 months</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={submissionData}>
              <defs>
                {[["blueG", "#4f7fff"], ["greenG", "#34d399"]].map(([id, c]) => (
                  <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={c} stopOpacity={0.25} />
                    <stop offset="95%" stopColor={c} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridLine} />
              <XAxis dataKey="month" stroke={textMuted} tick={{ fontSize: 11 }} />
              <YAxis stroke={textMuted} tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ background: darkMode ? "#0f1631" : "#fff", border: "1px solid rgba(79,127,255,0.2)", borderRadius: "12px", color: textPrimary }} />
              <Legend />
              <Area type="monotone" dataKey="Submitted" stroke="#4f7fff" fill="url(#blueG)" strokeWidth={2} />
              <Area type="monotone" dataKey="Approved" stroke="#34d399" fill="url(#greenG)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl p-5" style={{ background: cardBg, border: cardBorder, boxShadow: cardShadow }}>
          <h3 className="font-semibold mb-1" style={{ color: textPrimary }}>Activity Breakdown</h3>
          <p className="text-xs mb-2" style={{ color: textMuted }}>By category</p>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={activityBreakdown} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" strokeWidth={0}>
                  {activityBreakdown.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: darkMode ? "#0f1631" : "#fff", border: "1px solid rgba(79,127,255,0.2)", borderRadius: "12px", color: textPrimary }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 flex-1">
              {activityBreakdown.map((a, i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: a.color }} />
                  <span style={{ color: textMuted }} className="flex-1">{a.name}</span>
                  <span className="font-semibold" style={{ color: a.color }}>{a.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl p-5" style={{ background: cardBg, border: cardBorder, boxShadow: cardShadow }}>
          <h3 className="font-semibold mb-1" style={{ color: textPrimary }}>Monthly Activity Overview</h3>
          <p className="text-xs mb-4" style={{ color: textMuted }}>Submissions and approvals</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={monthlyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridLine} />
              <XAxis dataKey="month" stroke={textMuted} tick={{ fontSize: 11 }} />
              <YAxis stroke={textMuted} tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ background: darkMode ? "#0f1631" : "#fff", border: "1px solid rgba(79,127,255,0.2)", borderRadius: "12px", color: textPrimary }} />
              <Legend />
              <Bar dataKey="Activities" fill="#4f7fff" radius={[4,4,0,0]} />
              <Bar dataKey="Videos" fill="#8b5cf6" radius={[4,4,0,0]} />
              <Bar dataKey="Photos" fill="#22d3ee" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl p-5" style={{ background: cardBg, border: cardBorder, boxShadow: cardShadow }}>
          <h3 className="font-semibold mb-4" style={{ color: textPrimary }}>Achievement Summary</h3>
          <div className="space-y-3">
            {[
              { label: "Total Achievements", value: 32, max: 50, color: "#f59e0b" },
              { label: "State Level", value: 8, max: 20, color: "#4f7fff" },
              { label: "National Level", value: 3, max: 10, color: "#8b5cf6" },
            ].map((a, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs mb-1">
                  <span style={{ color: textMuted }}>{a.label}</span>
                  <span className="font-semibold" style={{ color: a.color }}>{a.value}/{a.max}</span>
                </div>
                <div className="h-2 rounded-full" style={{ background: darkMode ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)" }}>
                  <div className="h-full rounded-full" style={{ width: `${(a.value / a.max) * 100}%`, background: a.color }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-xl" style={{ background: "rgba(34,211,238,0.08)", border: "1px solid rgba(34,211,238,0.15)" }}>
            <p className="text-xs" style={{ color: "#22d3ee" }}>🎉 Your school is performing well! Keep up the great work to reach the top 10.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
