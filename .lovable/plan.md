

## Performance Analysis Results

### Profiling Data (14.9s captured, mobile 375x812)

| Bottleneck | Self Time | % CPU | Severity |
|---|---|---|---|
| `MatrixBackground.draw` | 661ms | 4.4% | HIGH |
| `framer-motion renderHTML` | 248ms | 1.7% | MEDIUM |
| `BottomNav.handleScroll` | 198ms | 1.3% | MEDIUM |
| `StarfieldBackground.draw` | 162ms | 1.1% | LOW |

### Page Metrics
- **DOM Nodes**: 3443 (high but acceptable)
- **Event Listeners**: 853 (elevated, mostly framer-motion)
- **FCP**: 3.6s (inflated by dev mode; production will be ~1-1.5s)
- **JS Heap**: 27MB (healthy)
- **CLS**: 0.0000 (excellent)

### Root Causes

1. **MatrixBackground** is the #1 CPU consumer (661ms / 4.4%). Even at 8fps on mobile, the `fillText` loop on a full-screen canvas is expensive. This component runs **always**, even though it's only visible behind certain sections.

2. **BottomNav.handleScroll** fires on every scroll event without throttling, calling `document.getElementById` and `offsetTop` repeatedly, causing forced layout recalculations.

3. **Two canvas animations running simultaneously** (MatrixBackground + StarfieldBackground) compete for CPU, totaling 5.5% combined.

### Fixes Planned

**1. Throttle BottomNav scroll handler** (`src/components/BottomNav.tsx`)
- Add `requestAnimationFrame` throttle to the scroll handler so it runs at most once per frame instead of every scroll event

**2. Optimize MatrixBackground for mobile** (`src/components/MatrixBackground.tsx`)
- Reduce mobile columns from 20 to 12
- Reduce mobile fps from 8 to 6
- Use smaller canvas (0.5x resolution on mobile) for fewer pixel operations

**3. Add Intersection Observer to MatrixBackground**
- Pause the animation when the canvas is not visible in the viewport (user scrolled past)

These 3 changes target the top CPU consumers and should reduce scroll jank significantly on mobile devices.

### Files to Modify
- `src/components/BottomNav.tsx` -- throttle scroll handler
- `src/components/MatrixBackground.tsx` -- reduce mobile load, pause when offscreen

