

## Plan: Upgrade Visual -- Layout Espetacular com Efeitos e Transições

### Diagnóstico Atual

O site já possui uma base sólida de animações (scroll-reveal, framer-motion, efeitos neon, starfield, cometas, matrix). Porém, após análise completa de todas as seções, identifiquei oportunidades concretas para elevar o visual a um nível espetacular:

### Melhorias Planejadas

**1. Transições entre seções -- Separadores visuais dinâmicos**
- Substituir as `neon-line-animated` repetitivas por separadores SVG ondulados/angulares com gradiente animado
- Adicionar um componente `SectionDivider` reutilizável com variações (wave, angle, circuit) que cria transições fluidas entre seções, eliminando a sensação de "blocos empilhados"

**2. Hero -- Upgrade visual de impacto**
- Adicionar efeito de partículas flutuantes ao redor do logo (micro-dots verdes e laranjas com movimento orbital)
- Melhorar o badge "Transformamos Ideias em Sistemas" com efeito de borda animada tipo "typing border"
- Adicionar um efeito de "glowing pulse ring" atrás do logo que expande e desaparece periodicamente

**3. Cards com efeito de luz que segue o mouse (Spotlight Effect)**
- Criar um componente `SpotlightCard` que aplica um gradiente radial transparente que acompanha o cursor sobre cards (PainPoints, Features, Objections, WhatYouGet)
- Efeito sutil, apenas em hover, usando CSS `radial-gradient` posicionado via `onMouseMove`

**4. Seção de Transformação -- Upgrade visual dramático**
- Adicionar uma animação de "energia fluindo" do card vermelho (Sem KRYA) para o card verde (Com KRYA) -- uma linha de partículas que cruza de um lado ao outro
- Efeito de "reveal progressivo" nos itens do lado verde, como se a energia os ativasse

**5. Stats -- Efeito de barra de progresso circular**
- Adicionar anéis SVG animados ao redor de cada número estatístico que preenchem conforme o contador sobe
- Efeito visual tipo "gauge" futurista com brilho neon

**6. Testimonials -- Efeito de card flutuante 3D (tilt)**
- Adicionar efeito de perspectiva 3D nos cards de depoimento que reage ao movimento do mouse (tilt suave)
- Brilho na borda que acompanha a direção do tilt

**7. FinalCTA -- Upgrade épico**
- Adicionar "raios de luz" animados irradiando do botão principal
- Efeito de ondas de energia pulsante expandindo do centro
- Texto com efeito de "reveal" letra por letra ao entrar na viewport

**8. Micro-interações globais**
- Efeito de "magnetic hover" nos botões CTA -- o botão se move sutilmente na direção do cursor antes do clique
- Adicionar `cursor: pointer` customizado com um círculo neon que segue o mouse (apenas desktop)

### Considerações de Performance
- Todos os efeitos de mouse tracking usarão `requestAnimationFrame` e `will-change: transform`
- Efeitos de partículas limitados a desktop (desativados em mobile via `useIsMobile`)
- CSS-first sempre que possível, JS apenas quando necessário

### Arquivos a criar/modificar
- **Criar** `src/components/SectionDivider.tsx` -- separadores visuais entre seções
- **Criar** `src/components/SpotlightCard.tsx` -- card com efeito spotlight
- **Criar** `src/components/TiltCard.tsx` -- card com efeito 3D tilt
- **Criar** `src/components/MagneticButton.tsx` -- botão com efeito magnético
- **Modificar** `src/pages/Index.tsx` -- adicionar dividers entre seções
- **Modificar** `src/components/Hero.tsx` -- pulse ring, partículas orbitais
- **Modificar** `src/components/PainPoints.tsx` -- usar SpotlightCard
- **Modificar** `src/components/Transformation.tsx` -- energia fluindo
- **Modificar** `src/components/Stats.tsx` -- anéis SVG animados
- **Modificar** `src/components/Testimonials.tsx` -- usar TiltCard
- **Modificar** `src/components/FinalCTA.tsx` -- raios de luz e ondas
- **Modificar** `src/components/Features.tsx` -- usar SpotlightCard
- **Modificar** `src/components/Objections.tsx` -- usar SpotlightCard
- **Modificar** `src/index.css` -- novas keyframes e classes utilitárias

