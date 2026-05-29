import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Upload, FileText, Palette, Rocket } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Envio dos materiais",
    desc: "O cliente envia fotos, vídeos, logo, referências e objetivo da campanha.",
  },
  {
    icon: FileText,
    title: "Organização do briefing",
    desc: "Estruturamos a direção criativa, formato e caminho visual da peça.",
  },
  {
    icon: Palette,
    title: "Produção dos criativos",
    desc: "Geramos carrosséis, vídeos, locuções, copies e variações comerciais.",
  },
  {
    icon: Rocket,
    title: "Entrega final",
    desc: "Arquivos organizados e preparados para publicação, tráfego ou aprovação.",
  },
];

export function SolutionSection() {
  const ref = useScrollAnimation();

  return (
    <section ref={ref} id="processo" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            data-animate
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground"
          >
            Uma esteira de criação para transformar materiais brutos em mídia
            comercial.
          </h2>
          <p data-animate data-delay="0.1" className="mt-4 text-muted-foreground text-lg leading-relaxed">
            A Vision Studio organiza a produção de criativos em um processo
            recorrente. O cliente envia assets, referências e objetivos. A
            operação transforma esse material em peças prontas para publicação,
            campanhas e testes comerciais.
          </p>
        </div>

        <div className="mt-16 relative">
          {/* Connecting line */}
          <div className="absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent hidden lg:block" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, i) => (
              <div
                key={step.title}
                data-animate
                data-delay={0.1 * (i + 1)}
                className="relative"
              >
                <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                  <div className="relative mb-5">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                      <step.icon size={20} />
                    </div>
                    <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
