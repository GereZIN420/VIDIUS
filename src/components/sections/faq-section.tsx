import { useState } from "react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Preciso ter fotos e vídeos profissionais?",
    a: "Não necessariamente. Materiais bons melhoram o resultado, mas a Vision Studio consegue trabalhar com fotos, vídeos, logos, referências e descrições da campanha.",
  },
  {
    q: "Vocês publicam no Instagram?",
    a: "A entrega pode ser feita em pasta compartilhada ou com publicação/agendamento opcional, conforme o plano contratado.",
  },
  {
    q: "Vocês garantem vendas?",
    a: "Não prometemos resultado comercial específico. Entregamos volume, consistência, clareza visual e criativos preparados para publicação e testes de campanha.",
  },
  {
    q: "Posso pedir alterações?",
    a: "Sim. Cada plano possui um limite de rodadas de ajuste para manter o processo rápido e organizado.",
  },
  {
    q: "O serviço é mensal?",
    a: "Sim. A proposta principal é recorrente, ideal para empresas que precisam manter presença e campanhas ativas.",
  },
  {
    q: "Vocês fazem apenas vídeos?",
    a: "Não. A Vision Studio entrega carrosséis, vídeos curtos, copies, locuções e variações criativas.",
  },
];

export function FAQSection() {
  const ref = useScrollAnimation();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section ref={ref} id="faq" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 data-animate className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Perguntas frequentes
          </h2>
        </div>

        <div data-animate data-delay="0.1" className="mt-12 space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-card/60 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left"
              >
                <span className="text-sm font-medium text-foreground pr-4">
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-muted-foreground transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? "max-h-60" : "max-h-0"
                }`}
              >
                <p className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
