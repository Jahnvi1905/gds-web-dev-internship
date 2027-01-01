# DETAILED FILE BREAKDOWN - Files to be Created/Modified

## FILES TO BE CREATED

---

### FILE 1: `src/pages/SchoolAdmin/SchoolAdmin.jsx`
**Type:** NEW PAGE  
**Purpose:** Main page wrapper for School Admin dashboard

```jsx
import { useState } from "react";
import { useTheme } from "../../hooks/useTheme.jsx";
import SchoolAdminLayout from "../../components/SchoolAdmin/SchoolAdminLayout.jsx";

export default function SchoolAdmin() {
  const { theme } = useTheme();
  const darkMode = theme === "dark";

  return (
    <SchoolAdminLayout darkMode={darkMode}>
      {/* SchoolAdminLayout handles Logo, Navbar, Sidebar, and Dashboard */}
    </SchoolAdminLayout>
  );
}
```
**Size:** ~20 lines  
**Dependencies:** useTheme hook, SchoolAdminLayout component

---

### FILE 2: `src/components/SchoolAdmin/SchoolAdminLayout.jsx`
**Type:** NEW LAYOUT COMPONENT  
**Purpose:** Main layout wrapper with Logo, Navbar, Sidebar, Dashboard

```jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SchoolAdminLogo from "./SchoolAdminLogo.jsx";
import SchoolAdminNavbar from "./SchoolAdminNavbar.jsx";
import SchoolAdminSidebar from "./SchoolAdminSidebar.jsx";
import SchoolAdminDashboard from "./SchoolAdminDashboard.jsx";

export default function SchoolAdminLayout({ darkMode, children }) {
  const [activePage, setActivePage] = useState("dashboard");
  const navigate = useNavigate();

  const handleNavigate = (page) => {
    setActivePage(page);
    // Additional routing logic
  };

  const pageMetaData = {
    dashboard: { title: "Dashboard", subtitle: "Welcome to School Admin Dashboard" },
    // ... other pages
  };

  return (
    <div className="min-h-screen" style={{ background: darkMode ? "#0b0f1c" : "#f3f7fd" }}>
      <div className="flex">
        {/* SchoolAdminSidebar */}
        {/* Main content area with Navbar and Dashboard */}
      </div>
    </div>
  );
}
```
**Size:** ~80 lines  
**Dependencies:** Navigation, other SchoolAdmin components

---

### FILE 3: `src/components/SchoolAdmin/SchoolAdminLogo.jsx`
**Type:** NEW COMPONENT  
**Purpose:** Logo component (converted from TSX)

```jsx
export function SchoolAdminLogo({ darkMode, maxWidth = "200px", maxHeight = "80px", className = "" }) {
  const logoPath = darkMode ? "/GDSLogoDark.jpeg" : "/GDSLogoLight.jpeg";

  return (
    <img
      src={logoPath}
      alt="Global Discovery Schools"
      className={className}
      style={{ maxWidth, maxHeight, height: "auto", width: "auto", objectFit: "contain", display: "block" }}
    />
  );
}
```
**Size:** ~15 lines  
**Dependencies:** None (pure React component)

---

### FILE 4: `src/components/SchoolAdmin/SchoolAdminNavbar.jsx`
**Type:** NEW COMPONENT  
**Purpose:** Navbar component (converted from TSX)

```jsx
import { Search, Bell, Sun, Moon, ChevronDown } from "lucide-react";

export default function SchoolAdminNavbar({ title, subtitle, darkMode, onToggleDark }) {
  const headerBg = darkMode ? "rgba(8,13,26,0.9)" : "rgba(248,251,255,0.9)";
  // ... style variables
  
  return (
    <header className="h-16 flex items-center justify-between px-6 gap-4" style={{ /* styles */ }}>
      {/* Header content */}
    </header>
  );
}
```
**Size:** ~80 lines  
**Dependencies:** lucide-react

---

