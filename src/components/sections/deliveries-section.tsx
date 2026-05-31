import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Images, Video, Megaphone, Mic, FileText, Layers, FolderOpen, CalendarCheck } from "lucide-react";

const deliveries = [
  { icon: Images, title: "Carrosséis para Instagram", desc: "Sequências visuais otimizadas para engajamento e vendas." },
  { icon: Video, title: "Vídeos curtos em formato 9:16", desc: "Reels e Shorts com ritmo, legenda e identidade da marca." },
  { icon: Megaphone, title: "Criativos para anúncios", desc: "Peças dimensionadas e otimizadas para Meta Ads e campanhas." },
  { icon: Mic, title: "Locuções comerciais", desc: "Voz-off profissional para vídeos e apresentações de produto." },
  { icon: FileText, title: "Copies para posts e campanhas", desc: "Textos persuasivos alinhados à oferta e ao público-alvo." },
  { icon: Layers, title: "Thumbnails e variações visuais", desc: "Múltiplas versões para teste A/B e diferentes plataformas." },
  { icon: FolderOpen, title: "Entrega organizada em pasta", desc: "Drive compartilhado com arquivos nomeados e categorizados." },
  { icon: CalendarCheck, title: "Publicação ou agendamento opcional", desc: "Possibilidade de publicar diretamente, conforme o plano." },
];

export function DeliveriesSection() {
  const ref = useScrollAnimation();

  return (
    <section ref={ref} id="entregas" className="relative py-24 lg:py-32 noise-bg">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 data-animate className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            O que sua empresa recebe
          </h2>
          <p data-animate data-delay="0.1" className="mt-3 text-muted-foreground">
            Produção completa de mídia comercial, organizada e pronta para uso.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {deliveries.map((item, i) => (
            <div
              key={item.title}
              data-animate
              data-delay={0.05 * (i + 1)}
              className="group rounded-2xl border border-border bg-card/70 p-5 hover-lift"
            >
              <div className="relative mb-3 h-10 w-10 rounded-lg overflow-hidden flex items-center justify-center">
                {/* Rotating Gradient Border */}
                <div
                  className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,var(--color-primary),var(--color-accent),var(--color-primary))] animate-[spin_3s_linear_infinite]"
                  style={{ animationDelay: `-${i * 0.35}s` }}
                />
                {/* Inner Icon Box */}
                <div className="absolute inset-[1px] rounded-[7px] bg-muted/95 flex items-center justify-center z-10">
                  <item.icon size={18} className="text-muted-foreground group-hover:text-accent transition-colors" />
                </div>
              </div>
              <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
