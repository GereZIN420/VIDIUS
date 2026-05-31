import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { X, Check } from "lucide-react";

const comparison = [
  { label: "Cada peça começa do zero", manual: true, vision: false },
  { label: "Alto volume de mensagens", manual: true, vision: false },
  { label: "Pouca previsibilidade", manual: true, vision: false },
  { label: "Baixa cadência", manual: true, vision: false },
  { label: "Difícil testar variações", manual: true, vision: false },
  { label: "Processo padronizado", manual: false, vision: true },
  { label: "Entrega mensal recorrente", manual: false, vision: true },
  { label: "Mais volume criativo", manual: false, vision: true },
  { label: "Mais velocidade", manual: false, vision: true },
  { label: "Peças prontas para publicação e anúncios", manual: false, vision: true },
];

export function ComparisonSection() {
  const ref = useScrollAnimation();

  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="text-center max-w-2xl mx-auto">
          <h2 data-animate className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Produção manual isolada vs. esteira recorrente
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mt-14">
          {/* Table Card (Left Column) */}
          <div
            data-animate
            data-delay="0.15"
            className="lg:col-span-7 rounded-2xl border border-border overflow-hidden w-full bg-card/40"
          >
            {/* Header */}
            <div className="grid grid-cols-[1fr_120px_120px] sm:grid-cols-[1fr_160px_160px] border-b border-border bg-muted/30">
              <div className="px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Critério
              </div>
              <div className="px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider text-center border-l border-border">
                Manual
              </div>
              <div className="px-5 py-3 text-xs font-semibold text-accent uppercase tracking-wider text-center border-l border-border">
                Vidius Studio
              </div>
            </div>

            {/* Rows */}
            {comparison.map((row, i) => (
              <div
                key={row.label}
                className={`grid grid-cols-[1fr_120px_120px] sm:grid-cols-[1fr_160px_160px] ${
                  i < comparison.length - 1 ? "border-b border-border" : ""
                } ${row.vision ? "bg-accent/[0.02]" : ""}`}
              >
                <div className="px-5 py-3.5 text-sm text-foreground">{row.label}</div>
                <div className="flex items-center justify-center border-l border-border px-5 py-3.5">
                  {row.manual ? (
                    <X size={16} className="text-red-400" />
                  ) : (
                    <Check size={16} className="text-emerald-500" />
                  )}
                </div>
                <div className="flex items-center justify-center border-l border-border px-5 py-3.5">
                  {row.vision ? (
                    <Check size={16} className="text-emerald-500" />
                  ) : (
                    <X size={16} className="text-red-400" />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Transparent Video (Right Column) */}
          <div className="lg:col-span-5 flex items-center justify-center w-full relative">
            <video
              src="/Videos/Animação vidius.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full max-w-[340px] sm:max-w-[450px] lg:max-w-full aspect-square object-contain pointer-events-none mix-blend-screen"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
