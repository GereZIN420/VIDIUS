import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Start",
    description: "Indicado para empresas que querem iniciar produção recorrente.",
    features: [
      "8 carrosséis/mês",
      "4 vídeos curtos/mês",
      "1 rodada de ajuste",
      "Entrega organizada",
    ],
    cta: "Solicitar proposta",
    highlighted: false,
  },
  {
    name: "Growth",
    description: "Mais recomendado para empresas em crescimento.",
    features: [
      "12 carrosséis/mês",
      "8 vídeos curtos/mês",
      "Copies para posts",
      "Criativos para anúncios",
      "2 rodadas de ajuste",
      "Publicação opcional",
    ],
    cta: "Solicitar diagnóstico",
    highlighted: true,
    badge: "Mais recomendado",
  },
  {
    name: "Performance",
    description: "Para empresas com maior volume de campanhas.",
    features: [
      "20+ criativos/mês",
      "12+ vídeos curtos/mês",
      "Variações para tráfego",
      "Calendário mensal",
      "Análise dos melhores criativos",
      "Processo prioritário",
    ],
    cta: "Falar com a Vidius Studio",
    highlighted: false,
  },
];

export function PlansSection({ onDiagnosis }: { onDiagnosis: () => void }) {
  const ref = useScrollAnimation();

  return (
    <section ref={ref} id="planos" className="relative py-24 lg:py-32 overflow-hidden blob-bg">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 data-animate className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Planos
          </h2>
          <p data-animate data-delay="0.1" className="mt-3 text-muted-foreground">
            Escolha o ritmo de produção ideal para sua operação. Todos incluem diagnóstico inicial.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              data-animate
              data-delay={0.1 * (i + 1)}
              className={`relative rounded-2xl border p-6 lg:p-7 flex flex-col ${
                plan.highlighted
                  ? "border-accent bg-card/80 shadow-lg glow-accent"
                  : "border-border bg-card/60"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center rounded-full bg-accent px-3 py-0.5 text-[10px] font-semibold text-accent-foreground">
                  {plan.badge}
                </span>
              )}

              <div className="mb-5">
                <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                    <span className="text-sm text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={onDiagnosis}
                className={`w-full mt-6 ${
                  plan.highlighted ? "" : "variant-outline"
                }`}
                variant={plan.highlighted ? "default" : "outline"}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
