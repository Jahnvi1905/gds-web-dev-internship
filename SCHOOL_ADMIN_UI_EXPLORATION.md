# School Admin UI - Project Structure Exploration

**Project Location:** `Redesign School Admin UI/`  
**Tech Stack:** React 18.3.1, TypeScript, Vite 6.3.5, Tailwind CSS 4.1.12, Radix UI

---

## 1. Logo Component

**File Path:** [src/app/components/Logo.tsx](src/app/components/Logo.tsx)

**Component Details:**
```typescript
interface LogoProps {
  darkMode: boolean;
  maxWidth?: string;
  maxHeight?: string;
  className?: string;
}

export function Logo({ darkMode, maxWidth = "200px", maxHeight = "80px", className = "" }: LogoProps)
```

**Features:**
- Theme-aware logo display (dark/light mode)
- Configurable dimensions with sensible defaults
- Displays GDS logo from `/public` directory
  - Dark mode: `GDSLogoDark.jpeg`
  - Light mode: `GDSLogoLight.jpeg`
- Uses CSS object-fit for proper rendering

**Dependencies:**
- React core (functional component)
- No external dependencies beyond React

**Key Props:**
- `darkMode` (boolean) - Switches between two logo variants
- `maxWidth` (string) - Default: "200px"
- `maxHeight` (string) - Default: "80px"
- `className` (string) - Additional CSS classes

---

## 2. Navbar Component

**File Path:** [src/app/components/Navbar.tsx](src/app/components/Navbar.tsx)

**Component Details:**
```typescript
interface NavbarProps {
  title: string;
  subtitle: string;
  darkMode: boolean;
  onToggleDark: () => void;
}

export function Navbar({ title, subtitle, darkMode, onToggleDark }: NavbarProps)
```

**Structure:**
- **Height:** 4rem (h-16)
- **Layout:** Flexbox with `justify-between`
- **Left Section:** Title + subtitle (dynamic from parent)
- **Right Section:** Search, Dark Mode Toggle, Notifications, Profile Menu

**UI Components:**
1. **Search Bar** (hidden on mobile)
   - Search icon from lucide-react
   - Keyboard shortcut hint: "⌘K"
   - Custom styling with dynamic colors

2. **Dark Mode Toggle Button**
   - Sun/Moon icon based on mode
   - Orange color for sun, blue for moon
   - Clickable button triggering `onToggleDark()`

3. **Notification Bell**
   - Bell icon with red badge showing count (hardcoded: 3)
   - Badge positioning: absolute top-right

4. **Profile Section**
   - Avatar with gradient background (blue-purple)
   - User label: "School Admin"
   - Email hidden on mobile
   - ChevronDown icon for dropdown (non-functional in current state)

**Design Features:**
- Glass-morphism effect with `backdrop-filter: blur(12px)`
- Responsive (hidden elements on small screens)
- Theme-aware colors with inline styles
- Smooth transitions and hover states

**Dependencies:**
```
lucide-react: ^0.487.0
```

**Key Imports:**
- Icons: `Search`, `Bell`, `Sun`, `Moon`, `ChevronDown`

---

## 3. Sidebar Component

**File Path:** [src/app/components/Sidebar.tsx](src/app/components/Sidebar.tsx)

**Component Details:**
```typescript
interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  darkMode: boolean;
}

export function Sidebar({ activePage, onNavigate, darkMode }: SidebarProps)
```

**Structure:**
- **Position:** Fixed left sidebar (w-60 = 240px)
- **Height:** Full screen (h-full)
- **Sections:**
  1. Logo area (h-28 = 112px)
  2. Navigation menu (flex-1 overflow-y-auto)
  3. Profile section at bottom

**Navigation Items:**
```javascript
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
]
```

