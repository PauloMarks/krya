const items = [
  "Sites Institucionais",
  "SaaS",
  "Landing Pages",
  "Aplicativos",
  "Chatbots",
  "Dashboards",
  "Vídeos",
  "Locução",
  "Marketplace",
  "Análise de Sistemas",
];

const TopMarquee = () => {
  const loop = [...items, ...items, ...items];
  return (
    <div
      className="relative z-30 w-full border-y border-white/10 bg-background/80 backdrop-blur-md overflow-hidden"
      aria-hidden="true"
    >
      <div className="flex whitespace-nowrap animate-marquee py-2.5">
        {loop.map((label, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-6 px-6 text-xs sm:text-sm font-medium text-white/70 tracking-tight"
          >
            {label}
            <span className="text-white/20">|</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default TopMarquee;