### FILE 5: `src/components/SchoolAdmin/SchoolAdminSidebar.jsx`
**Type:** NEW COMPONENT  
**Purpose:** Sidebar component (converted from TSX)

```jsx
import { LayoutDashboard, School, Map, Upload, CheckSquare, Trophy, BarChart3, Lightbulb, Bell, Settings, LogOut, Zap, ChevronRight } from "lucide-react";
import { SchoolAdminLogo } from "./SchoolAdminLogo.jsx";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "schools", label: "Schools", icon: School },
  { id: "districts", label: "Districts", icon: Map },
  // ... 7 more items
];

export default function SchoolAdminSidebar({ activePage, onNavigate, darkMode }) {
  // ... sidebar rendering
  return (
    <aside className="fixed left-0 top-0 h-full w-60 flex flex-col z-40">
      {/* Logo, Nav items, Profile footer */}
    </aside>
  );
}
```
**Size:** ~150 lines  
**Dependencies:** lucide-react, SchoolAdminLogo

---

### FILE 6: `src/components/SchoolAdmin/SchoolAdminDashboard.jsx`
**Type:** NEW COMPONENT  
**Purpose:** Main dashboard content (converted from TSX)

```jsx
import { TrendingUp, TrendingDown, Camera, Video, Activity, Award, ArrowUpRight } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import SchoolAdminStatCard from "./SchoolAdminStatCard.jsx";
import { submissionFlow, districtPerf, recentSubmissions, topSchools, statusColor, badgeColor } from "../../data/schoolAdminMockData.js";

export default function SchoolAdminDashboard({ darkMode, onNavigate }) {
  // ... component logic
  return (
    <div className="space-y-6">
      {/* Stats row */}
      {/* Charts row */}
      {/* Bottom row with submissions, schools, quick actions */}
    </div>
  );
}
```
**Size:** ~250 lines  
**Dependencies:** recharts, lucide-react, mock data

---

### FILE 7: `src/components/SchoolAdmin/SchoolAdminStatCard.jsx`
**Type:** NEW COMPONENT  
**Purpose:** Reusable stat card (extracted from Dashboard)

```jsx
import { TrendingUp, TrendingDown } from "lucide-react";

export default function SchoolAdminStatCard({ label, value, change, positive, color, darkMode }) {
  return (
    <div className="rounded-2xl p-5 flex flex-col gap-3 transition-all hover:scale-[1.02]" style={{ /* styles */ }}>
      {/* Icon, value, label */}
    </div>
  );
}
```
**Size:** ~30 lines  
**Dependencies:** lucide-react

---

### FILE 8: `src/data/schoolAdminMockData.js`
**Type:** NEW DATA FILE  
**Purpose:** Mock data for School Admin dashboard

```javascript
export const submissionFlow = [
  { month: "Jan", submitted: 42, approved: 35, rejected: 4 },
  { month: "Feb", submitted: 58, approved: 48, rejected: 6 },
  // ... 6 months
];

export const districtPerf = [
  { name: "Central", score: 87 },
  { name: "North", score: 74 },
  // ... 5 districts
];

export const recentSubmissions = [
  { title: "Annual Sports Day Photos", type: "Photos", date: "10 Jun 2024", status: "Approved" },
  // ... 5 submissions
];

export const topSchools = [
  { name: "ABC International School", rank: 12, score: 892, badge: "Gold" },
  // ... 4 schools
];

export const statusColor = {
  "Approved": "#34d399",
  "Pending": "#f59e0b",
  "Under Review": "#4f7fff",
  "Sent Back": "#ef4444",
};

export const badgeColor = {
  "Platinum": "#e2e8f0",
  "Gold": "#f59e0b",
  "Silver": "#94a3b8",
  "Bronze": "#cd7c2f",
};
```
**Size:** ~80 lines  
**Dependencies:** None

---

