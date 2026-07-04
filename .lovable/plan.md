# Ajustes no site com base na análise UXScan (score 79/100)

## Diagnóstico do relatório

**Notas:** Design 82 · Copy 82 · **Persuasão 71** (ponto fraco).

**O que já funciona (manter):**
- Proposta de valor clara com prazo específico ("sistema em 30 dias")
- Design escuro premium + dourado
- Foco central na conversão

**Problemas priorizados pelo UXScan:**

| # | Prioridade | Problema | Categoria |
|---|---|---|---|
| 1 | Crítico | Ausência de prova social no hero (logos, depoimentos, números) | Psychology |
| 2 | Alto | Conflito de identidade: logo diz "Soluções de publicidade" mas headline vende "sistemas" | Branding |
| 3 | Alto | Falta de prova de autoridade (nº de projetos, anos, cases citados) | Copy |
| 4 | Alto | Dualidade de oferta (dev + vídeo/locução) dilui foco de especialista | Copy/positioning |
| 5 | Médio | Sem urgência/escassez genuína (vagas por mês, prazo real) | Psychology |
| 6 | Médio | Lista de 10 serviços logo no hero dilui a mensagem principal | Copy |
| 7 | Médio | Bottom-nav no desktop quebra convenção de navegação | UX |

---

## Correções a aplicar

### 1. Prova social no hero (crítico)
Adicionar, logo abaixo do bloco de estatísticas (100+ projetos / 50+ clientes), uma faixa com:
- 3–5 avatares reais de clientes + estrelas ⭐⭐⭐⭐⭐ + linha "Mais de 50 empresas já confiam"
- 1 depoimento curto rotativo (2 linhas) com nome + cargo/empresa
- Chip "Últimos 3 sistemas entregues" com nomes/links pros cases do Portfolio
Reuso do componente `SpotlightCard`/`Testimonials` já existente, apenas puxando um resumo pra dentro do Hero.

### 2. Resolver conflito de identidade do logo/subheadline
Trocar o eyebrow atual `"Transformamos Ideias em Sistemas"` de acordo com o posicionamento primário. Como o headline vende sistemas, o subtítulo do logo (`alt` e microcopy) passa a ser **"Sistemas sob medida com IA"** em vez de "Soluções de publicidade com IA". Vídeo/locução vira serviço secundário, não parte da identidade.

### 3. Prova de autoridade no headline
Adicionar linha discreta de credenciais logo abaixo do hero, no formato spec-sheet mono:
`"6 anos entregando · 100+ sistemas em produção · NPS 4.9/5"` (números reais que você confirma).

### 4. Reordenar a lista de serviços do parágrafo do hero
Hoje lista 10 itens misturando SaaS, vídeo e locução. Reduzir para **6 focados em software** (SaaS, sites, landing pages, apps, marketplace, dashboards). Vídeo/locução/chatbot ficam pra seção Services mais abaixo, com um selo "Extras" — sinaliza especialização sem esconder capacidade.

### 5. Urgência real (não fake)
Adicionar chip acima do CTA principal:
`"🟢 3 vagas abertas para julho · resposta em até 2h"`
Componente novo `HeroSlotsPill` que lê um número fixo (você atualiza manualmente) — nada de countdown falso.

### 6. Bottom-nav só no mobile
Ajustar `BottomNav` para renderizar apenas em telas < md (`hidden md:hidden`). No desktop volta a navegação por âncoras no topo (já existe via `NavLink`), respeitando convenção.

### 7. Mini-ajuste de copy
Trocar CTA secundário `"Ver nossos serviços"` por `"Ver 3 cases entregues"` (leva a `/portfolio`) — foco em prova em vez de catálogo.

---

## Arquivos que serão editados

- `src/components/Hero.tsx` — eyebrow, lista de serviços encurtada, prova social inline, chip de vagas, CTA secundário
- `src/components/BottomNav.tsx` — esconder em desktop
- `src/assets/krya-logo.png` **não muda**; apenas o `alt` e microcopy ao redor
- (novo) `src/components/HeroSocialProof.tsx` — faixa compacta de prova social pro hero
- (novo) `src/components/HeroSlotsPill.tsx` — chip de vagas do mês

## O que NÃO muda
- Oscilação de cor no scroll (implementada no turno anterior)
- Fundo preto absoluto
- Tipografia, animações e layout geral do site
- Portfolio, Services, Team, FAQ (fora do escopo desta rodada)
