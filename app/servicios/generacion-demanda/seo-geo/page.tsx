import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SEOHero } from "@/components/servicios/seo/seo-hero"
import { SEOProblem } from "@/components/servicios/seo/seo-problem"
import { SEOServices } from "@/components/servicios/seo/seo-services"
import { SEOProcess } from "@/components/servicios/seo/seo-process"
import { SEOBenefits } from "@/components/servicios/seo/seo-benefits"
import { SEOCTA } from "@/components/servicios/seo/seo-cta"

export default function SEOPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <main className="overflow-hidden">
        <SEOHero />
        <SEOProblem />
        <SEOServices />
        <SEOProcess />
        <SEOBenefits />
        <SEOCTA />
      </main>

      <Footer />
    </div>
  )
}
