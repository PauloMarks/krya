# Redesign KRYA → Estilo Ironpay

Migração visual completa do site para o padrão minimalista preto/branco do Ironpay, com fonte Manrope e novo padrão de layout em todas as seções. Sem mudanças de conteúdo, rotas ou backend.

## 1. Paleta (preto/branco puro)

Substituir totalmente o azul royal atual em `src/index.css`:

```
--background      : 0 0% 4%      (#0A0A0A — fundo principal)
--card            : 0 0% 7%      (#121212 — cards)
--secondary       : 0 0% 10%     (#1A1A1A)
--muted           : 0 0% 14%     (#242424)
--border          : 0 0% 18%     (#2E2E2E — bordas sutis)
--foreground      : 0 0% 98%     (#FAFAFA — texto principal)
--muted-foreground: 0 0% 64%     (#A3A3A3 — texto secundário)
--primary         : 0 0% 98%     (branco — botões primários)
--primary-foreground: 0 0% 4%    (preto sobre branco)
--accent          : 0 0% 24%     (cinza para hovers)
--ring            : 0 0% 64%
```

Remover: todas as ocorrências de `hsl(217 91% 60%)`, `hsl(213 94% 68%)`, `#3B82F6`, `blue-*`, `text-orange-400` (laranja vira branco), gradientes coloridos viram `from-white/10 to-white/0`, glows azuis viram `rgba(255,255,255,0.15)`.

Manter: estrutura semântica de tokens. Apenas valores HSL mudam.

## 2. Tipografia — Manrope

Instalar via Fontsource (sem Google Fonts CDN):

```
bun add @fontsource/manrope
```

- Importar pesos 400/500/600/700/800 em `src/main.tsx`
- `tailwind.config.ts`: `heading: ['Manrope']`, `body: ['Manrope']` (Ironpay usa a mesma família para tudo)
- Tracking levemente apertado em headings (`tracking-tight`)
- Tamanhos hero: `text-5xl md:text-7xl font-extrabold leading-[1.05]`

## 3. Layout — padrão Ironpay aplicado a todas as seções

### Marquee superior (novo componente `TopMarquee.tsx`)
Faixa horizontal infinita acima do Hero com os serviços-chave separados por `|`:
"Sites institucionais | SaaS | Landing Pages | Apps | Chatbots | Dashboards | Vídeos | Locução"
Animação CSS `@keyframes marquee` 40s linear infinite. Borda inferior sutil.

### Hero (`Hero.tsx` — reescrito)
Grid 2 colunas (desktop) / 1 coluna (mobile):
- **Esquerda**: badge pill arredondada (`Conheça a KRYA`), H1 grande em 3 linhas, subtítulo cinza, 2 CTAs pill lado a lado (`Comece Agora` branco/preto sólido + `Nossos Serviços` outline branco).
- **Direita**: imagem hero (manter/gerar foto de pessoa trabalhando em laptop, tom escuro) com 2 cards flutuantes de notificação "Novo projeto entregue!" estilo Ironpay (pill escuro com ícone + texto + "Agora").
- Fundo: preto puro com leve radial glow branco a 5% no centro. Remover starfield/matrix coloridos do Hero (manter apenas no resto do site com tonalidade branca).

### Seções subsequentes (Services, Features, WhatYouGet, etc.)
Padrão repetido:
- Container centralizado, `py-24 md:py-32`
- Eyebrow pill pequeno (cinza, borda sutil) acima do título
- H2 grande `text-4xl md:text-6xl font-bold tracking-tight`
- Subtítulo cinza `text-lg max-w-2xl`
- Cards com `bg-card border border-border rounded-2xl p-8`, hover sobe `-translate-y-1` com `border-white/30`
- Ícones em branco/cinza (sem cor)
- Remover gradientes coloridos, glows azuis, efeitos neon green/blue

### Botões (`button.tsx`)
- `default`: `bg-white text-black hover:bg-white/90 rounded-full px-8` (pill)
- `outline`: `border border-white/20 text-white hover:bg-white/5 rounded-full`
- `hero3d`: simplificar para pill branco grande
- Manter classe `btn-rewind` mas trocar glow para branco

### Backgrounds animados
- `StarfieldBackground.tsx`: partículas brancas em vez de azuis
- `MatrixBackground.tsx`: caracteres em `rgba(255,255,255,0.15)`
- `ParticlesBackground.tsx`: pontos brancos translúcidos
- Remover gradientes coloridos de fundo do `Index.tsx` (`bg-primary/5`, `bg-accent/5` viram `bg-white/3`)

### Section dividers, separadores
Linhas sutis brancas a 10% de opacidade, sem cor.

## 4. Animações (estilo Ironpay — discretas)

- Fade-up nas seções ao entrar na viewport (Framer Motion, `y: 20 → 0`, `opacity: 0 → 1`, 0.6s ease-out)
- Marquee scroll contínuo
- Cards: lift sutil no hover (`y: -4`)
- Hero: stagger das palavras com delay curto
- Remover: glitch, neon, scan-line dramáticos. Manter apenas versões suaves.
- Reduzir `text-glow`, `neon-line`, `electric-border` para variantes brancas discretas

## 5. Componentes que NÃO mudam de comportamento
- `Team`, `Testimonials`, `Portfolio`, `FAQ`, `Footer`, `WhatsAppButton`, `BottomNav`: só recebem nova paleta e fonte automaticamente via tokens.
- Rotas, dados (`servicesData.ts`), integrações WhatsApp, conteúdo textual: intocados.

## 6. Memória

Atualizar `mem://index.md` e `mem://style/color-palette`:
- Nova paleta preto/branco puro, sem azul, sem laranja
- Fonte única Manrope
- Estilo Ironpay (minimalista, pill buttons, marquee)
- Marcar azul/verde/laranja como removidos — não reintroduzir

## 7. Verificação

```
bun run build
rg -n 'blue-|217 91%|#3B82F6|text-orange|green-|145 80%' src/
```
Deve retornar zero matches. Inspecionar Hero, Services, Features, CTA final, Footer visualmente.

## Arquivos afetados

- `src/index.css` (paleta + utilitários)
- `src/main.tsx` (import Manrope)
- `tailwind.config.ts` (fontFamily)
- `src/components/ui/button.tsx` (variantes pill brancas)
- `src/components/Hero.tsx` (reescrito — grid 2 col)
- `src/components/TopMarquee.tsx` (novo)
- `src/pages/Index.tsx` (adicionar TopMarquee, remover gradientes coloridos)
- `src/components/{Services,Features,WhatYouGet,Mechanism,Transformation,Objections,Guarantee,Presence,Stats,PainPoints,Story,MiniCTA,FinalCTA,Team,Testimonials,FAQ,SectionDivider,Footer,BottomNav,SpotlightCard,PortfolioCard3D}.tsx` (limpeza de cores hardcoded)
- `src/components/{StarfieldBackground,MatrixBackground,ParticlesBackground}.tsx` (partículas brancas)
- `src/pages/{Portfolio,ServicePage}.tsx` (limpeza de cores)
- `mem://index.md`, `mem://style/color-palette`

## Fora de escopo
- Conteúdo de copy, estrutura de rotas, dados de serviços, backend, novas features, foto da equipe (Paulo/Erick/Felipe/Fida ficam como estão).
