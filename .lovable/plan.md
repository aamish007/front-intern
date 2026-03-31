

## Logistics Operations Dashboard

### Layout Structure
- **SidebarProvider** wrapping the entire app with a fixed left sidebar using shadcn's Sidebar component with `collapsible="icon"` mode
- **Top navigation bar** (sticky, border-bottom) containing: search input (placeholder: "Search Order ID / AWB"), Bell notification icon with badge, and user avatar dropdown
- **Main content area** that fills remaining space

### Sidebar
Seven nav items with Lucide icons: Dashboard (LayoutDashboard), Orders (Package), Shipments (Truck), Tracking (MapPin), Returns (RotateCcw), Tools (Wrench), Settings (Settings). Active state highlighted via NavLink component. Collapsed mode shows icons only.

### Pages (Route Placeholders)
Each route (`/`, `/orders`, `/shipments`, `/tracking`, `/returns`, `/tools`, `/settings`) gets a simple page with a heading and empty state message — no fake data or charts.

### Design System
- Update CSS variables for a neutral, professional palette — muted grays, tight spacing
- Dense typography: smaller font sizes, reduced padding throughout
- Light/dark mode via existing dark class setup
- Add a theme toggle button in the topbar

### Routing
- React Router routes for all 7 sidebar items
- Active sidebar highlighting using useLocation

### Files to Create/Modify
- `src/components/AppSidebar.tsx` — sidebar with nav items
- `src/components/AppTopbar.tsx` — search, notifications, user profile, theme toggle
- `src/components/AppLayout.tsx` — layout shell combining sidebar + topbar + content outlet
- `src/pages/Dashboard.tsx`, `Orders.tsx`, `Shipments.tsx`, `Tracking.tsx`, `Returns.tsx`, `Tools.tsx`, `Settings.tsx` — minimal page shells
- `src/App.tsx` — updated routes
- `src/index.css` — tightened design tokens

