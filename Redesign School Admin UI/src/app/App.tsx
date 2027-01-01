import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Navbar } from "./components/Navbar";
import { Dashboard } from "./components/pages/Dashboard";
import { Schools } from "./components/pages/Schools";
import { Districts } from "./components/pages/Districts";
import { Uploads } from "./components/pages/Uploads";
import { MediaApproval } from "./components/pages/MediaApproval";
import { Rankings } from "./components/pages/Rankings";
import { Reports } from "./components/pages/Reports";
import { Recommendations } from "./components/pages/Recommendations";
import { Notifications } from "./components/pages/Notifications";
import { Settings } from "./components/pages/Settings";

const pageMeta: Record<string, { title: string; subtitle: string }> = {
  dashboard: { title: "School Admin Overview", subtitle: "Monitor your school's performance and activity" },
  schools: { title: "Schools", subtitle: "Manage your school information and profile" },
  districts: { title: "Districts", subtitle: "View district-wise performance and school participation" },
  uploads: { title: "Uploads", subtitle: "Upload and manage your school's media content" },
  "media-approval": { title: "Media Approval", subtitle: "Review and manage all media submissions from your school" },
  rankings: { title: "Rankings", subtitle: "Track your school's ranking points and performance history" },
  reports: { title: "Reports", subtitle: "Track your school's performance and analyse key insights" },
  recommendations: { title: "Recommendations & Feedback", subtitle: "Get personalised recommendations to improve your performance and ranking" },
  notifications: { title: "Notifications", subtitle: "Stay updated with important alerts and activities" },
  settings: { title: "Settings", subtitle: "Manage your account preferences and configurations" },
};

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(true);

  const meta = pageMeta[activePage] || pageMeta["dashboard"];

  return (
    <div className="flex h-screen overflow-hidden"
      style={{ background: darkMode ? "#080d1a" : "#eef2ff", color: darkMode ? "#e2e8f0" : "#0f172a" }}>
      {/* Sidebar */}
      <Sidebar activePage={activePage} onNavigate={setActivePage} darkMode={darkMode} />

      {/* Main content */}
      <div className="flex-1 flex flex-col ml-60 min-h-0">
        {/* Navbar */}
        <Navbar title={meta.title} subtitle={meta.subtitle} darkMode={darkMode} onToggleDark={() => setDarkMode(d => !d)} />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {activePage === "dashboard" && <Dashboard darkMode={darkMode} onNavigate={setActivePage} />}
          {activePage === "schools" && <Schools darkMode={darkMode} />}
          {activePage === "districts" && <Districts darkMode={darkMode} />}
          {activePage === "uploads" && <Uploads darkMode={darkMode} />}
          {activePage === "media-approval" && <MediaApproval darkMode={darkMode} />}
          {activePage === "rankings" && <Rankings darkMode={darkMode} />}
          {activePage === "reports" && <Reports darkMode={darkMode} />}
          {activePage === "recommendations" && <Recommendations darkMode={darkMode} />}
          {activePage === "notifications" && <Notifications darkMode={darkMode} />}
          {activePage === "settings" && <Settings darkMode={darkMode} onToggleDark={() => setDarkMode(d => !d)} />}
        </main>
      </div>
    </div>
  );
}
