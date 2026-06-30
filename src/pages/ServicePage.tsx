import { useParams, Link } from "react-router-dom";
import { servicesData } from "@/data/servicesData";
import { motion } from "framer-motion";
import RayBorder from "@/components/ui/ray-border";
import {
  ArrowLeft,
  Check,
  Clock,
  DollarSign,
  Shield,
  Star,
  TrendingUp,
  Users,
  Package,
  Quote,
  MessageCircle,
  Crown,
  ArrowRight,
  Send,
} from "lucide-react";
import { useState, useEffect } from "react";
import kryaLogo from "@/assets/krya-logo.png";
import WhatsAppButton from "@/components/WhatsAppButton";
import BottomNav from "@/components/BottomNav";

const ServicePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = servicesData.find((s) => s.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Serviço não encontrado</h1>
          <Link to="/" className="text-primary hover:underline">Voltar ao início</Link>
        </div>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <main className="min-h-screen bg-background pb-16">
      {/* Hero */}
      <section className="relative py-12 sm:py-20 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(hsl(152_76%_50%/0.02)_1px,transparent_1px),linear-gradient(90deg,hsl(152_76%_50%/0.02)_1px,transparent_1px)] bg-[size:32px_32px]" />
        <div className="section-container relative z-10">
          <Link
            to="/#servicos"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar aos serviços
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center">
              <Icon className="w-6 h-6 text-primary" />
            </div>
            <motion.img src={kryaLogo} alt="KRYA" className="h-8 w-auto opacity-50" />
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            {service.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl sm:text-2xl text-primary font-medium mb-4 max-w-2xl"
          >
            {service.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-2xl"
          >
            {service.benefit}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 mt-8"
          >
            <a
              href="#orcamento"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-heading font-bold text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
            >
              <Send className="w-4 h-4" />
              Solicitar Orçamento
            </a>
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-card/50 border border-border">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Prazo: <strong className="text-foreground">{service.deadline}</strong></span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Audience & Results */}
      <section className="py-12 sm:py-16">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-card/50 border border-border p-6 sm:p-8"
            >
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-primary" />
                <h2 className="font-heading text-lg font-bold text-foreground">Para Quem É</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">{service.audience}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-card/50 border border-border p-6 sm:p-8"
            >
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-primary" />
                <h2 className="font-heading text-lg font-bold text-foreground">Resultados Comprovados</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">{service.results}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-12 sm:py-16 bg-card/30">
        <div className="section-container">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <Package className="w-4 h-4 text-primary" />
              <span className="text-primary text-xs font-semibold uppercase tracking-wider">O Que Você Recebe</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">3 Módulos de Entrega</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.modules.map((mod, i) => (
              <motion.div
                key={mod.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl bg-card/60 border border-border p-6 group hover:border-primary/40 transition-colors relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-full bg-primary/15 text-primary text-sm font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <h3 className="font-heading text-base font-bold text-foreground">{mod.title}</h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{mod.scope}</p>
                <div className="border-t border-border/50 pt-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary/70 block mb-2">Entregáveis:</span>
                  <div className="space-y-2">
                    {mod.deliverables.map((d, di) => (
                      <div key={di} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="text-muted-foreground text-sm">{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case de Sucesso */}
      <section className="py-12 sm:py-16">
        <div className="section-container">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <Star className="w-4 h-4 text-primary" />
              <span className="text-primary text-xs font-semibold uppercase tracking-wider">Caso de Sucesso</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">Resultado Real de Quem Contratou</h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 p-6 sm:p-10 relative overflow-hidden"
          >
            <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/10" />
            
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              ))}
            </div>
            
            <p className="text-foreground text-lg sm:text-xl leading-relaxed italic mb-6">
              "{service.testimonial.text}"
            </p>

            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={service.testimonial.photo}
                  alt={service.testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-primary/30"
                  loading="lazy"
                  width={56}
                  height={56}
                />
                <div>
                  <p className="text-foreground font-heading font-bold">{service.testimonial.name}</p>
                  <p className="text-muted-foreground text-sm">{service.testimonial.role}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/15 text-primary text-sm font-bold">
                <TrendingUp className="w-4 h-4" />
                {service.testimonial.result}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ROI + Guarantee */}
      <section className="py-12 sm:py-16 bg-card/30">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-card/50 border border-border p-6"
            >
              <Clock className="w-6 h-6 text-primary mb-3" />
              <h3 className="font-heading font-bold text-foreground mb-2">Prazo de Entrega</h3>
              <p className="text-primary font-bold text-lg">{service.deadline}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl bg-card/50 border border-border p-6"
            >
              <DollarSign className="w-6 h-6 text-primary mb-3" />
              <h3 className="font-heading font-bold text-foreground mb-2">Retorno do Investimento</h3>
              <p className="text-primary font-bold text-lg mb-2">{service.roiMetric}</p>
              <p className="text-muted-foreground text-sm">{service.roiJustification}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl bg-card/50 border border-border p-6"
            >
              <Shield className="w-6 h-6 text-primary mb-3" />
              <h3 className="font-heading font-bold text-foreground mb-2">Garantia</h3>
              <p className="text-muted-foreground">{service.guarantee}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-12 sm:py-16">
        <div className="section-container">
          <div className="text-center mb-10">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">Escolha Seu Plano</h2>
            <p className="text-muted-foreground mt-2">Pagamento único. Sem mensalidade. Sem surpresas.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {service.plans.map((plan) => {
              const whatsappMsg = encodeURIComponent(
                `Olá! Quero contratar o serviço "${service.name}" - Plano ${plan.name} (${plan.price}). Vamos conversar?`
              );
              return (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4 }}
                  className={`relative rounded-2xl border px-6 pb-6 pt-14 sm:px-8 sm:pb-8 sm:pt-16 transition-all flex flex-col ${
                    plan.popular
                      ? "bg-card/80 border-primary/50 shadow-lg shadow-primary/10"
                      : "bg-card/40 border-border"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 w-[calc(100%-2rem)] flex justify-center pointer-events-none">
                      <span className="inline-flex min-h-8 max-w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-center text-[10px] sm:text-[11px] leading-none font-semibold uppercase tracking-[0.14em] text-primary-foreground shadow-lg shadow-primary/25">
                        <Crown className="w-3 h-3 shrink-0" />
                        Recomendado
                      </span>
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className="font-heading text-lg font-bold text-foreground uppercase tracking-wide">{plan.name}</h3>
                    <p className="font-heading text-3xl sm:text-4xl font-bold text-primary mt-2">{plan.price}</p>
                    <p className="text-muted-foreground text-xs mt-1">pagamento único</p>
                  </div>

                  <div className="space-y-3 flex-1 mb-8">
                    {plan.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span className="text-muted-foreground text-sm">{f}</span>
                      </div>
                    ))}
                  </div>

                  <RayBorder rounded="rounded-xl">
                    <a
                      href={`https://wa.me/5561993086986?text=${whatsappMsg}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex items-center justify-center gap-2 w-full py-4 rounded-xl font-heading font-bold text-sm uppercase tracking-wider transition-all ${
                        plan.popular
                          ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
                          : "bg-card border-0 text-primary hover:bg-primary/10"
                      }`}
                    >
                      <MessageCircle className="w-4 h-4" />
                      Contratar Agora
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </RayBorder>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section id="orcamento" className="py-12 sm:py-16 bg-card/30">
        <div className="section-container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4">
                <Send className="w-4 h-4 text-primary" />
                <span className="text-primary text-xs font-semibold uppercase tracking-wider">Orçamento Grátis</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
                Solicite um Orçamento para {service.name}
              </h2>
              <p className="text-muted-foreground mt-2">Preencha o formulário e receba uma proposta personalizada via WhatsApp.</p>
            </div>

            <QuoteForm serviceName={service.name} />
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-12 sm:py-16">
        <div className="section-container">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground text-center mb-8">Outros Serviços</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {servicesData
              .filter((s) => s.slug !== slug)
              .map((s) => {
                const SIcon = s.icon;
                return (
                  <Link
                    key={s.slug}
                    to={`/servicos/${s.slug}`}
                    className="flex flex-col items-center gap-2 p-4 rounded-xl bg-card/50 border border-border hover:border-primary/40 transition-colors text-center group"
                  >
                    <SIcon className="w-5 h-5 text-primary" />
                    <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">{s.name}</span>
                  </Link>
                );
              })}
          </div>
        </div>
      </section>

      <WhatsAppButton />
      <BottomNav />
    </main>
  );
};

function QuoteForm({ serviceName }: { serviceName: string }) {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: "",
    segmento: "",
    investimento: "",
    mensagem: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `📋 *Solicitação de Orçamento — ${serviceName}*`,
      "",
      `👤 *Nome:* ${form.nome}`,
      `📧 *Email:* ${form.email}`,
      `📱 *Telefone:* ${form.telefone}`,
      `🏢 *Segmento:* ${form.segmento}`,
      `💰 *Investimento previsto:* ${form.investimento}`,
      "",
      `💬 *Detalhes:*`,
      form.mensagem,
    ].join("\n");

    window.open(
      `https://wa.me/5561993086986?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-sm";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Seu nome *"
          required
          value={form.nome}
          onChange={(e) => setForm({ ...form, nome: e.target.value })}
          className={inputClass}
        />
        <input
          type="email"
          placeholder="Seu email *"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className={inputClass}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="tel"
          placeholder="Telefone / WhatsApp *"
          required
          value={form.telefone}
          onChange={(e) => setForm({ ...form, telefone: e.target.value })}
          className={inputClass}
        />
        <input
          type="text"
          placeholder="Segmento da empresa"
          value={form.segmento}
          onChange={(e) => setForm({ ...form, segmento: e.target.value })}
          className={inputClass}
        />
      </div>
      <select
        value={form.investimento}
        onChange={(e) => setForm({ ...form, investimento: e.target.value })}
        className={inputClass}
      >
        <option value="">Investimento previsto para o projeto</option>
        <option value="Até R$ 500">Até R$ 500</option>
        <option value="R$ 500 a R$ 1.000">R$ 500 a R$ 1.000</option>
        <option value="R$ 1.000 a R$ 3.000">R$ 1.000 a R$ 3.000</option>
        <option value="R$ 3.000 a R$ 5.000">R$ 3.000 a R$ 5.000</option>
        <option value="Acima de R$ 5.000">Acima de R$ 5.000</option>
      </select>
      <textarea
        placeholder="Conte mais sobre seu projeto e necessidades..."
        rows={4}
        value={form.mensagem}
        onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
        className={inputClass + " resize-none"}
      />
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className="text-muted-foreground/60">{form.mensagem.length}/1000</span>
      </div>
      <RayBorder rounded="rounded-xl">
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-primary text-primary-foreground font-heading font-bold text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
        >
          <MessageCircle className="w-5 h-5" />
          Enviar via WhatsApp
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </RayBorder>
      <p className="text-xs text-center text-muted-foreground">
        Ao enviar, você será redirecionado para o WhatsApp com os dados preenchidos.
      </p>
    </form>
  );
}

export default ServicePage;
