import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function FinalSection({ onDiagnosis }: { onDiagnosis: () => void }) {
  const ref = useScrollAnimation();

  return (
    <section ref={ref} id="diagnostico" className="relative py-24 lg:py-32 noise-bg">
      <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-8 text-center">
        <h2 data-animate className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Sua empresa não precisa de mais improviso. Precisa de uma esteira de criativos.
        </h2>
        <p data-animate data-delay="0.1" className="mt-4 text-muted-foreground text-lg leading-relaxed">
          Envie seus materiais. Receba mídia comercial pronta para publicar,
          anunciar e testar com mais consistência.
        </p>
        <div data-animate data-delay="0.2" className="mt-8">
          <Button size="lg" onClick={onDiagnosis} className="gap-2">
            Solicitar diagnóstico
            <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
}
