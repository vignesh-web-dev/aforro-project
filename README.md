# Aforro App

A React dashboard application built with Vite, Tailwind CSS v4, and React Router.

---

## Tech Stack

- **React 19** — UI library
- **Vite 8** — build tool and dev server
- **Tailwind CSS v4** — utility-first styling via `@tailwindcss/vite` plugin
- **React Router v7** — client-side routing
- **Recharts** — charting library for dashboard widgets

---

## Setup

### Prerequisites

- Node.js 18+
- npm

### Install and run

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

The app runs at `http://localhost:5173` by default.

---

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx           # Navigation sidebar with active route highlighting
│   ├── Topbar.jsx            # Top header bar with search, language, and profile
│   ├── cardLayout.jsx        # Reusable card wrapper
│   └── dashboard/
│       ├── TodaysSales.jsx       # Stat cards with icons
│       ├── VisitorInsights.jsx   # Multi-line chart
│       ├── TotalRevenue.jsx      # Grouped bar chart
│       ├── CustomerSatisfaction.jsx  # Composed area + line chart
│       ├── TargetVsReality.jsx   # Grouped bar chart with summary
│       ├── TopProducts.jsx       # Table with progress bars
│       ├── SalesMapping.jsx      # World map image
│       └── VolumeVsService.jsx   # Grouped bar chart
├── pages/
│   ├── Dashboard.jsx         # Assembles all dashboard widgets
│   ├── Leaderboard.jsx       # Fetches & displays users from public API
│   ├── Order.jsx             # Orders placeholder page
│   ├── Products.jsx          # Products placeholder page
│   ├── SalesReport.jsx       # Sales report placeholder page
│   ├── Messages.jsx          # Messages placeholder page
│   ├── Settings.jsx          # Settings placeholder page
│   └── SignOut.jsx           # Sign out placeholder page
├── App.jsx                   # Root component with BrowserRouter and Routes
├── App.css                   # Tailwind import
└── index.css                 # Global styles, Poppins font, Tailwind theme config
public/
├── icon.png                  # App logo
├── world.png                 # World map image for Sales Mapping widget
├── Today Sales/              # Stat card icons (Icon1–Icon4)
└── *.png                     # Sidebar navigation icons
```

---

## Implementation Approach

### Routing

React Router `BrowserRouter` wraps the entire app in `App.jsx`. Each sidebar item maps to a `<Route>`. The `Sidebar` uses `useLocation()` to detect the active route and applies a highlight background (`bg-[#5D5FEF]`) to the matching nav item.

### Dashboard

The Dashboard page composes eight independent chart/widget components. Each widget is self-contained with its own static mock data and is responsible for its own Recharts configuration. This keeps each widget easy to replace with real API data later.

### Leaderboard — API Integration

**Endpoint:** `https://jsonplaceholder.typicode.com/users`

**Approach:**
- Data is fetched on mount using the native `fetch` API inside a `useEffect`.
- Loading and error states are handled with separate boolean/string state values.
- `useMemo` derives the filtered and sorted list from the raw data without mutating state, keeping re-renders cheap.

**Features implemented:**
| Feature | How |
|---|---|
| Search by name or email | Case-insensitive `String.includes` filter on the `useMemo` derived list |
| Sort by name A–Z / Z–A | `Array.sort` with `localeCompare`, toggled by a button |
| Filter by city | Unique cities extracted from the fetched data and presented as a `<select>` |
| Loading state | Spinner shown while `loading === true` |
| Error state | Error banner shown when `fetch` rejects or response is not `ok` |

### Styling

Tailwind CSS v4 is configured entirely in CSS using `@theme` in `index.css` — no `tailwind.config.js` required. The Poppins font is loaded from Google Fonts and set as the default `--font-sans` via the `@theme` block.
