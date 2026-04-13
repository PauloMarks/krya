

## Plan: Fix `#servicos` Hash Link Navigation

### Problem
The `HashScrollHandler` retries at 100ms and 300ms, but with heavy animations (MatrixBackground, StarfieldBackground, framer-motion) the section may not be in the DOM yet. The scroll attempt silently fails.

### Fixes

**1. Improve HashScrollHandler retries (`src/components/HashScrollHandler.tsx`)**
- Add more retry attempts: 100ms, 300ms, 600ms, 1000ms, 1500ms
- This covers slow mobile devices and heavy initial renders

**2. Add `/servicos` route as fallback (`src/App.tsx`)**
- Add a route `/servicos` that renders `<Index />` so that `https://krya.lovable.app/servicos` also works
- The HashScrollHandler will pick up the hash, but for the plain `/servicos` path, navigate to `/#servicos` on mount

**3. Create a simple redirect component for `/servicos`**
- On mount, use `useNavigate` to replace with `/#servicos`, triggering the HashScrollHandler

### Files
- **Modify** `src/components/HashScrollHandler.tsx` -- add longer retry chain
- **Modify** `src/App.tsx` -- add `/servicos` redirect route

