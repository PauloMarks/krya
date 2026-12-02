import { useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";

const ease = [0.16, 1, 0.3, 1] as const;

const Words = ({ text, className = "" }: { text: string; className?: string }) => (
  <span className={className}>
    {text.split(" ").map((w, i) => (
      <motion.span
        key={i}
        className="inline-block mr-[0.25em]"
        initial={{ opacity: 0, y: "0.6em" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, delay: i * 0.05, ease }}
      >
        {w}
      </motion.span>
    ))}
  </span>
);

const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay, ease }}
  >
    {children}
  </motion.div>
);

const TICKETS = "#ingressos";

const lineup = [
  { day: "Sexta · 17 Jul", names: ["Alok", "Pedro Sampaio", "Duda Beat", "Gloria Groove"] },
  { day: "Sábado · 18 Jul", names: ["Jorge & Mateus", "Ludmilla", "Matuê", "Vintage Culture"] },
  { day: "Domingo · 19 Jul", names: ["Ana Castela", "Marina Sena", "BaianaSystem", "Liniker"] },
];

const features = [
  { t: "3 palcos, 36 horas de som.", d: "Palco Cerrado, Arena Eletrônica e Tenda Raiz tocando sem pausa do pôr do sol ao amanhecer." },
  { t: "Gastronomia goiana de verdade.", d: "Pamonha, pequi, empadão e drinks autorais em mais de 40 operações." },
  { t: "Entrada rápida, cashless.", d: "Pulseira com saldo recarregável pelo celular. Sem fila, sem dinheiro." },
  { t: "Segurança e acolhimento.", d: "Brigada, pontos de hidratação gratuitos e equipe de apoio em todo o espaço." },
];

const tickets = [
  { n: "Pista · 1 dia", p: "R$ 180", f: ["Acesso a 3 palcos", "Área de alimentação"] },
  { n: "Passaporte 3 dias", p: "R$ 420", f: ["Todos os dias", "Entrada expressa", "Copo oficial"], hot: true },
  { n: "Camarote Cerrado", p: "R$ 890", f: ["Open bar premium", "Vista do palco principal", "Banheiros exclusivos"] },
];

const faq = [
  ["Qual a idade mínima?", "Entrada a partir de 16 anos acompanhados; 18 anos para o camarote."],
  ["Posso sair e voltar?", "Sim, uma reentrada por dia com a pulseira validada."],
  ["Tem estacionamento?", "Sim, com vagas antecipadas na compra e transfer gratuito do centro."],
  ["Meia-entrada?", "Sim, conforme a lei, para estudantes, PcD e maiores de 60 anos."],
];

const Bars = () => (
  <div className="gf-bars" aria-hidden>
    {Array.from({ length: 28 }).map((_, i) => (
      <span key={i} style={{ animationDelay: `${(i * 137) % 1200}ms`, height: `${20 + ((i * 53) % 70)}%` }} />
    ))}
  </div>
);

