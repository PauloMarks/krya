

## Plan: Maximize Animation Speed Across the Site

### Problem
Animations still have noticeable delays -- the Hero takes ~1.5s to fully reveal, per-letter AnimatedText creates dozens of individual motion elements with staggered delays, and scroll sections have unnecessary wait times.

### Changes

**1. Hero.tsx -- Cut all delays by ~50% and simplify**
- Logo: delay 0 (was implicit 0), duration 0.3
- Badge: delay 0.1, duration 0.2
- Headline lines: delays 0.1 / 0.2 / 0.3 (were 0.2 / 0.4 / 0.6)
- Strike-through: delay 0.5 (was 1.0)
- Subheadline words: start at 0.4 with 0.03 stagger (were 0.8 + 0.06)
- Final subheadline text: delay 0.7 (was 1.5)
- CTA buttons: delay 0.2 (was 0.4)
- Portfolio button: delay 0.3 (was 0.5)
- Stats container: delay 0.3, individual stats stagger 0.05 (were 0.6 / 0.7+0.08)

**2. AnimatedText.tsx -- Halve all per-letter stagger delays**
- glitch: 0.02 -> 0.01
- cyber: 0.05 -> 0.02, duration 0.5 -> 0.3
- neon: 0.04 -> 0.02, duration 0.4 -> 0.25
- matrix: duration 0.6 -> 0.3
- All other variants: cut stagger delays in half
- Reduce default staggerDelay prop from 0.03 to 0.015

**3. Guarantee.tsx -- Faster reveal**
- Paragraph: duration 0.8 -> 0.4, delay 0.3 -> 0.1
- "Simples assim": duration 0.6 -> 0.3, delay 0.5 -> 0.2

**4. scroll-reveal.tsx -- Already at 0.4s, reduce to 0.3s**
- Duration 0.4 -> 0.3
- StaggerItem duration 0.35 -> 0.25
- Stagger container default 0.06 -> 0.04

### Files Modified
- `src/components/Hero.tsx`
- `src/components/AnimatedText.tsx`
- `src/components/Guarantee.tsx`
- `src/components/ui/scroll-reveal.tsx`

