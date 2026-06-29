## Objetivo

Trocar o verde neon da identidade visual atual pelo azul royal vibrante da LP de referência (https://lp.maquinacaixaonline.site/), mantendo o tema dark futurista. Tipografia e tamanhos continuam adequados — a referência usa uma sans-serif bold muito similar à atual (Sora/Inter), então apenas reforçaremos o peso/tamanho dos headlines.

## Análise da referência

- **Fundo:** preto/quase-preto (`#05060A` aprox).
- **Cor primária (destaque):** azul royal vibrante, ~ `#3B82F6` (HSL ~217 91% 60%) com brilho/glow azul mais claro `#60A5FA` (HSL ~213 94% 68%).
- **Cor secundária:** azul mais profundo `#2563EB` (HSL ~221 83% 53%) para gradientes e hover.
- **Acentos de alerta:** amarelo (estrelas), vermelho (barra de oferta) — mantidos como estão.
- **Tipografia:** sans-serif bold (Inter/Sora-like). H1 grande e pesado (~clamp 2rem–3rem, weight 800). Subtítulos em cinza claro. Estilo já compatível com o seu site.

## Mudanças propostas (apenas frontend / tokens de design)

### 1. `src/index.css` — tokens raiz
Substituir todos os HSL verdes por azuis equivalentes:

| Token | Antes (verde) | Depois (azul) |
|---|---|---|
| `--primary` | `145 80% 42%` | `217 91% 60%` |
| `--ring` | `145 80% 42%` | `217 91% 60%` |
| `--accent` | `160 70% 38%` | `221 83% 53%` |
| `--background` | `150 30% 4%` | `222 47% 5%` |
| `--card` | `150 25% 8%` | `222 40% 9%` |
| `--secondary` | `150 25% 12%` | `222 35% 13%` |
| `--muted` | `150 15% 15%` | `222 20% 16%` |
| `--border` / `--input` | `150 20% 16%` | `222 25% 18%` |
| `--foreground` / `--muted-foreground` | `150 ...` | `220 ...` (mesma luminância) |
| Sidebar tokens | idem verde | mesmos azuis |

Também atualizar gradientes e glows:
- `--gradient-primary`: `linear-gradient(135deg, hsl(217 91% 60%) 0%, hsl(213 94% 68%) 100%)`
- `--gradient-glow`: `radial-gradient(... hsl(217 91% 60% / 0.2) ...)`
- `--glow-primary` / `--glow-intense`: trocar hsl verde por `217 91% 60%`.

Atualizar TODAS as ocorrências hard-coded de `hsl(145 80% 42% ...)` (e variações `145 80% 55%`, `160 70% 38%`) dentro de `@layer components` e `@layer utilities` — `glow-border`, `neon-line`, `card-holographic`, `scan-line-overlay`, `particle-dots`, `border-trace`, `icon-breathe`, `electric-border`, `number-glow`, `mega-pulse`, `text-glow*`, etc. — substituindo por `217 91% 60%`.

### 2. CSS de botão `.btn-metallic-3d`
Hoje usa verdes hard-coded (`#6ee7b7 → #22c55e → #16a34a`, sombra `#15803d`, RGB `34,197,94`). Trocar para a família azul:
- gradiente: `#60a5fa → #3b82f6 → #2563eb`
- sombra inferior sólida: `#1d4ed8`
- glow rgba: `rgba(59,130,246,.6)` / `.75`

### 3. `.btn-rewind` (efeito glitch)
Já usa `hsl(var(--primary))`, então herda automaticamente. Só revisar a linha `text-shadow: -2px 0 hsl(145 80% 55%);` (canal "echo" hard-coded) → `hsl(213 94% 68%)`.

### 4. Componentes com classes Tailwind verdes hard-coded
Buscar e substituir nos componentes:
- `text-green-*`, `bg-green-*`, `border-green-*`, `from-green-*`, `to-green-*`, `shadow-green-*` → equivalentes `blue-*` (mesmo tom: 500/600/400).
- Manter `text-orange-*` / amarelos de avaliação intactos (são acentos secundários da marca atual e funcionam bem com o azul, espelhando a referência que também combina azul + amarelo).

Arquivos a varrer (provavelmente afetados): `Hero.tsx`, `Services.tsx`, `Features.tsx`, `Stats.tsx`, `FinalCTA.tsx`, `MiniCTA.tsx`, `Footer.tsx`, `Portfolio.tsx`, `ServicePage.tsx`, `Team.tsx`, `Testimonials.tsx`, `Guarantee.tsx`, `Mechanism.tsx`, `Transformation.tsx`, `WhatYouGet.tsx`, `PortfolioCard3D.tsx`, `SpotlightCard.tsx`, `TiltCard.tsx`, `SectionDivider.tsx`, `StarfieldBackground.tsx`, `MatrixBackground.tsx`, `ParticlesBackground.tsx`. Aplicar via `rg`/edição em massa.

### 5. Backgrounds animados
- `StarfieldBackground.tsx` / `MatrixBackground.tsx` / `ParticlesBackground.tsx`: trocar qualquer cor `#22c55e`/`rgba(34,197,94,...)`/`hsl(145 ...)` por `#3b82f6` / `rgba(59,130,246,...)` / `hsl(217 91% 60%)`.

### 6. Tipografia
Sem troca de fontes (Sora + Inter já casa com a referência). Apenas garantir que H1 do `Hero.tsx` use `font-extrabold` (800) e tamanho `text-4xl sm:text-6xl lg:text-7xl` — alinhado ao peso visual da referência. Ajuste pontual só se já não estiver assim.

### 7. Memória do projeto
Atualizar `mem://index.md` Core e `mem://style/color-palette` para refletir azul como cor primária (substituindo verde neon HSL 145).

## Fora de escopo

- Sem mudança de copy, layout, seções, animações ou lógica.
- Sem alteração de imagens/logo. (Se o logotipo atual for verde no SVG/PNG, ficaria pendente — me avise se quiser que eu gere uma versão azul.)
- Sem alteração de backend, dados ou conteúdo.

## Verificação

1. Build com `bun run build`.
2. Inspeção visual do preview em mobile (viewport atual) e desktop, conferindo Hero, CTAs (btn-rewind + btn-metallic-3d), cards, separadores e background.
3. Confirmar que nenhum verde residual sobrou via `rg -n 'green-|#22c55e|145 80%|16a34a|15803d|34,\s*197,\s*94'`.
