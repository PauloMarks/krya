

## Plan: Adjust Particle Colors & Alternate Word Colors in Hero

### What changes

**1. ParticlesBackground.tsx -- Mix green and orange particles**
- Reduce particle count: mobile 40 (was 60), desktop max 80 (was 120)
- Add a `color` property to each particle: randomly assign either green `(34, 197, 94)` or orange `(249, 115, 22)` (~60% green, 40% orange)
- Use each particle's color for its glow gradient and connection lines
- Connection lines between different-colored particles get a blended color

**2. Hero.tsx -- Alternate orange/green on service words**
- The list `["SaaS", "sites", "landing pages", "apps", "marketplace", "vídeos", "locução", "chatbot", "dashboards"]` currently all render in `text-primary` (green)
- Alternate colors: even index (0,2,4,6,8) = orange `text-orange-400`, odd index (1,3,5,7) = green `text-primary`
- Result: SaaS(orange), sites(green), landing pages(orange), apps(green), marketplace(orange), vídeos(green), locução(orange), chatbot(green), dashboards(orange)
- Update the hover `textShadow` to match each word's assigned color

### Files Modified
- `src/components/ParticlesBackground.tsx`
- `src/components/Hero.tsx`

