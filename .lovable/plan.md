

## Plan: Otimização de Conversão -- Corrigir Erros que Matam Vendas

### Diagnóstico

A auditoria de conversão identificou 3 problemas principais: promessa genérica no Hero, CTAs fracos sem reforço de benefício, e prova social sem resultados numéricos concretos. A garantia também é vaga.

### Correções Planejadas

**1. Hero -- Promessa específica com resultado mensurável**

Substituir headline atual ("Pare de depender de freelancers / A KRYA constrói tudo / que seu negócio precisa") por uma promessa com resultado e prazo:
- Linha 1 (tachada): "Pare de depender de freelancers."  (manter)
- Linha 2: "Seu sistema pronto em até 30 dias" (resultado + prazo)
- Linha 3: "sem dor de cabeça, sem surpresas." (objeção eliminada)

Adicionar microcopy de segurança abaixo do CTA principal: "✓ Sem compromisso · ✓ Resposta em até 2h · ✓ Orçamento gratuito"

**2. CTAs com alta intenção de ação**

- Hero CTA principal: "⚡ Quero transformar minha ideia em lucro" → "⚡ Sim, quero começar agora" + microcopy abaixo: "Fale com um especialista no WhatsApp — sem compromisso"
- Hero CTA secundário: manter "Ver nossos serviços"
- FinalCTA: "Falar Conosco" → "Sim, quero meu projeto agora" + microcopy: "Resposta em até 2 horas · Orçamento gratuito"
- Adicionar CTA intermediário após a seção Testimonials (mini-CTA banner)

**3. Prova social com resultados numéricos (antes/depois)**

Atualizar os 3 depoimentos para incluir contexto + resultado mensurável:
- Marcos L.: "Vendeu R$47k em 10 dias após a entrega (antes: R$3k/mês)"
- Ana Ribeiro: "Triplicou o número de alunos em 60 dias com o novo site"
- Daniel M.: "App lançado em 21 dias, 500+ downloads no primeiro mês"

**4. Garantia forte e específica**

Substituir o texto vago por garantia com compromisso real:
- "Garantia de satisfação: revisões ilimitadas até aprovação final. Se não ficar 100% satisfeito com a entrega, ajustamos sem custo adicional até você aprovar."
- Adicionar bullet points: "✓ Revisões ilimitadas · ✓ Suporte pós-entrega · ✓ Prazo garantido em contrato"

**5. Mini-CTA Banner entre seções**

Criar um componente `MiniCTA` (banner horizontal compacto) para inserir após Testimonials e após Features, quebrando a monotonia e criando mais pontos de conversão ao longo da página.

### Arquivos a modificar

- `src/components/Hero.tsx` -- headline, CTA text, microcopy
- `src/components/FinalCTA.tsx` -- CTA text, microcopy
- `src/components/Testimonials.tsx` -- resultados numéricos nos depoimentos
- `src/components/Guarantee.tsx` -- garantia específica com bullet points
- **Criar** `src/components/MiniCTA.tsx` -- banner CTA intermediário
- `src/pages/Index.tsx` -- inserir MiniCTA após Testimonials e Features

