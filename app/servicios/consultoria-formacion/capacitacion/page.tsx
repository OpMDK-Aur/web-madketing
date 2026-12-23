import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CapacitacionHero } from "@/components/servicios/capacitacion/capacitacion-hero"
import { CapacitacionProblem } from "@/components/servicios/capacitacion/capacitacion-problem"
import { CapacitacionPrograms } from "@/components/servicios/capacitacion/capacitacion-programs"
import { CapacitacionProcess } from "@/components/servicios/capacitacion/capacitacion-process"
import { CapacitacionBenefits } from "@/components/servicios/capacitacion/capacitacion-benefits"
import { CapacitacionCta } from "@/components/servicios/capacitacion/capacitacion-cta"

export const metadata = {
  title: "Capacitación a Equipos de Venta | MDK",
  description: "Formación práctica y personalizada para que tu equipo comercial venda más. Metodologías probadas, roleplay y acompañamiento continuo.",
}

export default function CapacitacionPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <CapacitacionHero />
      <CapacitacionProblem />
      <CapacitacionPrograms />
      <CapacitacionProcess />
      <CapacitacionBenefits />
      <CapacitacionCta />
      <Footer />
    </main>
  )
}
