import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { AlertTriangle, Clock, Users, Zap, BarChart3 } from "lucide-react";

const problems = [
  {
    icon: Clock,
    title: "Falta de constância",
    desc: "Publicações esporádicas sem ritmo definido afetam o algoritmo e a percepção da marca.",
  },
  {
    icon: BarChart3,
    title: "Baixo volume de criativos",
    desc: "Poucas peças limitam os testes de campanha e reduzem as chances de escalar resultados.",
  },
  {
    icon: Users,
    title: "Dependência de editor e designer",
    desc: "Operação travada em pessoas específicas, com gargalos em férias, doenças ou sobrecarga.",
  },
  {
    icon: Zap,
    title: "Demora para transformar oferta em mídia",
    desc: "Oportunidades comerciais se perdem no tempo entre a ideia e a peça publicada.",
  },
  {
    icon: AlertTriangle,
    title: "Poucas variações para anúncios",
    desc: "Meta Ads exige testes. Sem variações criativas, o custo por resultado sobe.",
  },
];

export function ProblemSection() {
  const ref = useScrollAnimation();

  return (
    <section ref={ref} className="relative py-24 lg:py-32 noise-bg">
      {/* Morphing gradient background */}
      <div className="morphing-gradient-container opacity-[0.05]">
        <div className="morphing-blob morphing-blob-purple" />
        <div className="morphing-blob morphing-blob-blue" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            data-animate
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground"
          >
            Produzir conteúdo toda semana não deveria travar sua operação.
          </h2>
          <p data-animate data-delay="0.1" className="mt-4 text-muted-foreground text-lg leading-relaxed">
            A maioria das empresas depende de processos lentos, excesso de troca
            de mensagens, briefing incompleto, designers sobrecarregados e baixa
            constância. O resultado é previsível: pouco volume, pouca variação e
            poucas peças testadas.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {problems.map((item, i) => (
            <div
              key={item.title}
              data-animate
              data-delay={0.05 * (i + 1)}
              className="group rounded-2xl border border-border bg-card/60 p-5 hover-lift"
            >
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                <item.icon size={18} className="text-muted-foreground group-hover:text-accent transition-colors" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