**UI Features:**
- **Active State:** Gradient background + border highlight + accent color icon
- **Inactive State:** Muted text and icons
- **Badge System:** Shows count for "Media Approval" (red) and "Notifications" (blue)
- **Logo Container:** Bordered box with custom styling
- **Profile Card:** Shows avatar with gradient, user name, email, logout button
- **Hover Effects:** Group-based hover styling for icons

**Design Details:**
- Different color schemes for dark/light mode
- Active navigation items have gradient backgrounds
- Inactive items with reduced opacity
- Border styling with theme-aware colors
- Smooth transitions for all interactive elements

**Dependencies:**
```
lucide-react: ^0.487.0
./Logo.tsx (local import)
```

**Key Imports (Icons):**
- `LayoutDashboard`, `School`, `Map`, `Upload`, `CheckSquare`
- `Trophy`, `BarChart3`, `Lightbulb`, `Bell`, `Settings`, `LogOut`, `ChevronRight`

---

## 4. Dashboard UI Components

**File Path:** [src/app/components/pages/Dashboard.tsx](src/app/components/pages/Dashboard.tsx)

**Component Details:**
```typescript
interface DashboardProps {
  darkMode: boolean;
  onNavigate: (p: string) => void;
}
```

**Dashboard Sections:**

### A. Stats Section (Grid: 4 columns)
- **Total Schools** (Blue) - Value: "1"
- **Active Schools** (Green) - Value: "1"
- **Pending Approvals** (Orange) - Value: "8"
- **Top Rank** (Purple) - Value: "#12"

Each stat card includes:
- Colored icon in circular container
- Large value display
- Label text
- Trend indicator (up/down arrow with percentage/count)

### B. Charts Row (2-column layout)

**Submission Flow Chart** (2/3 width)
- Area chart with two series: submitted & approved
- Data: 6-month history (Jan-Jun)
- Gradient fills with custom colors
- Shows monthly breakdown

**District Performance Chart** (1/3 width)
- Horizontal bar chart
- Districts: Central, North, South, East, West
- Performance scores: 68-91

### C. Bottom Row (2-1 layout)

**Recent Submissions List** (2/3 width)
- Table-like layout showing recent uploads
- Columns: Icon + Title, Date/Type, Status Badge
- Includes 5 mock submissions with different statuses
- Interactive rows with hover scale effect

**Top Schools & Quick Actions** (1/3 width)
- Top Schools subsection: Rankings with badge colors (Platinum, Gold, Silver, Bronze)
- Quick Actions subsection: Grid of action buttons (Upload Photos, Upload Videos, etc.)

**Data Objects:**
```typescript
const submissionFlow = [
  { month: "Jan", submitted: 42, approved: 35, rejected: 4 },
  // ... 6 months total
];

const districtPerf = [
  { name: "Central", score: 87 },
  // ... 5 districts
];

const recentSubmissions = [
  { title: "Annual Sports Day Photos", type: "Photos", date: "10 Jun 2024", status: "Approved" },
  // ... 5 submissions
];

const topSchools = [
  { name: "ABC International School", rank: 12, score: 892, badge: "Gold" },
  // ... 4 schools
];
```

**Dependencies:**
```
lucide-react: ^0.487.0
recharts: ^2.15.2 (Area, Bar, Line charts)
```

**Key Chart Imports:**
- `AreaChart`, `Area`
- `BarChart`, `Bar`
- `XAxis`, `YAxis`, `CartesianGrid`, `Tooltip`, `ResponsiveContainer`

---

## 5. App.tsx - Main Entry Point

**File Path:** [src/app/App.tsx](src/app/App.tsx)

**Component Details:**
```typescript
export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(true);
  // ...
}
```

**Page Metadata:**
```typescript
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
```

