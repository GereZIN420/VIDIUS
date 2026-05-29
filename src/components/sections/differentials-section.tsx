import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { RefreshCw, Workflow, Shield, FlaskConical, Eye, FolderKanban, UserCheck, Target } from "lucide-react";

const differentials = [
  { icon: RefreshCw, title: "Produção recorrente", desc: "Esteira mensal de criativos, sem interrupções." },
  { icon: Workflow, title: "Processo padronizado", desc: "Cada peça segue um fluxo claro, do briefing à entrega." },
  { icon: Shield, title: "Menos dependência operacional", desc: "Sua equipe foca no negócio. A Vision Studio cuida da mídia." },
  { icon: FlaskConical, title: "Criativos prontos para teste", desc: "Variações para campanhas A/B e escala de anúncios." },
  { icon: Eye, title: "Consistência visual de marca", desc: "Identidade preservada em todas as entregas." },
  { icon: FolderKanban, title: "Entrega organizada", desc: "Pasta compartilhada com arquivos nomeados e prontos." },
  { icon: UserCheck, title: "Revisão humana antes da entrega", desc: "Cada peça passa por controle de qualidade." },
  { icon: Target, title: "Ideal para anunciar com frequência", desc: "Volume e cadência para empresas que dependem de tráfego." },
];

export function DifferentialsSection() {
  const ref = useScrollAnimation();

  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden blob-bg">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 data-animate className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Mais velocidade, mais volume, mais controle.
          </h2>
          <p data-animate data-delay="0.1" className="mt-3 text-muted-foreground">
            A Vision Studio entrega o que equipes internais costumam demorar semanas para produzir.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {differentials.map((item, i) => (
            <div
              key={item.title}
              data-animate
              data-delay={0.05 * (i + 1)}
              className="group flex gap-4 rounded-2xl border border-border bg-card/60 p-5 hover-lift"
            >
              <div className="shrink-0">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                  <item.icon size={16} className="text-muted-foreground group-hover:text-accent transition-colors" />
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
