import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { OptimusHero } from "@/components/servicios/optimus/optimus-hero"
import { OptimusProblem } from "@/components/servicios/optimus/optimus-problem"
import { OptimusModel } from "@/components/servicios/optimus/optimus-model"
import { OptimusResults } from "@/components/servicios/optimus/optimus-results"
import { OptimusProcess } from "@/components/servicios/optimus/optimus-process"
import { OptimusCTA } from "@/components/servicios/optimus/optimus-cta"

export const metadata = {
  title: "Optimus-SMI | Modelo de Gobernabilidad Comercial | MDK",
  description: "Transformá tu área comercial en un sistema gobernable. El modelo Optimus-SMI permite explicar, controlar y proyectar los resultados de ventas.",
}

export default function OptimusPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <OptimusHero />
      <OptimusProblem />
      <OptimusModel />
      <OptimusResults />
      <OptimusProcess />
      <OptimusCTA />
      <Footer />
    </main>
  )
}
