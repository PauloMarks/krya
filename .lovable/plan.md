# Oscilação de cor primária no scroll (vermelho ↔ azul)

## Objetivo
Conforme o usuário rola a página, a cor primária do site (usada em títulos, botões, glows, pílulas, bordas, etc.) transita suavemente entre um **vermelho bonito** e um **azul bonito**, criando um efeito cinético e vivo ao longo da landing.

## Como vai funcionar

- A cor primária deixa de ser fixa e passa a ser controlada por uma variável CSS (`--primary`) atualizada em tempo real via JavaScript.
- Um componente global (`ScrollColorShift`) escuta o scroll da página e, com base na posição relativa (0% no topo → 100% no fim), interpola o HSL entre dois polos:
  - **Azul bonito**: `hsl(215 85% 62%)` (topo)
  - **Vermelho bonito**: `hsl(0 80% 60%)` (fim)
- A transição é contínua e senoidal (oscila): o hue vai do azul → roxo → vermelho → roxo → azul conforme desce, para não ficar só um gradiente linear chato.
- Como todos os componentes (Hero, Services, botões, glows, pílulas, MatrixBackground) já usam `hsl(var(--primary))` via design tokens, **todos reagem automaticamente** sem precisar editar cada arquivo.
- Também atualizo os tokens derivados que dependem da primária: `--accent`, `--ring`, `--glow-primary`, `--glow-intense`, `--sidebar-primary`.

## Detalhes técnicos

**Arquivos a criar:**
- `src/components/ScrollColorShift.tsx` — hook + componente sem UI que:
  - Faz `requestAnimationFrame` throttling no scroll
  - Calcula `progress = scrollY / (scrollHeight - innerHeight)`
  - Aplica oscilação suave: `hue = lerp(215, 360, easedProgress)` (215° azul → 360°/0° vermelho passando por magenta)
  - Escreve em `document.documentElement.style.setProperty('--primary', ...)` e nos tokens derivados
  - Respeita `prefers-reduced-motion` (mantém cor estática do CSS)
  - Só ativo na home (`/`) — páginas internas (Portfolio, ServicePage) mantêm cor fixa

**Arquivos a editar:**
- `src/pages/Index.tsx` — montar `<ScrollColorShift />` uma vez
- `src/index.css` — nenhuma mudança de token necessária; os valores atuais servem de fallback quando JS não roda

**O que NÃO muda:**
- Nenhum componente visual precisa ser editado individualmente
- Verde/dourado dos acentos secundários (orange-400, gold) ficam como estão
- Fundo preto absoluto permanece intacto
- Nenhuma alteração de layout, tipografia ou animações existentes

## Resultado visual
Ao abrir o site → tudo em azul luminoso. Rolando para PainPoints/Story → tons violeta/magenta. Chegando em FAQ/FinalCTA → vermelho quente. Subindo de volta, oscila no sentido inverso de forma fluida.
