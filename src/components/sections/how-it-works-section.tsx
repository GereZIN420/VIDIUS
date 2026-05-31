import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Upload, Lightbulb, Wand2, CheckCircle2 } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Upload,
    animationClass: "animate-motion-upload",
    title: "Você envia seus materiais",
    desc: "Fotos, vídeos, logo, referências, oferta e objetivo da campanha.",
  },
  {
    step: "02",
    icon: Lightbulb,
    animationClass: "animate-motion-bulb",
    title: "Nós estruturamos a direção criativa",
    desc: "Organizamos o briefing, definimos o formato e criamos o caminho visual da peça.",
  },
  {
    step: "03",
    icon: Wand2,
    animationClass: "animate-motion-wand",
    title: "Produzimos os criativos",
    desc: "Geramos carrosséis, vídeos, locuções, copies e variações comerciais.",
  },
  {
    step: "04",
    icon: CheckCircle2,
    animationClass: "animate-motion-check",
    title: "Você recebe pronto para uso",
    desc: "Arquivos organizados e preparados para publicação, tráfego pago ou aprovação interna.",
  },
];

export function HowItWorksSection() {
  const ref = useScrollAnimation();

  return (
    <section ref={ref} id="como-funciona" className="relative py-24 lg:py-32 noise-bg">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="text-center max-w-2xl mx-auto">
          <h2 data-animate className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Como funciona
          </h2>
          <p data-animate data-delay="0.1" className="mt-3 text-muted-foreground">
            Quatro passos simples. Nenhuma complexidade técnica.
          </p>
        </div>

        <div className="mt-16 relative">
          {/* Timeline line for desktop */}
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {steps.map((item, i) => (
              <div
                key={item.step}
                data-animate
                data-delay={0.12 * (i + 1)}
                className="relative"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-5">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
                      <item.icon size={22} className={item.animationClass} />
                    </div>
                  </div>
                  <span className="text-[10px] font-bold tracking-widest uppercase text-muted-foreground/60">
                    Passo {item.step}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-xs">
                    {item.desc}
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
