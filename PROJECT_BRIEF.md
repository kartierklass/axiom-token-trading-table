# Frontend Task – Token Trading Table (Axiom Trade Pulse Clone)

## Original Task (from company)

Build a pixel-perfect replica of Axiom Trade's token discovery table with these requirements:
( https://axiom.trade/pulse )

### Core Features
- All token columns (New pairs, Final Stretch, Migrated)
- Implement variety: popover, tooltip, modal, sorting
- Different interaction patterns: hover effects, click actions
- Real-time price updates (WebSocket mock) with smooth color transitions
- Loading states: skeleton, shimmer, progressive loading, error boundaries
- Pixel-perfect visual match to website (≤ 2 px diff verified with a visual-regression tool)

### Technical Requirements
- Next.js 14 App Router, TypeScript (strict), Tailwind CSS
- Redux Toolkit for complex state, React Query for data fetching
- Radix UI/Headless UI/shadcn/ui for accessible components
- Performance: memoized components, no layout shifts, <100ms interactions
- Atomic Architecture: reusable components, custom hooks, shared utilities, DRY principles
- Code quality: comprehensive typing, error handling, documented complex logic (bonus)
- Must score ≥ 90 on Lighthouse (mobile & desktop)

### Evaluation Weights
- Performance optimization (35%)
- Code structure/reusability (30%)
- Pixel-perfect UI (25%)
- Feature completeness (10%)

### Deliverables
- GitHub repo with clean commits
- Vercel deployment
- 1–2 min public YouTube video link that shows functionality
- Responsive layout complete down to 320 px width, with auto-layout snapshots attached to the README

> All three deliverables are required; application is incomplete if any are missing.

---

## My Understanding (to help AI assistants)

- Clone the Axiom Trade Pulse token table UI as closely as possible.
- Support multiple token groups: New pairs, Final Stretch, Migrated.
- Use modern React/Next.js stack with good architecture:
  - Next.js 14 App Router + TS strict + Tailwind
  - Redux Toolkit for UI & complex state
  - React Query for fetching and caching token data
  - Radix UI / Headless UI / shadcn/ui for popovers, tooltips, modals, etc.
- Implement real-time price updates via a mocked WebSocket.
- Provide smooth UI transitions, skeletons, shimmer loaders, error boundaries.
- Optimize for performance (memoization, minimal re-renders, Lighthouse ≥ 90).
- Make it fully responsive, down to 320 px width.
- Deploy to Vercel and document everything clearly in README.
