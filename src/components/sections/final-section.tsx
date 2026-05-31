import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function FinalSection({ onDiagnosis }: { onDiagnosis: () => void }) {
  const ref = useScrollAnimation();

  return (
    <section ref={ref} id="diagnostico" className="relative py-24 lg:py-32 noise-bg overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column: Text and CTA Button */}
          <div className="max-w-xl text-left">
            <h2 data-animate className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.1]">
              Sua empresa não precisa de mais improviso. Precisa de uma esteira de criativos.
            </h2>
            <p data-animate data-delay="0.1" className="mt-5 text-lg text-muted-foreground leading-relaxed">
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

          {/* Right Column: Visual Mockup Showcase with Loop Videos */}
          <div className="relative hidden lg:block">
            <div className="relative h-[480px] w-full">
              {/* Carousel mockup */}
              <div
                className="absolute top-2 left-[-60px] w-[340px] rounded-xl glass shadow-lg p-3 hover-lift"
              >
                <div className="aspect-video rounded-lg overflow-hidden bg-muted flex items-center justify-center">
                   <video
                     src="/Videos/Video3.mp4"
                     autoPlay
                     loop
                     muted
                     playsInline
                     className="w-full h-full object-cover"
                   />
                 </div>
               </div>
 
               {/* Video mockup */}
               <div
                 className="absolute top-32 right-[-60px] w-[340px] rounded-xl glass shadow-lg p-3 hover-lift"
               >
                 <div className="aspect-video rounded-lg overflow-hidden bg-muted flex items-center justify-center">
                   <video
                     src="/Videos/video4.mp4"
                     autoPlay
                     loop
                     muted
                     playsInline
                     className="w-full h-full object-cover"
                   />
                 </div>
               </div>

              {/* Drive folder mockup */}
              <div
                className="absolute bottom-20 left-0 w-52 rounded-xl glass shadow-lg p-4 hover-lift"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 p-2 rounded-md bg-muted/50">
                    <div className="h-8 w-8 rounded bg-primary/20 flex items-center justify-center text-[10px] font-semibold text-primary">
                      IMG
                    </div>
                    <div className="flex-1">
                      <div className="h-2 w-20 rounded-full bg-muted-foreground/15" />
                      <div className="h-1.5 w-12 rounded-full bg-muted-foreground/10 mt-1" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-md bg-muted/50">
                    <div className="h-8 w-8 rounded bg-accent/20 flex items-center justify-center text-[10px] font-semibold text-accent">
                      VID
                    </div>
                    <div className="flex-1">
                      <div className="h-2 w-24 rounded-full bg-muted-foreground/15" />
                      <div className="h-1.5 w-10 rounded-full bg-muted-foreground/10 mt-1" />
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-xs text-center text-muted-foreground font-medium">
                  Pasta de entregas
                </p>
              </div>

              {/* Delivery panel mockup */}
              <div
                className="absolute bottom-4 right-8 w-48 rounded-xl glass shadow-lg p-3 hover-lift"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="h-2 w-16 rounded-full bg-muted-foreground/15" />
                    <div className="h-5 w-12 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[9px] font-semibold flex items-center justify-center">
                      Pronto
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="h-2 w-20 rounded-full bg-muted-foreground/15" />
                    <div className="h-5 w-14 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 text-[9px] font-semibold flex items-center justify-center">
                      Revisão
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="h-2 w-14 rounded-full bg-muted-foreground/15" />
                    <div className="h-5 w-12 rounded-full bg-primary/20 text-primary text-[9px] font-semibold flex items-center justify-center">
                      Novo
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-xs text-center text-muted-foreground font-medium">
                  Painel de entregas
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
