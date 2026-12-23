import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AISalesHero } from "@/components/servicios/ai-sales/ai-sales-hero"
import { AISalesProblem } from "@/components/servicios/ai-sales/ai-sales-problem"
import { AISalesHow } from "@/components/servicios/ai-sales/ai-sales-how"
import { AISalesCapabilities } from "@/components/servicios/ai-sales/ai-sales-capabilities"
import { AISalesBenefits } from "@/components/servicios/ai-sales/ai-sales-benefits"
import { AISalesCta } from "@/components/servicios/ai-sales/ai-sales-cta"

export const metadata: Metadata = {
  title: "AI Sales Pods - El Call Center del 2050 | MDK",
  description: "El futuro de las operaciones comerciales: agentes de AI operando 24/7 con supervisión humana experta. Escalá tu capacidad sin límites con el call center del 2050.",
}

export default function AISalesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <AISalesHero />
      <AISalesProblem />
      <AISalesHow />
      <AISalesCapabilities />
      <AISalesBenefits />
      <AISalesCta />
      <Footer />
    </main>
  )
}
