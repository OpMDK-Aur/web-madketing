import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AureliaHero } from "@/components/producto/aurelia/aurelia-hero"
import { AureliaProblem } from "@/components/producto/aurelia/aurelia-problem"
import { AureliaHowItWorks } from "@/components/producto/aurelia/aurelia-how-it-works"
import { AureliaFeatures } from "@/components/producto/aurelia/aurelia-features"
import { AureliaResults } from "@/components/producto/aurelia/aurelia-results"
import { AureliaCta } from "@/components/producto/aurelia/aurelia-cta"

export const metadata = {
  title: "Aurelia | Agente IA para WhatsApp - MDK",
  description: "Creá un agente IA en 3 minutos que responde, califica y organiza tus leads automáticamente por WhatsApp. Sin código, sin complicaciones.",
}

export default function AureliaPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <AureliaHero />
      <AureliaProblem />
      <AureliaHowItWorks />
      <AureliaFeatures />
      <AureliaResults />
      <AureliaCta />
      <Footer />
    </main>
  )
}