### FILE 9: `src/lib/schoolAdminUtils.js`
**Type:** NEW UTILITIES FILE  
**Purpose:** School Admin specific utilities

```javascript
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const schoolAdminTheme = {
  light: {
    background: "#f3f7fd",
    foreground: "#0f172a",
    surface: "#ffffff",
    primary: "#2563eb",
    sidebar: "#f8fbff",
  },
  dark: {
    background: "#0b0f1c",
    foreground: "#e6e8ef",
    surface: "#121829",
    primary: "#2563eb",
    sidebar: "#090d1a",
  },
};

export const tiers = {
  Platinum: "#8b5cf6",
  Gold: "#f59e0b",
  Silver: "#94a3b8",
  Bronze: "#f97316",
};
```
**Size:** ~50 lines  
**Dependencies:** clsx, tailwind-merge

---

## FILES TO BE MODIFIED

---

### FILE 10: `src/routes/AppRoutes.jsx`
**Type:** MODIFIED ROUTING FILE  
**Changes Required:**

**BEFORE:**
```jsx
import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";
import AuthLayout from "../layouts/AuthLayout.jsx";
import Dashboard from "../pages/Dashboard/Dashboard.jsx";
import Login from "../pages/Auth/Login.jsx";
// ... other imports
```

**AFTER:**
```jsx
import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";
import AuthLayout from "../layouts/AuthLayout.jsx";
import Dashboard from "../pages/Dashboard/Dashboard.jsx";
import Login from "../pages/Auth/Login.jsx";
import SchoolAdmin from "../pages/SchoolAdmin/SchoolAdmin.jsx";  // ← NEW IMPORT
// ... other imports
```

**BEFORE (MainLayout routes section):**
```jsx
<Route element={<MainLayout />}>
  <Route path="/" element={<Dashboard />} />
  <Route path="/india-map" element={<IndiaMap />} />
  <Route path="/states" element={<States />} />
  // ... other routes
  <Route path="*" element={<Placeholder title="Not Found" />} />
</Route>
```

**AFTER (MainLayout routes section):**
```jsx
<Route element={<MainLayout />}>
  <Route path="/" element={<Dashboard />} />
  <Route path="/india-map" element={<IndiaMap />} />
  <Route path="/states" element={<States />} />
  <Route path="/school-admin" element={<SchoolAdmin />} />  // ← NEW ROUTE
  // ... other routes
  <Route path="*" element={<Placeholder title="Not Found" />} />
</Route>
```

**Size:** +2 lines added  
**Impact:** LOW - Only adds new import and route, doesn't modify existing routes

---

### FILE 11: `src/lib/pageMeta.js` (Optional)
**Type:** OPTIONAL MODIFICATION  
**Purpose:** Add page metadata for /school-admin route

**ADDITION:**
```javascript
"/school-admin": {
  title: "School Admin Dashboard",
  subtitle: "Monitor school submissions, approvals, and rankings"
}
```

**Size:** +3 lines added  
**Impact:** NONE - Optional for consistency

---

## SUMMARY

| Category | Count | Details |
|----------|-------|---------|
| **New Files** | 9 | 6 Components, 1 Page, 1 Data, 1 Utils |
| **Modified Files** | 1 | AppRoutes.jsx (2 lines) |
| **Optional Updates** | 1 | pageMeta.js |
| **Total New Lines** | ~850 | Across 9 new files |
| **Total Modified Lines** | 2 | In AppRoutes.jsx |
| **Existing Files Touched** | 0 | No existing code modified |
| **Breaking Changes** | 0 | Fully backward compatible |

---

## DEPENDENCIES VERIFIED

✅ **All required libraries already in package.json:**
- react: ^19.2.0
- react-router-dom: ^7.17.0
- recharts: ^2.15.4
- lucide-react: ^0.575.0
- tailwindcss: ^4.2.1
- clsx: ^2.1.1
- tailwind-merge: ^3.5.0

✅ **No new npm packages to install**

---