export default function GoinaFest() {
  const { scrollYProgress } = useScroll();
  const lift = useTransform(scrollYProgress, [0, 0.25], [0, -120]);

  useEffect(() => {
    document.title = "Goina Fest 2026 · Festival de música em Goiânia";
  }, []);

  return (
    <div className="goina min-h-screen overflow-x-hidden">
      <a href="#conteudo" className="sr-only focus:not-sr-only">Pular para o conteúdo</a>
      <div className="gf-topbar">
        <a href={TICKETS}>Lote promocional acaba em breve — garanta seu passaporte ›</a>
      </div>

      <header className="gf-nav">
        <a href="#inicio" className="gf-logo">▲ goina<span>fest</span></a>
        <nav aria-label="Seções" className="hidden md:flex gap-7">
          {[["Início", "#inicio"], ["Line-up", "#lineup"], ["Experiência", "#experiencia"], ["Ingressos", "#ingressos"], ["FAQ", "#faq"]].map(([l, h]) => (
            <a key={h} href={h}>{l}</a>
          ))}
        </nav>
        <a href={TICKETS} className="gf-btn gf-btn-sm">Comprar</a>
      </header>

      <main id="conteudo">
        <section id="inicio" className="gf-hero">
          <svg className="gf-lines" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden>
            {Array.from({ length: 22 }).map((_, i) => (
              <path key={i} d={`M0 ${560 - i * 4} C 300 ${200 + i * 18}, 700 ${720 - i * 10}, 1200 ${300 - i * 9}`} />
            ))}
            <path className="gf-curve" d="M0 640 C 400 560, 800 420, 1200 300 L1200 700 L0 700 Z" />
          </svg>
          <Bars />
          <motion.div style={{ y: lift }} className="relative z-[2] mx-auto max-w-4xl px-5 text-center">
            <Reveal><span className="gf-badge"><i /> +60.000 pessoas em 2025 <b>17–19 JUL</b></span></Reveal>
            <h1 className="gf-h1">
              <Words text="O maior festival" /><br />
              <span className="gf-mark"><Words text="do coração do Brasil" /></span>
            </h1>
            <Reveal delay={0.3}><p className="gf-sub">Três dias, três palcos e o melhor do pop, sertanejo e eletrônico no Parque Agropecuário de Goiânia.</p></Reveal>
            <Reveal delay={0.45} className="mt-9 flex flex-wrap justify-center gap-4">
              <a href={TICKETS} className="gf-btn">Garantir ingresso <span aria-hidden>↗</span></a>
              <a href="#lineup" className="gf-btn gf-btn-ghost">Ver line-up</a>
            </Reveal>
          </motion.div>
        </section>

        <section id="experiencia" className="gf-sec">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <Reveal key={f.t} delay={i * 0.08} className="gf-card">
                <span className="gf-num">0{i + 1}</span>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="lineup" className="gf-sec">
          <h2 className="gf-h2"><Words text="Um line-up feito para" /> <span className="gf-accent"><Words text="cantar junto do início ao fim" /></span></h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {lineup.map((d, i) => (
              <Reveal key={d.day} delay={i * 0.1} className="gf-card gf-day">
                <span className="gf-tag">{d.day}</span>
                <ul>{d.names.map((n) => <li key={n}>{n}</li>)}</ul>
              </Reveal>
            ))}
          </div>
          <div className="gf-marquee mt-14" aria-hidden>
            <div>{[...lineup, ...lineup].flatMap((d) => d.names).map((n, i) => <span key={i}>{n} ✦</span>)}</div>
          </div>
        </section>

        <section id="ingressos" className="gf-sec">
          <h2 className="gf-h2 text-center"><Words text="Escolha seu" /> <span className="gf-accent"><Words text="acesso" /></span></h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {tickets.map((t, i) => (
              <Reveal key={t.n} delay={i * 0.1} className={`gf-card gf-ticket ${t.hot ? "gf-hot" : ""}`}>
                {t.hot && <span className="gf-tag">Mais vendido</span>}
                <h3>{t.n}</h3>
                <p className="gf-price">{t.p}</p>
                <ul>{t.f.map((x) => <li key={x}>✓ {x}</li>)}</ul>
                <a href={TICKETS} className={`gf-btn w-full justify-center ${t.hot ? "" : "gf-btn-ghost"}`}>Comprar</a>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="faq" className="gf-sec max-w-3xl">
          <h2 className="gf-h2"><Words text="Perguntas frequentes" /></h2>
          <div className="mt-10 space-y-3">
            {faq.map(([q, a]) => (
              <details key={q} className="gf-card gf-faq">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="gf-sec">
          <Reveal className="gf-cta">
            <h2 className="gf-h2"><Words text="Goiânia vai tremer." /> <span className="gf-accent"><Words text="Você vai estar lá?" /></span></h2>
            <a href={TICKETS} className="gf-btn mt-8">Garantir meu passaporte ↗</a>
          </Reveal>
        </section>
      </main>

      <footer className="gf-foot">
        <span>© 2026 Goina Fest</span>
        <Link to="/">Site feito pela KRYA</Link>
      </footer>
    </div>
  );
}
