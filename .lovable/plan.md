
## Plan: Add Hash Scroll Handler for SPA Navigation

### Problem
When users navigate to `https://krya.lovable.app/#servicos` from an external link (bio page), the browser tries to resolve the anchor before React finishes mounting, causing the scroll to fail.

### Solution
Create a `HashScrollHandler` component that listens for `location.hash` changes and scrolls to the target element after the page has rendered.

### Changes

**1. Create `src/components/HashScrollHandler.tsx`**
- Use `useLocation` from react-router-dom to read `hash` and `pathname`
- On mount or hash change, attempt `scrollIntoView({ behavior: "smooth", block: "start" })`
- Retry at 100ms and 300ms if element not yet in DOM
- Clean up timeouts on unmount

**2. Modify `src/App.tsx`**
- Import and render `<HashScrollHandler />` inside `<BrowserRouter>` (must be a child of the router to access `useLocation`)

### Files
- **Create** `src/components/HashScrollHandler.tsx`
- **Modify** `src/App.tsx` -- add HashScrollHandler inside BrowserRouter
