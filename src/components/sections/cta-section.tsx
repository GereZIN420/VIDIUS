import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection({ onDiagnosis }: { onDiagnosis: () => void }) {
  const ref = useScrollAnimation();

  return (
    <section ref={ref} className="relative py-24 lg:py-32 noise-bg">
      <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-8 text-center">
        <h2 data-animate className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Transforme seus materiais parados em criativos comerciais.
        </h2>
        <p data-animate data-delay="0.1" className="mt-4 text-muted-foreground text-lg leading-relaxed">
          Se sua empresa já tem produto, oferta e materiais básicos, a Vidius Studio
          transforma isso em mídia pronta para circular.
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
