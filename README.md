# Axiom Pulse – Token Discovery Table Clone

A pixel-perfect (≤ 2px) clone of the **Axiom Trade Pulse** token discovery table, built with a focus on **performance**, **clean architecture**, and **reusable UI components**.

This project implements the frontend assignment:

> “Frontend Task - Token Trading Table  
> Build a pixel-perfect replica of Axiom Trade's token discovery table with real-time updates, advanced loading states, and high Lighthouse scores.”

---

## 🌍 Live Demo

- **Vercel Deployment:** https://axiom-token-trading-table-git-main-koushiki-mridhas-projects.vercel.app?_vercel_share=aLbSiAmeZGZoC9N5tUv95YOOgDQadwg6

- **YouTube Demo (1–2 minutes):** _TODO – add public video link here_

---

## 🧰 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS
- **State Management:** Redux Toolkit
- **Data Fetching & Caching:** React Query (@tanstack/react-query)
- **UI Components:** shadcn/ui (Radix UI primitives)
- **Design System:** Atomic / feature-first architecture with reusable components & hooks

---

## ✨ Features

### Core UI

- Pixel-perfect clone of Axiom Trade’s **token discovery table**:
  - Tabs: **New Pairs**, **Final Stretch**, **Migrated**
  - SOL chain pill + **search bar** + **“Paste CA”** action
  - **Token table** with: Token, Price, 24h Change, 24h Volume, Actions

- **Advanced token row UI**:
  - Token name + symbol
  - Category tags (e.g. _Virtual Curve_, _LaunchLab_, _Pump_, _DeFi_)
  - Optional extra meta (risk/labels depending on mock data)
  - “Trade” and “Details” actions

### Interactions

- **Tabs** – switch between New Pairs / Final Stretch / Migrated
- **Sorting** – click on column headers (Price, 24h Change, 24h Volume) to sort asc/desc
- **Tooltips** – semantic explanations for numeric columns
- **Popovers** – “View Options” control panel with:
  - Display mode: **Compact** / **Expanded**
  - Filter: **Hide low volume tokens**
- **Modal (Dialog)** – **Details** opens a token detail view with key stats
- **Hover and focus states** – subtle but clear visual feedback
- **Keyboard navigation** (optional depending on your implementation):
  - Focusable rows and actions
  - Enter/Space to open Details modal

### Data & Real-Time Updates

- **Mock API layer** returning realistic token data:
  - Name, symbol, price, 24h change %, 24h volume, category, optional tags, etc.
- **React Query**:
  - Query keys per tab: `["tokens", tab]`
  - Caching, loading, and error states
- **WebSocket Mock**:
  - `useWebSocketMock` simulates price updates via `setInterval`
  - Uses `queryClient.setQueryData` to randomly adjust prices every 1–2 seconds
- **Live indicator**:
  - “Live” status pill + “Last updated Xs ago” indicator near the header

### Loading & Error States

- **Skeleton loading**:
  - Table skeleton matching real row structure
  - Shimmer effect using custom CSS keyframes
- **Progressive loading**:
  - Rows reveal gradually (`visibleCount` state) for a smoother feel
- **Error handling**:
  - React Query error state → friendly message rendered in-table
  - **ErrorBoundary** + **ErrorFallback** wrap the table and protect the page from crashes

### Performance & Architecture

- **Atomic / feature-first structure**:
  - `src/features/tokenTable` – components, hooks, slice, utils, types
  - `src/shared` – reusable UI, hooks, utils, types
- **Redux Toolkit**:
  - `tokenTableSlice` manages:
    - `activeTab`
    - `sortColumn`, `sortDirection`
    - `searchQuery`
    - `filters.hideLowVolume`
    - optional `displayMode`
- **Memoization**:
  - `React.memo` on `TokenTableRow`, `PriceCell`, `ChangePercentCell`
  - `useMemo` for sorted/filtered token lists
  - `useCallback` for tab changes, sort handlers, “show details” handlers
- **CLS-safe layout**:
  - Skeleton rows match actual row heights/structure
  - Sticky table header with scroll shadow
  - Fixed dimensions for icons and cells
- **Lighthouse-friendly**:
  - Semantic `<table>`, `<thead>`, `<tbody>`, `<th scope="col">`
  - Accessible buttons/links with focus-visible rings
  - Color contrast tuned for readability

---

## 🧱 Project Structure

High-level structure (simplified):

```txt
src/
  app/
    layout.tsx          # Root layout, wraps AppProviders
    providers.tsx       # Redux + React Query providers
    page.tsx            # Redirects to /pulse
    pulse/
      page.tsx          # Pulse page → renders TokenTable inside ErrorBoundary

  store/
    store.ts            # Redux store configuration
    hooks.ts            # Typed hooks: useAppDispatch, useAppSelector

  features/
    tokenTable/
      components/
        PulseTopBar.tsx
        TokenTable.tsx
        TokenTableHeader.tsx
        TokenTableBody.tsx
        TokenTableRow.tsx
        TokenTabs.tsx
        TokenDetailsModal.tsx
        TokenTableControls.tsx
        PriceCell.tsx
        ChangePercentCell.tsx
        VolumeCell.tsx
        ActionsCell.tsx
        LiveUpdateIndicator.tsx
        # ...other small atomic components
      hooks/
        useTokenData.ts
        useWebSocketMock.ts
        useTokenTable.ts
      store/
        tokenTableSlice.ts
      utils/
        sortTokens.ts
        filterTokens.ts
      types/
        token.types.ts

  shared/
    components/
      ui/               # shadcn/ui components
      layout/
        Container.tsx
        PageHeader.tsx
      loading/
        TableSkeleton.tsx
      ErrorMessage.tsx
      ErrorFallback.tsx
      ErrorBoundary.tsx
    utils/
      formatters.ts     # formatPrice, formatPercent,
      constants.ts
      helpers.ts
      mockApi.ts        # mock token fetching per tab
    types/
      common.types.ts

app/
  globals.css           # Tailwind + custom shimmer animation, global styles

---

## 📸 Responsive Snapshots

### 320px – Small Phone
![320px A](https://raw.githubusercontent.com/kartierklass/axiom-token-trading-table/main/docs/snapshots/320-a.png)
![320px B](https://raw.githubusercontent.com/kartierklass/axiom-token-trading-table/main/docs/snapshots/320-b.png)
![320px C](https://raw.githubusercontent.com/kartierklass/axiom-token-trading-table/main/docs/snapshots/320-c.png)

### 768px – Tablet
![768px A](https://raw.githubusercontent.com/kartierklass/axiom-token-trading-table/main/docs/snapshots/768-a.png)
![768px B](https://raw.githubusercontent.com/kartierklass/axiom-token-trading-table/main/docs/snapshots/768-b.png)

### 1024px – Small Desktop
![1024px A](https://raw.githubusercontent.com/kartierklass/axiom-token-trading-table/main/docs/snapshots/1024-a.png)
![1024px B](https://raw.githubusercontent.com/kartierklass/axiom-token-trading-table/main/docs/snapshots/1024-b.png)

### 1440px – Large Desktop
![1440px A](https://raw.githubusercontent.com/kartierklass/axiom-token-trading-table/main/docs/snapshots/1440-a.png)
![1440px B](https://raw.githubusercontent.com/kartierklass/axiom-token-trading-table/main/docs/snapshots/1440-b.png)