**Layout Structure:**
```
div.flex.h-screen.overflow-hidden
├── Sidebar (fixed, w-60)
│   ├── Logo
│   ├── Navigation items
│   └── Profile section
│
└── Main content area (flex-1, ml-60)
    ├── Navbar (h-16)
    │   ├── Title/Subtitle
    │   └── Controls (Search, Dark mode, Notifications, Profile)
    │
    └── Main page content (overflow-y-auto, p-6)
        ├── Dashboard (default)
        ├── Schools
        ├── Districts
        ├── Uploads
        ├── Media Approval
        ├── Rankings
        ├── Reports
        ├── Recommendations
        ├── Notifications
        └── Settings
```

**State Management:**
- `activePage` - Current page displayed (default: "dashboard")
- `darkMode` - Theme toggle (default: true/dark)

**Imported Page Components:**
```typescript
Dashboard, Schools, Districts, Uploads, MediaApproval,
Rankings, Reports, Recommendations, Notifications, Settings
```

**Color Scheme:**
- Dark mode background: `#080d1a`
- Dark mode text: `#e2e8f0`
- Light mode background: `#eef2ff`
- Light mode text: `#0f172a`

---

## 6. All Dependencies in package.json

**Project Name:** `@figma/my-make-file`  
**Version:** 0.0.1  
**Type:** module (ES modules)

### UI & Component Libraries
```
@radix-ui/react-*: 1.2.3 - 2.1.6 (27 components)
  - Accordion, Alert Dialog, Aspect Ratio, Avatar, Badge
  - Checkbox, Collapsible, Context Menu, Dialog, Dropdown Menu
  - Hover Card, Label, Menubar, Navigation Menu, Popover
  - Progress, Radio Group, Scroll Area, Select, Separator
  - Sheet, Sidebar, Slider, Switch, Tabs, Toggle, Tooltip
  
@mui/material: 7.3.5
@mui/icons-material: 7.3.5
lucide-react: 0.487.0 (Icon library)
```

### Styling & CSS
```
tailwindcss: 4.1.12 (main CSS framework)
@tailwindcss/vite: 4.1.12
class-variance-authority: 0.7.1 (CVA for component variants)
tailwind-merge: 3.2.0 (merge Tailwind classes)
clsx: 2.1.1 (conditional classnames)
tw-animate-css: 1.3.8 (animation utilities)
```

### Emotions & Styling
```
@emotion/react: 11.14.0
@emotion/styled: 11.14.1
```

### Data Visualization
```
recharts: 2.15.2 (React charts library)
```

### Forms & Input
```
react-hook-form: 7.55.0 (form state management)
input-otp: 1.4.2 (OTP input component)
cmdk: 1.1.1 (command/search component)
```

### Date & Time
```
date-fns: 3.6.0 (date utilities)
react-day-picker: 8.10.1 (calendar component)
```

### Utilities & Effects
```
canvas-confetti: 1.9.4 (confetti animation)
motion: 12.23.24 (animation library)
sonner: 2.0.3 (toast notifications)
vaul: 1.1.2 (drawer component)
```

### Layout & Drag-Drop
```
react-resizable-panels: 2.1.7 (resizable panels)
react-dnd: 16.0.1 (drag & drop)
react-dnd-html5-backend: 16.0.1 (HTML5 backend for DnD)
embla-carousel-react: 8.6.0 (carousel component)
react-responsive-masonry: 2.7.1 (masonry layout)
react-slick: 0.31.0 (slider component)
```

### Utilities
```
@popperjs/core: 2.11.8 (positioning engine)
react-popper: 2.3.0 (React popper.js wrapper)
next-themes: 0.4.6 (theme management)
```

### Routing
```
react-router: 7.13.0 (client-side routing)
```

### Build Tools (devDependencies)
```
vite: 6.3.5 (build tool)
@vitejs/plugin-react: 4.7.0 (React plugin for Vite)
```

### Peer Dependencies
```
react: 18.3.1 (optional)
react-dom: 18.3.1 (optional)
```

---

## 7. Custom Hooks & Utilities

### A. Custom Hooks

**File Path:** [src/app/components/ui/use-mobile.ts](src/app/components/ui/use-mobile.ts)

