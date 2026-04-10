

## Plan: Add "Análise de Sites" Service

### What changes

**1. `src/data/servicesData.ts` -- Add new service entry**

Add a new `ServiceCategory` at the end of the `servicesData` array with:

- **Icon**: `SearchCheck` from lucide-react (or `ScanSearch`)
- **Slug**: `analise-de-sites`
- **Name**: `Análise de Sites`
- **Tagline**: "Descubra o que está travando seu site — e transforme falhas em resultados"
- **Benefit**: Focused on the 4 pillars: Segurança (SSL), Performance (mobile load), SEO (keywords/structure), UX (navigability)
- **Audience**: Businesses with existing sites that want to improve security, speed, visibility and user experience
- **Results**: Metrics around improved PageSpeed, SSL fixes, SEO ranking improvements
- **3 Modules**:
  1. **Auditoria Técnica** -- SSL analysis, performance profiling, Core Web Vitals
  2. **SEO & Conteúdo** -- Keyword analysis, on-page structure, meta tags, sitemap
  3. **UX & Recomendações** -- Navigability evaluation, mobile usability, detailed report with action items
- **2 Pricing Plans**:
  - **Análise Única**: R$ 500 – R$ 1.500 (one-time comprehensive audit with detailed report)
  - **Manutenção Mensal**: R$ 500 – R$ 3.000/mês (ongoing monitoring, fixes, optimization) -- marked as `popular`
- **Testimonial**: New fictional testimonial consistent with existing style
- **ROI, Guarantee, Deadline**: Consistent with other services

**2. `src/data/servicesData.ts` -- Add import**

Add a new testimonial image import (reuse an existing one like `testimonialMarcos` to avoid missing asset errors).

Add `ScanSearch` (or similar) to the lucide-react import.

### Files Modified
- `src/data/servicesData.ts` -- new service entry + icon import

