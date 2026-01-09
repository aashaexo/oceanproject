# Ocean Dashboard

A modern, dark-themed dashboard for the Ocean platform where vibe coders can launch their apps as self-sustaining companies.

## Features

- 🎨 Dark theme with blue glow effects
- 📱 Fully responsive design
- 🎭 Smooth animations with Framer Motion
- 🧭 Complete navigation with sidebar
- 📊 Dashboard with featured apps and project grid
- 💼 Portfolio tracking
- 📈 Activity feed
- 👥 Community features
- ⚙️ Settings page
- 🚀 Tokenization wizard

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **Lucide React** (icons)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
/app
  /dashboard          # Dashboard pages
    /tokenization     # Launch app wizard
    /portfolio        # Portfolio page
    /activity         # Activity feed
    /community        # Community page
    /settings         # Settings page
    /app/[id]         # App detail page
  layout.tsx          # Root layout
  page.tsx            # Redirects to /dashboard
  globals.css         # Global styles

/components
  /layout             # Navbar, Sidebar
  /cards              # Card components
  /shared             # Shared UI components

/lib
  mock-data.ts        # Mock data
  utils.ts            # Utility functions
```

## Design System

### Colors
- Background: `#000000` (main), `#050508` (sidebar), `#0a0a12` (cards)
- Primary Blue: `#020486` with glow effects
- Text: White, Gray (`#a0a0a0`), Muted (`#606060`)

### Typography
- Primary: Inter (sans-serif)
- Monospace: JetBrains Mono (for numbers/tokens)

## Pages

- **Dashboard** (`/dashboard`) - Main explore/discovery page
- **Tokenization** (`/dashboard/tokenization`) - Launch new app wizard
- **Portfolio** (`/dashboard/portfolio`) - User holdings
- **Activity** (`/dashboard/activity`) - Activity feed
- **Community** (`/dashboard/community`) - Communities and discussions
- **Settings** (`/dashboard/settings`) - User settings
- **App Detail** (`/dashboard/app/[id]`) - Individual app page

## Responsive Breakpoints

- Desktop (1280px+): Full sidebar, 4-column grid
- Laptop (1024-1279px): Smaller sidebar, 3-column grid
- Tablet (768-1023px): Collapsible sidebar, 2-column grid
- Mobile (<768px): Hamburger menu, 1-column/horizontal scroll

## Build

```bash
npm run build
```

## License

MIT