**Hook: `useIsMobile()`**
```typescript
const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isMobile;
}
```

**Purpose:** Detects mobile viewport (< 768px)  
**Dependencies:** React hooks (useState, useEffect)  
**Breakpoint:** 768px (md breakpoint)

### B. Utility Functions

**File Path:** [src/app/components/ui/utils.ts](src/app/components/ui/utils.ts)

**Function: `cn()`**
```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**Purpose:** Merge Tailwind CSS classes intelligently  
**How it works:**
- Uses `clsx` to handle conditional classnames
- Uses `tailwind-merge` to resolve Tailwind conflicts
- Example: `cn("px-2", "px-4")` → `"px-4"` (no conflicts)

**Dependencies:**
- `clsx: 2.1.1`
- `tailwind-merge: 3.2.0`

---

## 8. UI Components Library

**Directory:** [src/app/components/ui/](src/app/components/ui/)

**Pre-built Radix UI Components (45 files):**

**Surfaces & Containers:**
- accordion.tsx
- card.tsx
- sheet.tsx
- drawer.tsx

**Dialogs & Popovers:**
- alert-dialog.tsx
- dialog.tsx
- popover.tsx
- hover-card.tsx
- context-menu.tsx

**Navigation:**
- breadcrumb.tsx
- menubar.tsx
- navigation-menu.tsx
- pagination.tsx
- tabs.tsx

**Forms & Inputs:**
- button.tsx
- input.tsx
- textarea.tsx
- checkbox.tsx
- radio-group.tsx
- select.tsx
- toggle.tsx
- toggle-group.tsx
- slider.tsx
- switch.tsx
- label.tsx
- form.tsx
- input-otp.tsx

**Data Display:**
- table.tsx
- scroll-area.tsx
- carousel.tsx

**Feedback:**
- alert.tsx
- progress.tsx
- skeleton.tsx
- sonner.tsx (toasts)

**Utilities:**
- aspect-ratio.tsx
- separator.tsx
- avatar.tsx
- badge.tsx
- calendar.tsx
- chart.tsx
- command.tsx
- resizable.tsx
- sidebar.tsx
- tooltip.tsx
- utils.ts (cn function)
- use-mobile.ts (useIsMobile hook)

---

## 9. Styling Architecture

**Main Stylesheet:** [src/styles/index.css](src/styles/index.css)

**CSS Imports:**
```css
@import './fonts.css';
@import './tailwind.css';
@import './theme.css';
```

**Theme Variables:** [src/styles/theme.css](src/styles/theme.css)

**CSS Custom Properties:**
```css
:root {
  /* Core Colors */
  --background: #eef2ff;
  --foreground: #0f172a;
  --card: #ffffff;
  --primary: #4f7fff;       /* GDS Blue */
  --secondary: #e0e7ff;
  --accent: #818cf8;        /* Indigo */
  --destructive: #ef4444;   /* Red */

  /* Theme Colors (Dark Mode Compatible) */
  --chart-1: #4f7fff;       /* Blue */
  --chart-2: #22d3ee;       /* Cyan */
  --chart-3: #a78bfa;       /* Purple */
  --chart-4: #f59e0b;       /* Amber */
  --chart-5: #34d399;       /* Green */

  /* GDS Brand Colors */
  --gds-navy: #0b0f1e;
  --gds-blue: #4f7fff;
  --gds-purple: #8b5cf6;
  --gds-cyan: #22d3ee;
  --gds-gold: #f59e0b;
  --gds-green: #34d399;
  --gds-red: #ef4444;

  /* Sidebar Specific */
  --sidebar: #1a2035;
  --sidebar-foreground: #e2e8f0;
  --sidebar-primary: #4f7fff;
  --sidebar-accent: rgba(79,127,255,0.15);
  --sidebar-border: rgba(255,255,255,0.06);

  /* Other */
  --radius: 0.75rem;         /* 12px border radius */
  --font-weight-medium: 500;
  --font-weight-normal: 400;
}
```

**Fonts:** [src/styles/fonts.css](src/styles/fonts.css)  
**Tailwind Config:** [src/styles/tailwind.css](src/styles/tailwind.css)

---

## 10. Page Components

**Directory:** [src/app/components/pages/](src/app/components/pages/)

All page components follow similar patterns:

**Component Files:**
1. **Dashboard.tsx** - Main overview with stats, charts, recent submissions
2. **Schools.tsx** - School information with activities list
3. **Districts.tsx** - District-level performance data
4. **Uploads.tsx** - Media upload interface
5. **MediaApproval.tsx** - Review and approve submissions
6. **Rankings.tsx** - School rankings and scoring
7. **Reports.tsx** - Performance reports and analytics
8. **Recommendations.tsx** - AI/generated recommendations
9. **Notifications.tsx** - Alert and notification center
10. **Settings.tsx** - User preferences and configuration

**Common Pattern:**
```typescript
interface PageProps {
  darkMode: boolean;
  onNavigate?: (page: string) => void; // Some pages
}

