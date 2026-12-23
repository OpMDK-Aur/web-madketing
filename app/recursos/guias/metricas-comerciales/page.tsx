import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { MetricasDocument } from "@/components/recursos/guias/metricas-document"

export const metadata = {
  title: "Guía de Métricas Comerciales | MDK",
  description: "Las únicas métricas que importan para tu equipo de ventas. Cómo medirlas, qué benchmarks usar y cómo actuar sobre ellas.",
}

export default function MetricasGuiaPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <MetricasDocument />
      <Footer />
    </main>
  )
}
