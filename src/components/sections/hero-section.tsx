import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { gsap } from "gsap";

export function HeroSection({ onDiagnosis }: { onDiagnosis: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const visualsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        contentRef.current?.querySelectorAll("[data-hero-animate]") || [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 }
      );

      tl.fromTo(
        visualsRef.current?.querySelectorAll("[data-visual]") || [],
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.15 },
        "-=0.5"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden blob-bg blob-bg-left"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div ref={contentRef} className="max-w-xl">
            <div data-hero-animate className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-soft" />
              Criativos comerciais em fluxo contínuo
            </div>

            <h1
              data-hero-animate
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]"
            >
              Criativos comerciais em fluxo contínuo.
            </h1>

            <p
              data-hero-animate
              className="mt-5 text-lg text-muted-foreground leading-relaxed"
            >
              Você envia os materiais da sua marca. A Vision Studio transforma em
              carrosséis, vídeos curtos, locuções e peças prontas para publicar ou
              anunciar.
            </p>

            <div data-hero-animate className="mt-8 flex flex-wrap gap-4">
              <Button size="lg" onClick={onDiagnosis} className="gap-2">
                Solicitar diagnóstico
                <ArrowRight size={18} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollTo("#como-funciona")}
                className="gap-2"
              >
                <Play size={18} />
                Ver como funciona
              </Button>
            </div>
          </div>

          <div ref={visualsRef} className="relative hidden lg:block">
            <div className="relative h-[480px] w-full">
              {/* Carousel mockup */}
              <div
                data-visual
                className="absolute top-4 left-8 w-56 rounded-xl glass shadow-lg p-3 hover-lift"
              >
                <div className="aspect-[4/5] rounded-lg bg-gradient-to-br from-muted to-muted/50 flex flex-col items-center justify-center gap-2">
                  <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-primary/30" />
                  </div>
                  <div className="w-32 h-2 rounded-full bg-muted-foreground/20" />
                  <div className="w-24 h-2 rounded-full bg-muted-foreground/10" />
                </div>
                <p className="mt-2 text-xs text-center text-muted-foreground font-medium">
                  Carrossel Instagram
                </p>
              </div>

              {/* Video mockup */}
              <div
                data-visual
                className="absolute top-24 right-0 w-40 rounded-xl glass shadow-lg p-2.5 hover-lift"
              >
                <div className="aspect-[9/16] rounded-lg bg-gradient-to-b from-muted to-muted/50 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Play size={16} className="text-primary ml-0.5" />
                  </div>
                </div>
                <p className="mt-1.5 text-[10px] text-center text-muted-foreground font-medium">
                  Vídeo 9:16
                </p>
              </div>

              {/* Drive folder mockup */}
              <div
                data-visual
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
                data-visual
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
