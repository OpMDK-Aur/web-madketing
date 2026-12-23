import { HeroSection } from "@/components/sections/hero"
import { MarketShiftSection } from "@/components/sections/market-shift"
import { NewModelSection } from "@/components/sections/new-model"
import { ServicesSection } from "@/components/sections/services"
import { HumanAISection } from "@/components/sections/human-ai"
import { ResultsSection } from "@/components/sections/results"
import { TargetCompaniesSection } from "@/components/sections/target-companies"
import { CredibilitySection } from "@/components/sections/credibility"
import { FinalCTASection } from "@/components/sections/final-cta"
import { FloatingCTA } from "@/components/floating-cta"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      {/* 1. Hero - La nueva forma de escalar ventas */}
      <HeroSection />
      {/* 2. El problema - Las ventas cambiaron */}
      <MarketShiftSection />
      {/* 3. La solución - MDK Tech Sales Company */}
      <NewModelSection />
      {/* 4. Servicios - Detalle de lo que hacemos */}
      <ServicesSection />
      {/* 5. AI Sales Pods - AI + Humanos */}
      <HumanAISection />
      {/* 6. Resultados reales */}
      <ResultsSection />
      {/* 7. Para qué empresas */}
      <TargetCompaniesSection />
      {/* 8. Credibilidad - Clientes y Google Partner */}
      <CredibilitySection />
      {/* 9. CTA Final */}
      <FinalCTASection />
      <Footer />
      <FloatingCTA />
    </main>
  )
}
