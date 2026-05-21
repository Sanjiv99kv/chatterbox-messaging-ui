# Chatterbox — Messaging UI

A **WhatsApp-style** messaging interface built with React and TypeScript. Phone-number login, chat list, message threads, voice/video call screens, call history, settings, and dark mode — all powered by mock data for a polished frontend demo.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwind-css&logoColor=white)

## Features

- **Phone login & OTP** — Country code picker and two-step auth flow (demo UI)
- **Chat sidebar** — Search, unread badges, online/typing/offline status, and group chats
- **Message window** — Send text messages, scroll-to-latest, attachment menu, voice/video call buttons
- **Message bubbles** — Sent/received styling with timestamps
- **Voice & video calls** — Full-screen call UI with end-call controls
- **Call history** — Recent calls list in the Calls tab
- **Vertical navigation** — Chats, Calls, Status, Communities, and Settings tabs
- **Settings panel** — Dark mode toggle and logout
- **Responsive layout** — Desktop split view and mobile chat/list switching
- **Loading skeletons** — Placeholder states for chat list and messages

## Tech Stack

| Layer | Tools |
|-------|-------|
| Framework | React 18, TypeScript |
| Build | Vite, SWC |
| Styling | Tailwind CSS, shadcn/ui, Radix UI |
| Routing | React Router v6 |
| State | React hooks (`useAppState`), TanStack Query |
| Icons | Lucide React |
| Testing | Vitest, Playwright |

## Getting Started

### Prerequisites

- Node.js 18+ (or [Bun](https://bun.sh))
- npm, yarn, pnpm, or bun

### Install

```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

### Demo flow

1. Enter any phone number (7+ digits) on the login screen
2. Enter any OTP on the verification screen
3. Browse chats, send messages, start calls, or toggle dark mode in Settings

### Other Scripts

| Command | Description |
|---------|-------------|
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest unit tests |
| `npm run test:watch` | Run tests in watch mode |

## Project Structure

```
src/
├── components/
│   ├── auth/       # Phone login & OTP screens
│   ├── call/       # Call screen & call history
│   ├── chat/       # Sidebar, window, bubbles, layout
│   ├── layout/     # Vertical navigation
│   └── settings/   # Settings panel
├── components/ui/  # shadcn/ui primitives
├── data/           # Mock chats, stories, call history
├── hooks/          # useAppState — screen & chat state
└── pages/          # Index (main app shell)
```

## App Flow

| Screen | Description |
|--------|-------------|
| Login | Phone number entry with country codes |
| OTP | Verification step (any code works in demo) |
| Chat | Main messaging layout with sidebar + window |
| Call | Voice or video call overlay |
| Settings | Profile options, dark mode, logout |

## Notes

- All data is **mock/static** in `src/data/mockData.ts` — no real backend or WebSocket
- Auth and OTP are **UI demos** — any valid-length input proceeds
- Avatars use [DiceBear](https://www.dicebear.com/) API URLs
