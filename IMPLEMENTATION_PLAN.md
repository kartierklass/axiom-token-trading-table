# Implementation Plan: Axiom Token Trading Table

## Table of Contents
1. [Requirements Restatement](#1-requirements-restatement)
2. [Architecture & Folder Structure](#2-architecture--folder-structure)
3. [Routing Structure](#3-routing-structure)
4. [State Management Plan](#4-state-management-plan)
5. [Component Tree](#5-component-tree)
6. [Loading, Error & Animation Strategy](#6-loading-error--animation-strategy)
7. [Performance Plan](#7-performance-plan)

---

## 1. Requirements Restatement

### UI/UX Requirements

**Visual Design:**
- Pixel-perfect match to https://axiom.trade/pulse (≤ 2px difference)
- Three main token columns/tabs: "New Pairs", "Final Stretch", "Migrated"
- Each column shows a table of tokens with various data (price, volume, change %, etc.)
- Responsive design that works down to 320px width
- Dark mode support (based on the reference site)

**Interactions:**
- **Tabs**: Click to switch between "New Pairs", "Final Stretch", "Migrated"
- **Hover effects**: Visual feedback on table rows, buttons, and interactive elements
- **Tooltips**: Show additional information on hover (e.g., token details, explanations)
- **Popovers**: Dropdown menus or filters (e.g., price filter, P1/P2/P3 buttons)
- **Modals**: Detailed views or actions (e.g., token details modal, settings)
- **Sorting**: Click column headers to sort ascending/descending
- **Real-time updates**: Prices update smoothly with color transitions (green for up, red for down)

**Visual Polish:**
- Smooth color transitions when prices change
- Loading skeletons with shimmer effect
- Progressive loading (show data as it arrives)
- No layout shifts (CLS = 0)

### Data & State Requirements

**Token Data:**
- Each token has: name, symbol, price, price change %, volume, market cap, etc.
- Data fetched via React Query (simulated API)
- Real-time price updates via mocked WebSocket (using setInterval)

**UI State:**
- Active tab selection (New Pairs / Final Stretch / Migrated)
- Sort column and direction (ascending/descending)
- Filter values (price range, etc.)
- Display preferences (compact/expanded view)
- Modal/tooltip visibility states

**State Separation:**
- **React Query**: Server data (token lists, initial prices)
- **Redux Toolkit**: UI state (active tab, sorting, filters, display preferences)
- **Local component state**: Modal open/close, hover states, temporary UI

### Performance & Architecture Requirements

**Performance Targets:**
- Lighthouse score ≥ 90 (mobile & desktop)
- Interactions < 100ms (click, hover response)
- No layout shifts (CLS = 0)
- Memoized components to prevent unnecessary re-renders
- Efficient re-renders (only update what changed)

**Code Architecture:**
- **Atomic Design**: Small reusable components (Button, Badge, TableCell)
- **Feature-first structure**: Group by feature (tokenTable) not by type (components)
- **DRY**: Shared utilities, hooks, and components
- **TypeScript strict**: Full type safety, no `any`
- **Error handling**: Error boundaries, graceful error states

### Deliverables

1. **GitHub Repository**: Clean commits, well-organized code
2. **Vercel Deployment**: Live URL showing the working app
3. **YouTube Video**: 1-2 min demo showing functionality
4. **Responsive Snapshots**: Screenshots at different breakpoints (320px, 768px, 1024px, 1920px)

---

## 2. Architecture & Folder Structure

### ✅ Current Implementation Status

**Already Implemented:**
- ✅ Redux store setup: `src/store/store.ts` (with dummy reducer)
- ✅ Redux typed hooks: `src/store/hooks.ts` (`useAppDispatch`, `useAppSelector`)
- ✅ Providers component: `src/app/providers.tsx` (Redux + React Query)
- ✅ Layout updated: `src/app/layout.tsx` (wraps `<AppProviders>`)
- ✅ Dependencies installed: Redux Toolkit, React Redux, React Query, React Query DevTools
- ✅ shadcn/ui initialized

**This matches the architecture plan perfectly!** The actual implementation uses a simpler, cleaner structure:
- `src/store/` instead of `src/shared/lib/redux/` (simpler and more direct)
- `src/app/providers.tsx` as a separate client component (better Next.js App Router pattern)
- React Query client created directly in providers (no separate file needed)

### Recommended Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx               # Root layout (wraps AppProviders)
│   ├── providers.tsx            # Client component with Redux & React Query providers
│   ├── page.tsx                 # Home page (redirects to /pulse)
│   └── pulse/
│       └── page.tsx             # Main token table page (/pulse)
│
├── store/                        # Redux store setup (global state)
│   ├── store.ts                 # Redux store configuration
│   └── hooks.ts                 # Typed hooks (useAppDispatch, useAppSelector)
│
├── features/                     # Feature-based modules
│   └── tokenTable/
│       ├── components/          # Feature-specific components
│       │   ├── TokenTable.tsx   # Main table component
│       │   ├── TokenTableRow.tsx
│       │   ├── TokenTableCell.tsx
│       │   ├── TokenTableHeader.tsx
│       │   ├── TokenTabs.tsx   # Tab switcher (New Pairs, etc.)
│       │   ├── PriceCell.tsx   # Price display with transitions
│       │   ├── VolumeCell.tsx
│       │   └── ChangePercentCell.tsx
│       ├── hooks/               # Feature-specific hooks
│       │   ├── useTokenTable.ts # Main hook for table logic
│       │   ├── useTokenData.ts  # React Query hook wrapper
│       │   └── useWebSocketMock.ts # Mock WebSocket for prices
│       ├── store/               # Redux slices for this feature
│       │   └── tokenTableSlice.ts
│       ├── utils/               # Feature utilities
│       │   ├── sortTokens.ts
│       │   └── filterTokens.ts
│       └── types/               # Feature types
│           └── token.types.ts
│
├── shared/                       # Shared across features
│   ├── components/              # Reusable UI components
│   │   ├── ui/                  # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── tooltip.tsx
│   │   │   ├── popover.tsx
│   │   │   ├── modal.tsx
│   │   │   ├── skeleton.tsx
│   │   │   └── table.tsx
│   │   ├── layout/              # Layout components
│   │   │   ├── Container.tsx
│   │   │   └── PageHeader.tsx
│   │   └── loading/             # Loading states
│   │       ├── TableSkeleton.tsx
│   │       └── Shimmer.tsx
│   ├── hooks/                   # Shared hooks
│   │   └── useWebSocketMock.ts  # Mock WebSocket (if shared)
│   ├── utils/                   # Shared utilities
│   │   ├── formatters.ts        # formatPrice, formatVolume, etc.
│   │   ├── constants.ts         # App-wide constants
│   │   └── helpers.ts           # General helpers
│   └── types/                   # Shared types
│       └── common.types.ts
│
└── styles/                      # Global styles (if needed)
    └── globals.css              # Tailwind + custom CSS (in app/globals.css)
```

### File Responsibilities

**`src/app/layout.tsx`**
- Root layout component (server component)
- Wraps app with `<AppProviders>` component
- Sets up global styles and fonts
- Defines metadata

**`src/app/providers.tsx`**
- Client component (`'use client'` directive)
- Wraps app with Redux `<Provider>` and React Query `<QueryClientProvider>`
- Creates and configures QueryClient instance
- Includes React Query DevTools (development only)
- This separation allows layout.tsx to remain a server component

**`src/store/store.ts`**
- Redux store configuration using `configureStore`
- Currently has a dummy reducer (will be replaced with `tokenTableSlice`)
- Exports `RootState` and `AppDispatch` types

**`src/store/hooks.ts`**
- Typed Redux hooks: `useAppDispatch` and `useAppSelector`
- Use these instead of plain `useDispatch` and `useSelector` for type safety

**`src/app/pulse/page.tsx`**
- Main page component for `/pulse` route
- Renders TokenTable feature component
- Handles page-level layout

**`src/features/tokenTable/components/TokenTable.tsx`**
- Main table container
- Manages table layout, columns
- Integrates TokenTabs, TokenTableHeader, TokenTableRow

**`src/features/tokenTable/components/TokenTabs.tsx`**
- Tab buttons: "New Pairs", "Final Stretch", "Migrated"
- Updates Redux state when clicked
- Highlights active tab

**`src/features/tokenTable/store/tokenTableSlice.ts`**
- Redux slice for UI state: activeTab, sortColumn, sortDirection, filters

**`src/features/tokenTable/hooks/useTokenData.ts`**
- React Query hook: `useQuery` for fetching token list
- Returns { data, isLoading, error }

**`src/features/tokenTable/hooks/useWebSocketMock.ts`**
- Custom hook that uses `setInterval` to simulate WebSocket
- Updates prices randomly every 1-2 seconds
- Emits price changes via callback or Redux action

**`src/shared/components/ui/`**
- shadcn/ui components (Button, Badge, Tooltip, Popover, Modal, Skeleton, Table)
- Accessible, reusable, styled with Tailwind

**`src/shared/utils/formatters.ts`**
- `formatPrice(price: number): string` → "$1,234.56"
- `formatVolume(volume: number): string` → "1.2M"
- `formatPercent(percent: number): string` → "+5.23%"

---

## 3. Routing Structure

### URL Structure

**Main Route:**
- `/pulse` - Main token table page (matches reference site)

**Optional Routes (if needed):**
- `/` - Home page (can redirect to `/pulse` or show landing)

### Page Files

**`src/app/pulse/page.tsx`**
```typescript
// This will be the main page that renders the token table
export default function PulsePage() {
  return <TokenTable />;
}
```

**`src/app/page.tsx`**
```typescript
// Redirect to /pulse or show landing
import { redirect } from 'next/navigation';

export default function Home() {
  redirect('/pulse');
}
```

### Token Columns Representation

**In UI:**
- Three tabs at the top: "New Pairs", "Final Stretch", "Migrated"
- Clicking a tab switches the active view
- Only one tab is active at a time

**In State (Redux):**
```typescript
tokenTableSlice: {
  activeTab: 'newPairs' | 'finalStretch' | 'migrated',
  // ... other state
}
```

**In Data (React Query):**
- Each tab fetches different token data
- Query key includes tab: `['tokens', activeTab]`
- Example: `useQuery(['tokens', 'newPairs'], fetchNewPairsTokens)`

---

## 4. State Management Plan

### React Query (Remote Data)

**Purpose:** Fetching and caching token data from "API"

**Main Hooks:**

1. **`useTokenList(tab: TokenTab)`**
   - Fetches initial token list for a tab
   - Query key: `['tokens', tab]`
   - Stale time: 30 seconds (data can be stale, WebSocket updates prices)
   - Cache time: 5 minutes

2. **`useTokenDetails(tokenId: string)`** (if modals show details)
   - Fetches detailed token info
   - Query key: `['token', tokenId]`

**Mock API:**
- Create `src/shared/lib/api/mockApi.ts` (or `src/shared/utils/mockApi.ts`)
- Functions: `fetchNewPairsTokens()`, `fetchFinalStretchTokens()`, `fetchMigratedTokens()`
- Returns mock data array

**React Query Client Setup:**
- QueryClient is created in `src/app/providers.tsx` (already done ✅)
- No separate `queryClient.ts` file needed - this simpler approach works well for Next.js App Router

### Redux Toolkit (UI State)

**Purpose:** UI state that needs to be shared or persisted

**Slice: `tokenTableSlice`**

**State:**
```typescript
{
  activeTab: 'newPairs' | 'finalStretch' | 'migrated',
  sortColumn: 'price' | 'volume' | 'change' | null,
  sortDirection: 'asc' | 'desc',
  filters: {
    minPrice: number | null,
    maxPrice: number | null,
    // ... other filters
  },
  displayMode: 'compact' | 'expanded',
}
```

**Actions:**
- `setActiveTab(tab)`
- `setSort({ column, direction })`
- `setFilter({ key, value })`
- `resetFilters()`
- `setDisplayMode(mode)`

**Store Setup:**
- `src/store/store.ts` - Configure store (already created ✅)
- `src/store/hooks.ts` - Typed hooks (`useAppDispatch`, `useAppSelector`) (already created ✅)
- `src/app/providers.tsx` - Wraps app with Redux Provider (already created ✅)

### Mock WebSocket Implementation

**Hook: `useWebSocketMock`**

**Location:** `src/features/tokenTable/hooks/useWebSocketMock.ts`

**How it works:**
```typescript
// Simple explanation: Uses setInterval to update prices every 1-2 seconds
// Randomly changes prices by ±0.1% to ±5%
// Updates Redux state or calls a callback with new prices

function useWebSocketMock(tokenIds: string[]) {
  useEffect(() => {
    const interval = setInterval(() => {
      // Generate random price updates
      tokenIds.forEach(id => {
        const change = (Math.random() - 0.5) * 0.1; // ±5% max
        const newPrice = currentPrice * (1 + change);
        // Update via Redux action or callback
      });
    }, 1000 + Math.random() * 1000); // 1-2 seconds

    return () => clearInterval(interval);
  }, [tokenIds]);
}
```

**Integration:**
- Called in `TokenTable` component
- Passes list of token IDs from React Query data
- Updates prices in Redux or directly in React Query cache

---

## 5. Component Tree

### Component Hierarchy

```
PulsePage (src/app/pulse/page.tsx)
└── TokenTable (features/tokenTable/components/TokenTable.tsx)
    ├── TokenTabs (features/tokenTable/components/TokenTabs.tsx)
    │   └── Button (shared/components/ui/button.tsx) [×3]
    │
    ├── TokenTableHeader (features/tokenTable/components/TokenTableHeader.tsx)
    │   ├── TableHeaderCell (shared/components/ui/table.tsx) [×N columns]
    │   │   └── Tooltip (shared/components/ui/tooltip.tsx) [on hover]
    │   └── SortIndicator (features/tokenTable/components/SortIndicator.tsx)
    │
    ├── TokenTableBody (features/tokenTable/components/TokenTableBody.tsx)
    │   ├── TokenTableRow (features/tokenTable/components/TokenTableRow.tsx) [×N tokens]
    │   │   ├── TokenNameCell (features/tokenTable/components/TokenNameCell.tsx)
    │   │   │   ├── TokenIcon (features/tokenTable/components/TokenIcon.tsx)
    │   │   │   └── Popover (shared/components/ui/popover.tsx) [on click]
    │   │   │
    │   │   ├── PriceCell (features/tokenTable/components/PriceCell.tsx)
    │   │   │   └── AnimatedPrice (features/tokenTable/components/AnimatedPrice.tsx)
    │   │   │
    │   │   ├── ChangePercentCell (features/tokenTable/components/ChangePercentCell.tsx)
    │   │   │   └── Badge (shared/components/ui/badge.tsx)
    │   │   │
    │   │   ├── VolumeCell (features/tokenTable/components/VolumeCell.tsx)
    │   │   │
    │   │   └── ActionsCell (features/tokenTable/components/ActionsCell.tsx)
    │   │       └── Button (shared/components/ui/button.tsx)
    │   │
    │   └── TableSkeleton (shared/components/loading/TableSkeleton.tsx) [when loading]
    │
    └── ErrorBoundary (shared/components/ErrorBoundary.tsx)
        └── ErrorFallback (shared/components/ErrorFallback.tsx)
```

### Major Components

#### 1. **TokenTable** (Main Container)
- **Role:** Orchestrates the entire table
- **Props:**
  ```typescript
  {
    // None needed - reads from Redux and React Query
  }
  ```
- **Responsibilities:**
  - Fetches data via `useTokenData(activeTab)`
  - Subscribes to WebSocket updates via `useWebSocketMock`
  - Renders tabs, header, body
  - Handles sorting/filtering logic

#### 2. **TokenTabs**
- **Role:** Tab switcher (New Pairs, Final Stretch, Migrated)
- **Props:**
  ```typescript
  {
    activeTab: 'newPairs' | 'finalStretch' | 'migrated',
    onTabChange: (tab: TokenTab) => void,
  }
  ```
- **Where used:** Top of TokenTable

#### 3. **TokenTableRow**
- **Role:** Single token row
- **Props:**
  ```typescript
  {
    token: Token,
    isHighlighted?: boolean, // For hover effect
  }
  ```
- **Where used:** Rendered in loop in TokenTableBody

#### 4. **PriceCell**
- **Role:** Displays price with smooth color transitions
- **Props:**
  ```typescript
  {
    price: number,
    previousPrice?: number, // For transition
  }
  ```
- **Where used:** Inside TokenTableRow
- **Animation:** Uses Tailwind `transition-colors` + conditional classes

#### 5. **ChangePercentCell**
- **Role:** Shows price change % with color (green/red)
- **Props:**
  ```typescript
  {
    changePercent: number,
  }
  ```
- **Where used:** Inside TokenTableRow

### Tooltips, Popovers, Modals

**Tooltips:**
- Column headers (explain what the column means)
- Token icons (show token name/details)
- **Component:** `shared/components/ui/tooltip.tsx` (Radix UI Tooltip)

**Popovers:**
- Filter dropdowns (price range, etc.)
- Token actions menu (trade, view details)
- **Component:** `shared/components/ui/popover.tsx` (Radix UI Popover)

**Modals:**
- Token details modal (full token info)
- Settings modal (display preferences)
- **Component:** `shared/components/ui/modal.tsx` (Radix UI Dialog)

---

## 6. Loading, Error & Animation Strategy

### Loading States

#### 1. **Skeleton Loading**
**When:** Initial page load, switching tabs

**Implementation:**
```typescript
// shared/components/loading/TableSkeleton.tsx
// Shows skeleton rows that match table structure
// Uses shadcn/ui Skeleton component
```

**Visual:** Gray boxes with shimmer animation

#### 2. **Shimmer Effect**
**How:** Tailwind animation
```css
@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}

.shimmer {
  background: linear-gradient(
    to right,
    #f0f0f0 0%,
    #e0e0e0 50%,
    #f0f0f0 100%
  );
  background-size: 2000px 100%;
  animation: shimmer 2s infinite;
}
```

**Where:** Applied to Skeleton components

#### 3. **Progressive Loading**
**Strategy:**
- Show skeleton immediately
- As data arrives, replace skeleton rows one by one
- Use React Query's `isLoading` and `data` states
- Render `data?.slice(0, loadedCount)` and increment `loadedCount`

**Implementation:**
```typescript
// In TokenTableBody
const [loadedCount, setLoadedCount] = useState(10); // Show first 10

useEffect(() => {
  if (data && loadedCount < data.length) {
    const timer = setTimeout(() => {
      setLoadedCount(prev => Math.min(prev + 5, data.length));
    }, 100);
    return () => clearTimeout(timer);
  }
}, [data, loadedCount]);
```

### Error Handling

#### 1. **Error Boundaries**
**Component:** `shared/components/ErrorBoundary.tsx`

**Strategy:**
- Wrap TokenTable in ErrorBoundary
- Show friendly error message: "Something went wrong. Please refresh."
- Log error to console (or error tracking service)

**Implementation:**
```typescript
// Uses React Error Boundary API
class ErrorBoundary extends React.Component {
  // Catches errors in children
  // Shows ErrorFallback component
}
```

#### 2. **React Query Error States**
**In components:**
```typescript
const { data, isLoading, error } = useTokenData(activeTab);

if (error) {
  return <ErrorMessage message="Failed to load tokens" />;
}
```

### Animation Strategy

#### 1. **Price Change Color Transitions**

**Simple Approach (Beginner-Friendly):**

**Step 1:** Track previous price
```typescript
const [prevPrice, setPrevPrice] = useState(price);

useEffect(() => {
  if (price !== prevPrice) {
    // Price changed
    setPrevPrice(price);
  }
}, [price]);
```

**Step 2:** Determine color
```typescript
const getColorClass = () => {
  if (price > prevPrice) return 'text-green-500';
  if (price < prevPrice) return 'text-red-500';
  return 'text-gray-900';
};
```

**Step 3:** Apply transition
```typescript
<div className={`transition-colors duration-300 ${getColorClass()}`}>
  {formatPrice(price)}
</div>
```

**Step 4:** Reset color after animation
```typescript
// After 1 second, reset to default color
useEffect(() => {
  if (price !== prevPrice) {
    const timer = setTimeout(() => {
      // Reset to default color
    }, 1000);
    return () => clearTimeout(timer);
  }
}, [price, prevPrice]);
```

**Better Approach (Using CSS classes):**
```typescript
// Add/remove classes: 'price-up', 'price-down'
// CSS:
.price-up { color: green; }
.price-down { color: red; }
.transition-colors { transition: color 0.3s ease; }
```

#### 2. **Hover Effects**
**Implementation:**
- Tailwind `hover:` classes
- Example: `hover:bg-gray-100 transition-colors`

#### 3. **Modal/Popover Animations**
**Handled by:** Radix UI (built-in animations)
- Fade in/out
- Scale animations
- No custom code needed

---

## 7. Performance Plan

### Memoization Strategy

#### 1. **Memoize Expensive Components**

**TokenTableRow:**
```typescript
export const TokenTableRow = React.memo(({ token }) => {
  // Only re-renders if token prop changes
});
```

**Why:** Prevents re-rendering all rows when one token's price updates

**PriceCell:**
```typescript
export const PriceCell = React.memo(({ price, previousPrice }) => {
  // Only re-renders if price changes
});
```

**Why:** Isolates price updates to individual cells

#### 2. **Memoize Callbacks**

**In TokenTable:**
```typescript
const handleSort = useCallback((column: string) => {
  dispatch(setSort({ column }));
}, [dispatch]);

// Pass to TokenTableHeader
<TokenTableHeader onSort={handleSort} />
```

**Why:** Prevents child components from re-rendering unnecessarily

#### 3. **Memoize Computed Values**

**Sorted/filtered tokens:**
```typescript
const sortedTokens = useMemo(() => {
  return sortTokens(filteredTokens, sortColumn, sortDirection);
}, [filteredTokens, sortColumn, sortDirection]);
```

**Why:** Only recalculates when dependencies change

### Avoiding Layout Shifts (CLS = 0)

#### 1. **Reserve Space for Images**
```typescript
// Token icons
<Image
  width={32}
  height={32}
  alt={token.name}
  className="w-8 h-8" // Fixed size
/>
```

#### 2. **Fixed Table Column Widths**
```css
.token-table {
  table-layout: fixed; /* Prevents column width changes */
}

.token-table th,
.token-table td {
  width: 150px; /* Fixed or min-width */
}
```

#### 3. **Skeleton Matches Real Content**
- Skeleton rows should have same height as real rows
- Same number of columns
- Same spacing

#### 4. **Avoid Dynamic Content Height**
- Don't show/hide large content without reserving space
- Use `opacity: 0` instead of `display: none` if needed

### Lighthouse Score Checklist (≥ 90)

#### Performance (35% weight)

**Mobile:**
- [ ] **First Contentful Paint (FCP) < 1.8s**
  - Use Next.js Image optimization
  - Code splitting (automatic with App Router)
  - Minimize JavaScript bundle

- [ ] **Largest Contentful Paint (LCP) < 2.5s**
  - Optimize images (WebP format, lazy loading)
  - Preload critical resources
  - Reduce server response time

- [ ] **Total Blocking Time (TBT) < 200ms**
  - Code splitting
  - Lazy load non-critical components
  - Minimize main thread work

- [ ] **Cumulative Layout Shift (CLS) = 0**
  - Fixed dimensions for images/icons
  - Reserve space for dynamic content
  - Avoid inserting content above existing content

- [ ] **Speed Index < 3.4s**
  - Progressive loading
  - Optimize critical CSS
  - Minimize render-blocking resources

**Desktop:**
- Similar targets but slightly more lenient

#### Accessibility

- [ ] **Semantic HTML** (use `<table>`, `<thead>`, `<tbody>`)
- [ ] **ARIA labels** on interactive elements
- [ ] **Keyboard navigation** (tab through table)
- [ ] **Color contrast** (WCAG AA: 4.5:1 for text)
- [ ] **Focus indicators** visible

#### Best Practices

- [ ] **HTTPS** (automatic on Vercel)
- [ ] **No console errors**
- [ ] **Valid HTML**
- [ ] **Image alt text**

#### SEO

- [ ] **Meta tags** in layout.tsx
- [ ] **Descriptive title**
- [ ] **Structured data** (if applicable)

### Optimization Techniques

#### 1. **Code Splitting**
- Next.js App Router automatically code-splits by route
- Use `dynamic()` for heavy components:
  ```typescript
  const HeavyComponent = dynamic(() => import('./HeavyComponent'));
  ```

#### 2. **Image Optimization**
- Use Next.js `Image` component
- WebP format
- Lazy loading for below-fold images

#### 3. **Bundle Size**
- Tree-shaking (automatic with ES modules)
- Avoid large dependencies
- Use `bundle analyzer` to check size

#### 4. **React Query Caching**
- Proper `staleTime` and `cacheTime`
- Prevents unnecessary refetches

#### 5. **Redux Optimization**
- Use `useSelector` with specific selectors (not entire state)
- Example: `useSelector(state => state.tokenTable.activeTab)` not `useSelector(state => state)`

---

## 8. Step-by-Step Implementation Checklist

### Phase 1: Setup & Dependencies
- [x] Install dependencies: `@reduxjs/toolkit`, `react-redux`, `@tanstack/react-query`, `@radix-ui/*`, `clsx`, `tailwind-merge` ✅
- [x] Set up Redux store (`src/store/store.ts`) ✅
- [x] Set up Redux typed hooks (`src/store/hooks.ts`) ✅
- [x] Create providers component (`src/app/providers.tsx`) with Redux & React Query ✅
- [x] Add providers to `layout.tsx` ✅
- [x] Install shadcn/ui components (button, badge, tooltip, popover, modal, skeleton, table) ✅

### Phase 2: Folder Structure
- [ ] Create `src/features/tokenTable/` structure
- [ ] Create `src/shared/components/ui/` structure
- [ ] Create `src/shared/utils/` structure
- [ ] Create type files

### Phase 3: Mock Data & API
- [ ] Create mock token data (`src/shared/lib/api/mockApi.ts`)
- [ ] Create formatters (`src/shared/utils/formatters.ts`)
- [ ] Test data fetching with React Query

### Phase 4: Redux State
- [ ] Create `tokenTableSlice.ts`
- [ ] Define state, actions, reducers
- [ ] Test with Redux DevTools

### Phase 5: Basic UI Components
- [ ] Create Button, Badge components (shadcn/ui)
- [ ] Create TokenTabs component
- [ ] Create basic table structure

### Phase 6: Table Components
- [ ] Create TokenTableHeader
- [ ] Create TokenTableRow
- [ ] Create cell components (PriceCell, ChangePercentCell, etc.)
- [ ] Implement sorting

### Phase 7: Real-time Updates
- [ ] Create `useWebSocketMock` hook
- [ ] Integrate with TokenTable
- [ ] Test price updates

### Phase 8: Animations & Transitions
- [ ] Implement price change color transitions
- [ ] Add hover effects
- [ ] Test smoothness

### Phase 9: Loading States
- [ ] Create TableSkeleton component
- [ ] Add shimmer effect
- [ ] Implement progressive loading
- [ ] Test loading states

### Phase 10: Error Handling
- [ ] Create ErrorBoundary component
- [ ] Add error states to React Query
- [ ] Test error scenarios

### Phase 11: Tooltips, Popovers, Modals
- [ ] Add tooltips to headers
- [ ] Add popovers for filters
- [ ] Add modal for token details
- [ ] Test interactions

### Phase 12: Responsive Design
- [ ] Test at 320px, 768px, 1024px, 1920px
- [ ] Fix layout issues
- [ ] Take screenshots for README

### Phase 13: Performance Optimization
- [ ] Add React.memo to components
- [ ] Add useMemo/useCallback where needed
- [ ] Fix layout shifts
- [ ] Run Lighthouse audit
- [ ] Fix issues until score ≥ 90

### Phase 14: Polish & Documentation
- [ ] Add comments to complex logic
- [ ] Update README with screenshots
- [ ] Deploy to Vercel
- [ ] Record YouTube demo video
- [ ] Final testing

---

## Glossary (Beginner-Friendly Terms)

**Atomic Design:** Building UI from smallest pieces (atoms) up to larger pieces (molecules, organisms). Example: Button (atom) → SearchBar (molecule) → Header (organism).

**Feature-first:** Organizing code by feature (tokenTable) instead of by type (all components together). Makes it easier to find related code.

**Memoization:** Caching the result of a calculation so you don't have to recalculate it. React.memo caches component renders.

**Redux Toolkit:** A library for managing application state (like which tab is active, how data is sorted). Think of it as a global storage box.

**React Query:** A library for fetching and caching data from APIs. Handles loading states, errors, and caching automatically.

**WebSocket:** A connection that stays open and allows real-time updates (like chat messages or live prices). We're mocking it with setInterval.

**CLS (Cumulative Layout Shift):** A metric that measures how much content jumps around while the page loads. We want this to be 0.

**Lighthouse:** A tool that measures website performance, accessibility, and best practices. Scores 0-100.

**shadcn/ui:** A collection of pre-built, accessible UI components built on Radix UI. Copy-paste into your project.

**TypeScript strict mode:** TypeScript with extra strict rules that catch more errors. Requires you to be explicit about types.

---

## Next Steps

1. Review this plan
2. Start with Phase 1 (Setup & Dependencies)
3. Build incrementally, testing as you go
4. Refer back to this document when stuck
5. Ask questions if anything is unclear!

Good luck! 🚀