export function PageName({ darkMode, onNavigate }: PageProps) {
  // ... component implementation
}
```

---

## 11. Build & Project Configuration

**Entry Point:** [src/main.tsx](src/main.tsx)
```typescript
import { createRoot } from "react-dom/client";
import App from "./app/App.tsx";
import "./styles/index.css";

createRoot(document.getElementById("root")!).render(<App />);
```

**Vite Configuration:** [vite.config.ts](vite.config.ts)
```typescript
- React plugin (@vitejs/plugin-react)
- Tailwind CSS plugin (@tailwindcss/vite)
- Custom Figma asset resolver
```

**Scripts:**
```json
"dev": "vite"           - Start dev server
"build": "vite build"   - Production build
```

---

## 12. Project Statistics

| Metric | Value |
|--------|-------|
| **Main Components** | 3 (Logo, Navbar, Sidebar) |
| **Page Components** | 10 |
| **UI Library Components** | 45+ Radix UI components |
| **Custom Hooks** | 1 (useIsMobile) |
| **Utility Functions** | 1 (cn - class merger) |
| **Dependencies** | 40+ npm packages |
| **Dev Dependencies** | 4 packages |
| **CSS Custom Properties** | 30+ variables |
| **Navigation Items** | 10 routes |
| **Chart Types Used** | Area, Bar |
| **Icon Library** | lucide-react (487 icons available) |

---

## 13. Key Architectural Patterns

### State Management
- Local component state with `useState`
- Props drilling for theme and navigation
- No global state management (Redux, Zustand, etc.)

### Theming
- CSS Custom Properties (CSS Variables)
- Inline style objects for dynamic theming
- Dark mode toggle in App component propagated to all children

### Styling Approach
- Tailwind CSS as primary framework
- Inline styles for dynamic colors (dark mode)
- Class utilities (cn function) for conditional classes

### Component Organization
- Feature-based directory structure
- Separation of concerns (Layout, Pages, UI Components)
- Radix UI for accessible, unstyled components

### Data Flow
- Unidirectional data flow from App → Children
- Event handlers passed as props (callbacks)
- Page metadata in centralized object

---

## 14. Key Features & Capabilities

✅ **Full Dark/Light Theme Support**  
✅ **Responsive Design** (Mobile breakpoint at 768px)  
✅ **Interactive Navigation** with active states  
✅ **Multiple Page Views** (10+ pages)  
✅ **Data Visualization** (Charts with Recharts)  
✅ **Status & Badge System**  
✅ **Glass-morphism UI Effects**  
✅ **Accessibility** (Radix UI components)  
✅ **Smooth Transitions & Animations**  
✅ **Icon System** (Lucide React)

---

**Document Generated:** 2026-06-12  
**Framework Version:** React 18.3.1 + TypeScript  
**Build Tool:** Vite 6.3.5
