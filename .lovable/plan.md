

## Plan: SEO, Security & Quality Fixes for KRYA

### Analysis

Many "critical" findings (title, viewport, description) are **false positives** -- they already exist in `index.html`. The scanner likely analyzed the JS-rendered DOM instead of the raw HTML. However, several issues are real and need fixing.

### Real Issues to Fix

**1. `index.html` -- Add JSON-LD, improve OG tags, add CSP, fix canonical**

- Add `<script type="application/ld+json">` with Organization + WebSite schema
- Add missing OG tags: `og:url`, `og:locale`
- Update `og:image` and `twitter:image` to a KRYA-specific URL (currently points to lovable.dev placeholder)
- Update canonical URL to `https://krya.lovable.app`
- Add CSP meta tag (permissive enough for the site's external resources)
- Add Twitter title/description cards

**2. `src/components/Hero.tsx` -- Add H1 tag**

- The hero section has no `<h1>`. Wrap the main headline text in an `<h1>` tag for SEO.

**3. `index.html` -- Add analytics placeholder (Microsoft Clarity)**

- Add Clarity script tag (free analytics/heatmap tool -- solves both analytics and heatmap issues at once)
- Note: requires user to create a Clarity account and provide project ID; we'll add a placeholder comment

**4. Improve CTA accessibility**

- Add `aria-label` attributes to main CTA buttons for better identification

### Items NOT fixable in code (informational)

- **X-Frame-Options / CSP headers**: These are server-level headers. CSP meta tag is a partial solution. Full headers require server/hosting config.
- **HTML size (195KB)**: This is the rendered SPA output. Vite already minifies in production. Compression (gzip/brotli) is a hosting concern.
- **A/B Testing**: Requires external tool integration (not a code fix)
- **Color contrast**: Would need a full audit of all color combinations
- **OG Image 1200x630**: Requires creating an actual image asset

### Files Modified

- `index.html` -- JSON-LD, CSP, OG improvements, Clarity placeholder
- `src/components/Hero.tsx` -- Add `<h1>` tag

### Post-implementation

- Generate a PDF report summarizing all fixes and updated scores

