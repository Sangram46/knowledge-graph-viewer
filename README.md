# 🧠 Knowledge Graph Viewer

An interactive, browser-based personal knowledge base graph viewer built with **Next.js 15**, **TypeScript**, **React Flow**, and **Tailwind CSS**. Map out topics and explore relationships between them in a beautiful, animated canvas.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![React Flow](https://img.shields.io/badge/React_Flow-12-ff0072)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)

---

## ✨ Features

### Core
- **Interactive Graph Canvas** — Nodes (topics) and directed edges (relationships) rendered with React Flow
- **Edge Labels** — Every connection displays its relationship (e.g. "built on", "depends on")
- **Non-overlapping Layout** — Circular layout algorithm prevents node overlap on initial load
- **Detail Panel** — Click any node to open a sidebar showing title, notes, and connections
- **Inline Editing** — Edit node title and notes directly in the detail panel with auto-save
- **Full CRUD** — Add/edit/delete both nodes and edges through modals and toolbars
- **localStorage Persistence** — All graph state survives page refresh
- **Seed Data** — Pre-populated with 8 topics and 9 relationships from the provided CSV

### Stretch Goals (All Implemented ✅)
- **Spring Animations** — Nodes animate in/out with scale + opacity spring transitions
- **Edge Animations** — New edges fade in with smooth opacity transitions
- **Connected Node Highlighting** — Selecting a node highlights all direct neighbors; others dim
- **Drag & Persist** — Reposition nodes by dragging; positions are saved to localStorage
- **Reset to Seed** — One-click reset to restore original seed data

### Bonus Polish
- **Dark Mode** — Full dark mode support via `prefers-color-scheme`
- **Responsive Design** — Works on all screen sizes
- **Mini Map** — Bird's-eye navigation of the graph
- **Zoom Controls** — Built-in zoom in/out and fit-view controls
- **Connection by Drag** — Create new edges by dragging from one node handle to another
- **Suggested Labels** — Quick-pick relationship labels when creating connections
- **Connection Counter** — Real-time display of topic and connection counts
- **Backdrop Blur UI** — Glassmorphism-inspired panels and toolbars

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18
- **npm** ≥ 9

### Install & Run

```bash
# Clone the repository
git clone <repo-url>
cd knowledge-graph-viewer

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npx vercel
```

Or connect your GitHub repository to [Vercel](https://vercel.com) for automatic deployments.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 16** | React framework with App Router |
| **TypeScript** | Type safety throughout the codebase |
| **React Flow (@xyflow/react)** | Interactive graph/canvas rendering |
| **Zustand** | Lightweight, predictable state management |
| **Framer Motion** | Spring-based animations for nodes, edges, and panels |
| **Tailwind CSS 4** | Utility-first styling with dark mode |
| **Lucide React** | Consistent, beautiful icon set |
| **nanoid** | Compact unique ID generation |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles + React Flow overrides
│   ├── layout.tsx           # Root layout with fonts
│   └── page.tsx             # Entry point (dynamic import)
├── components/
│   ├── KnowledgeGraphApp.tsx  # Main app orchestrator
│   ├── graph/
│   │   ├── GraphCanvas.tsx    # React Flow canvas + layout logic
│   │   ├── TopicNode.tsx      # Custom animated node component
│   │   └── LabeledEdge.tsx    # Custom edge with label + delete
│   ├── layout/
│   │   └── Header.tsx         # App header with reset button
│   └── panels/
│       ├── DetailPanel.tsx    # Node detail sidebar with editing
│       └── Toolbar.tsx        # Add node/edge buttons + modals
├── data/
│   └── seed.ts              # Seed data (from CSV specification)
├── lib/
│   ├── storage.ts           # localStorage read/write utilities
│   └── utils.ts             # cn() helper for Tailwind class merging
├── store/
│   └── graphStore.ts        # Zustand store with all CRUD operations
└── types/
    └── index.ts             # TypeScript domain types
```

---

## 🎮 How to Use

1. **View the Graph** — Topics appear as nodes; arrows show relationships
2. **Click a Node** — Opens the detail panel with title, notes, and connections
3. **Edit Inline** — Change title/notes directly; changes auto-save on blur
4. **Add a Topic** — Click "Add Topic" → fill in title and optional note
5. **Connect Topics** — Click "Connect" → choose source, target, and relationship label
6. **Quick Connect** — Drag from a node's bottom handle to another node's top handle
7. **Delete** — Hover over edge labels to reveal ✕ button; use "Delete Node" in the detail panel
8. **Drag to Reposition** — Drag any node; position persists across refreshes
9. **Reset** — Click "Reset" in the header to restore seed data

---

## 📊 Seed Data

### Topics
| ID | Title | Description |
|---|---|---|
| 1 | React | JavaScript library for building UIs |
| 2 | Next.js | React framework with SSR & routing |
| 3 | TypeScript | Typed superset of JavaScript |
| 4 | State Management | Context, Zustand, Redux patterns |
| 5 | Component Design | Reusable, composable UI principles |
| 6 | Performance | Memoization, lazy loading, virtualization |
| 7 | Testing | Unit, integration, and e2e strategies |
| 8 | CSS & Styling | Tailwind, CSS Modules, styled-components |

### Relationships
| From | To | Label |
|---|---|---|
| Next.js | React | built on |
| React | TypeScript | pairs well with |
| React | State Management | uses |
| React | Component Design | guides |
| Next.js | Performance | improves |
| React | Testing | requires |
| React | CSS & Styling | styled with |
| State Management | Performance | impacts |
| Component Design | Performance | impacts |

---


