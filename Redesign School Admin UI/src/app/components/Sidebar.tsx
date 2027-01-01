import {
  LayoutDashboard, School, Map, Upload, CheckSquare,
  Trophy, BarChart3, Lightbulb, Bell, Settings,
  LogOut, Zap, ChevronRight
} from "lucide-react";
import { Logo } from "./Logo";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "schools", label: "Schools", icon: School },
  { id: "districts", label: "Districts", icon: Map },
  { id: "uploads", label: "Uploads", icon: Upload },
  { id: "media-approval", label: "Media Approval", icon: CheckSquare, badge: 8 },
  { id: "rankings", label: "Rankings", icon: Trophy },
  { id: "reports", label: "Reports", icon: BarChart3 },
  { id: "recommendations", label: "Recommendations", icon: Lightbulb },
  { id: "notifications", label: "Notifications", icon: Bell, badge: 3 },
  { id: "settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  darkMode: boolean;
}

export function Sidebar({ activePage, onNavigate, darkMode }: SidebarProps) {
  const sidebarBg = darkMode ? "#0d1127" : "#f8fbff";
  const sidebarBorder = darkMode ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(59,130,246,0.15)";
  const sidebarText = darkMode ? "#e2e8f0" : "#0f172a";
  const mutedText = darkMode ? "rgba(255,255,255,0.3)" : "rgba(15,23,42,0.5)";
  const accentColor = darkMode ? "#4f7fff" : "#2563eb";
  const hoveredBg = darkMode ? "rgba(255,255,255,0.04)" : "rgba(59,130,246,0.06)";
  const activeBgColor = darkMode ? "linear-gradient(135deg, rgba(79,127,255,0.25), rgba(139,92,246,0.15))" : "linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.08))";
  const activeBorderColor = darkMode ? "rgba(79,127,255,0.3)" : "rgba(59,130,246,0.3)";
  const badgeDangerBg = darkMode ? "rgba(239,68,68,0.2)" : "rgba(239,68,68,0.15)";
  const badgeInfoBg = darkMode ? "rgba(79,127,255,0.2)" : "rgba(59,130,246,0.15)";
  const inactiveIconColor = darkMode ? "rgba(255,255,255,0.45)" : "rgba(15,23,42,0.45)";
  const inactiveTextColor = darkMode ? "rgba(255,255,255,0.6)" : "rgba(15,23,42,0.7)";
  const profileBg = darkMode ? "rgba(255,255,255,0.04)" : "rgba(59,130,246,0.06)";
  const profileText = darkMode ? "#e2e8f0" : "#0f172a";
  const profileMutedText = darkMode ? "rgba(255,255,255,0.4)" : "rgba(15,23,42,0.6)";
  const borderColor = darkMode ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(59,130,246,0.15)";

  return (
    <aside className="fixed left-0 top-0 h-full w-60 flex flex-col z-40"
      style={{ background: sidebarBg, borderRight: sidebarBorder }}>
      {/* Logo */}
   <div
  className="px-4 py-3 flex items-center justify-center h-28"
  style={{ borderBottom: borderColor }}
>
  <div
    style={{
      border: "1px solid #2f4f8f",
      borderRadius: "8px",
      padding: "8px",
      backgroundColor: "transparent",
    }}
  >
    <Logo
      darkMode={darkMode}
      maxWidth="220px"
      maxHeight="90px"
    />
  </div>
</div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <div className="mb-1 px-2 pb-2">
          <span className="text-xs font-semibold tracking-wider" style={{ color: mutedText }}>MAIN MENU</span>
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-0.5 transition-all duration-200 group relative"
              style={{
                background: isActive ? activeBgColor : "transparent",
                border: isActive ? `1px solid ${activeBorderColor}` : "1px solid transparent",
              }}
            >
              <Icon
                size={17}
                style={{ color: isActive ? accentColor : inactiveIconColor, flexShrink: 0 }}
                className="transition-colors group-hover:text-blue-400"
              />
              <span className="text-sm flex-1 text-left transition-colors"
                style={{ color: isActive ? sidebarText : inactiveTextColor }}>
                {item.label}
              </span>
              {item.badge && (
                <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold"
                  style={{ background: item.id === "media-approval" ? badgeDangerBg : badgeInfoBg, color: item.id === "media-approval" ? "#ef4444" : accentColor }}>
                  {item.badge}
                </span>
              )}
              {isActive && <ChevronRight size={14} style={{ color: accentColor }} />}
            </button>
          );
        })}
      </nav>

      {/* Bottom profile */}
      <div className="px-3 pb-4" style={{ borderTop: borderColor, paddingTop: "12px" }}>
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl" style={{ background: profileBg }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
            style={{ background: "linear-gradient(135deg, #4f7fff, #8b5cf6)" }}>
            SA
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate" style={{ color: profileText }}>School Admin</div>
            <div className="text-xs truncate" style={{ color: profileMutedText }}>abc@gdschool.in</div>
          </div>
          <button className="opacity-40 hover:opacity-80 transition-opacity">
            <LogOut size={15} style={{ color: profileText }} />
          </button>
        </div>
      </div>
    </aside>
  );
}
