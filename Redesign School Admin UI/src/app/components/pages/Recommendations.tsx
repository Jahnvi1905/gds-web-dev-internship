import { Star, TrendingUp, CheckCircle, Clock, Lightbulb, Package } from "lucide-react";

interface RecommendationsProps { darkMode: boolean; }

const expertFeedback = [
  { from: "Anurag", role: "Super Admin", action: "You are providing fun activities", category: "Activities", status: "In Progress", priority: "High" },
  { from: "Anurag", role: "Super Admin", action: "Organize and upload at least 2-3 quality activities per month with photos", category: "Activities", status: "Not Started", priority: "High" },
  { from: "Admin Team", role: "Regional Admin", action: "Add more diversity in your content — sports, cultural, academic", category: "Media", status: "Completed", priority: "Medium" },
  { from: "Admin Team", role: "Regional Admin", action: "Maintain consistency in file naming and descriptions", category: "Uploads", status: "In Progress", priority: "Low" },
  { from: "System", role: "Auto", action: "Your approval rate dropped last month — recheck quality guidelines", category: "Compliance", status: "Not Started", priority: "High" },
];

const previousRecs = [
  { date: "10 May 2024", action: "Answer GDS activity questions", by: "Super Admin", status: "Completed" },
  { date: "22 Apr 2024", action: "Complete school profile", by: "Super Admin", status: "Completed" },
  { date: "15 Apr 2024", action: "Upload 5 activities", by: "Regional Admin", status: "Completed" },
  { date: "01 Apr 2024", action: "Join orientation webinar", by: "Super Admin", status: "Completed" },
];

const priorityColor: Record<string, string> = { High: "#ef4444", Medium: "#f59e0b", Low: "#34d399" };
const statusColor: Record<string, string> = { "In Progress": "#4f7fff", "Not Started": "#8892a4", Completed: "#34d399" };

export function Recommendations({ darkMode }: RecommendationsProps) {
  const cardBg = darkMode ? "rgba(255,255,255,0.04)" : "#fff";
  const cardBorder = darkMode ? "1px solid rgba(255,255,255,0.07)" : "1px solid rgba(0,0,0,0.06)";
  const cardShadow = darkMode ? "none" : "0 2px 12px rgba(0,0,0,0.06)";
  const textPrimary = darkMode ? "#e2e8f0" : "#0f172a";
  const textMuted = darkMode ? "#8892a4" : "#64748b";

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Performance Score", value: "78%", icon: Star, color: "#f59e0b" },
          { label: "Current Rank", value: "#12", icon: TrendingUp, color: "#4f7fff" },
          { label: "Unresolved Items", value: "10", icon: Clock, color: "#8b5cf6" },
          { label: "Priority Areas", value: "3", icon: Lightbulb, color: "#ef4444" },
        ].map((s, i) => (
          <div key={i} className="rounded-2xl p-5" style={{ background: cardBg, border: cardBorder, boxShadow: cardShadow }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: `${s.color}18` }}>
              <s.icon size={18} style={{ color: s.color }} />
            </div>
            <div className="font-bold" style={{ color: s.color, fontSize: "1.5rem", lineHeight: 1 }}>{s.value}</div>
            <div className="text-sm mt-1" style={{ color: textPrimary }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Expert Feedback */}
        <div className="lg:col-span-2 rounded-2xl p-5" style={{ background: cardBg, border: cardBorder, boxShadow: cardShadow }}>
          <h3 className="font-semibold mb-4" style={{ color: textPrimary }}>Expert Feedback from Super Admin</h3>
          <div className="space-y-3">
            {expertFeedback.map((f, i) => (
              <div key={i} className="p-4 rounded-xl" style={{ background: darkMode ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)", border: darkMode ? "1px solid rgba(255,255,255,0.04)" : "1px solid rgba(0,0,0,0.04)" }}>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: "linear-gradient(135deg, #4f7fff, #8b5cf6)", flexShrink: 0 }}>
                      {f.from[0]}
                    </div>
                    <div>
                      <span className="text-sm font-medium" style={{ color: textPrimary }}>{f.from}</span>
                      <span className="text-xs ml-1" style={{ color: textMuted }}>· {f.role}</span>
                    </div>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${priorityColor[f.priority]}18`, color: priorityColor[f.priority] }}>{f.priority}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${statusColor[f.status]}18`, color: statusColor[f.status] }}>{f.status}</span>
                  </div>
                </div>
                <p className="text-sm" style={{ color: textMuted }}>{f.action}</p>
                <span className="text-xs mt-1 inline-block px-2 py-0.5 rounded-full" style={{ background: "rgba(79,127,255,0.1)", color: "#4f7fff" }}>{f.category}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          {/* Suggested improvements */}
          <div className="rounded-2xl p-5" style={{ background: cardBg, border: cardBorder, boxShadow: cardShadow }}>
            <h3 className="font-semibold mb-3" style={{ color: textPrimary }}>Suggested Improvements</h3>
            <ul className="space-y-2">
              {[
                "Upload more cultural activity videos",
                "Complete all pending achievement entries",
                "Improve photo quality with better lighting",
                "Add detailed descriptions to each upload",
                "Submit activities before the 25th of each month",
              ].map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-xs" style={{ color: textMuted }}>
                  <CheckCircle size={12} style={{ color: "#34d399", flexShrink: 0, marginTop: "1px" }} />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Ranking Growth Package promo card */}
          <div className="rounded-2xl p-5" style={{ background: "linear-gradient(135deg, rgba(79,127,255,0.15), rgba(139,92,246,0.1))", border: "1px solid rgba(79,127,255,0.2)" }}>
            <div className="flex items-center gap-2 mb-2">
              <Package size={16} style={{ color: "#4f7fff" }} />
              <h3 className="font-semibold text-sm" style={{ color: textPrimary }}>Ranking Growth Package</h3>
            </div>
            <p className="text-xs mb-3" style={{ color: textMuted }}>Personalized coaching to boost your rank from #12 to Top 10.</p>
            <button className="w-full py-2 rounded-xl text-sm font-medium transition-all hover:opacity-80"
              style={{ background: "linear-gradient(135deg, #4f7fff, #8b5cf6)", color: "#fff" }}>
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Previous Recommendations */}
      <div className="rounded-2xl p-5" style={{ background: cardBg, border: cardBorder, boxShadow: cardShadow }}>
        <h3 className="font-semibold mb-4" style={{ color: textPrimary }}>Previous Recommendations</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: darkMode ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.06)" }}>
                {["Date", "Action", "Assigned By", "Status"].map(h => (
                  <th key={h} className="text-left pb-3 pr-4 text-xs font-medium" style={{ color: textMuted }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {previousRecs.map((r, i) => (
                <tr key={i} style={{ borderBottom: darkMode ? "1px solid rgba(255,255,255,0.03)" : "1px solid rgba(0,0,0,0.03)" }}>
                  <td className="py-3 pr-4 text-xs" style={{ color: textMuted }}>{r.date}</td>
                  <td className="py-3 pr-4" style={{ color: textPrimary }}>{r.action}</td>
                  <td className="py-3 pr-4 text-xs" style={{ color: textMuted }}>{r.by}</td>
                  <td className="py-3">
                    <span className="text-xs px-2 py-0.5 rounded-full flex items-center gap-1 w-fit"
                      style={{ background: "rgba(52,211,153,0.12)", color: "#34d399" }}>
                      <CheckCircle size={10} /> {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
