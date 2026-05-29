import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Sparkles } from "lucide-react";

const niches = [
  "Clínicas estéticas",
  "Restaurantes",
  "Imobiliárias",
  "Eventos",
  "Academias",
  "Lojas locais",
  "Marcas de cosméticos",
  "Infoprodutores",
  "Prestadores de serviço",
  "Empresas que anunciam no Meta Ads",
];

export function NichesSection() {
  const ref = useScrollAnimation();

  return (
    <section ref={ref} className="relative py-24 lg:py-32 noise-bg">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 data-animate className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Para negócios que precisam aparecer com consistência.
          </h2>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {niches.map((niche, i) => (
            <span
              key={niche}
              data-animate
              data-delay={0.03 * (i + 1)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:border-accent/30 transition-colors"
            >
              <Sparkles size={14} className="text-accent" />
              {niche}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
