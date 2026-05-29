import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { DiagnosisForm } from "@/components/diagnosis-form";
import { Footer } from "@/components/footer";

import { HeroSection } from "@/components/sections/hero-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { SolutionSection } from "@/components/sections/solution-section";
import { DeliveriesSection } from "@/components/sections/deliveries-section";
import { DifferentialsSection } from "@/components/sections/differentials-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { PlansSection } from "@/components/sections/plans-section";
import { NichesSection } from "@/components/sections/niches-section";
import { ComparisonSection } from "@/components/sections/comparison-section";
import { CTASection } from "@/components/sections/cta-section";
import { FAQSection } from "@/components/sections/faq-section";
import { FinalSection } from "@/components/sections/final-section";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vision Studio — Criativos comerciais em fluxo contínuo" },
      { name: "description", content: "Vision Studio transforma seus materiais em carrosséis, vídeos curtos, locuções e peças prontas para publicar ou anunciar." },
      { property: "og:title", content: "Vision Studio — Criativos comerciais em fluxo contínuo" },
      { property: "og:description", content: "Produção recorrente de criativos comerciais para empresas." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  const [formOpen, setFormOpen] = useState(false);

  const openDiagnosis = () => setFormOpen(true);

  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-background text-foreground">
        <Header />
        <main>
          <HeroSection onDiagnosis={openDiagnosis} />
          <ProblemSection />
          <SolutionSection />
          <DeliveriesSection />
          <DifferentialsSection />
          <HowItWorksSection />
          <PlansSection onDiagnosis={openDiagnosis} />
          <NichesSection />
          <ComparisonSection />
          <CTASection onDiagnosis={openDiagnosis} />
          <FAQSection />
          <FinalSection onDiagnosis={openDiagnosis} />
        </main>
        <Footer />
        <WhatsAppButton />
        <DiagnosisForm open={formOpen} onOpenChange={setFormOpen} />
      </div>
    </ThemeProvider>
  );
}
