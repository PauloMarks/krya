

## Plan: Replace Particles with Starfield Sky Effect

### Problem
The current `ParticlesBackground` renders particles that float randomly with connection lines, but they're not visible because content sections have opaque backgrounds covering them (z-index issue). The user wants a **starry sky** effect -- stars drifting upward behind all text, with shooting stars.

### Solution
Replace `ParticlesBackground` with an enhanced `StarfieldBackground` that uses green/orange colored stars, shooting stars, and ensure it renders **above** section backgrounds by setting `z-index: 1` on the canvas while keeping `pointer-events-none`. All content sections need their backgrounds to remain but allow the starfield to show through by making section backgrounds slightly transparent or by layering the canvas above backgrounds but below text.

### Changes

**1. Index.tsx & Portfolio.tsx -- Switch to StarfieldBackground**
- Replace `ParticlesBackground` import/usage with `StarfieldBackground`
- Set canvas z-index to 1 so it renders above section backgrounds but below text (text containers use relative positioning with higher z)

**2. StarfieldBackground.tsx -- Enhance with green/orange colors + more stars**
- Mix green `(34, 197, 94)` and orange `(249, 115, 22)` stars (~60% green, 40% orange)
- Increase star count: 100 mobile, 200 desktop for a denser sky
- Keep shooting stars with green trails
- Add occasional orange shooting stars
- Set `z-index: 1` so stars float above section backgrounds
- Keep `pointer-events-none` so clicks pass through

**3. Ensure text stays above stars**
- Add `relative z-10` to all major section wrapper `<section>` elements so text content renders above the starfield canvas
- This ensures stars visually pass "behind" the text

### Files Modified
- `src/components/StarfieldBackground.tsx` -- enhance colors and density
- `src/pages/Index.tsx` -- swap ParticlesBackground for StarfieldBackground
- `src/pages/Portfolio.tsx` -- same swap
- Multiple section components -- add `relative z-10` to section wrappers if not already present

