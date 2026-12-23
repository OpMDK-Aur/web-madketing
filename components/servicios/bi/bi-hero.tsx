import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, PieChart, BarChart3, Target } from "lucide-react"
import Link from "next/link"

export function BiHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 relative">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">Inicio</Link>
          <span>/</span>
          <Link href="/#servicios" className="hover:text-foreground transition-colors">Tecnología</Link>
          <span>/</span>
          <span className="text-foreground">BI</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <span className="inline-block text-sm font-medium text-primary uppercase tracking-widest mb-4">
              Business Intelligence
            </span>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground mb-6 text-balance uppercase">
              DECISIONES BASADAS EN{" "}
              <span className="text-gradient-mdk">
                DATOS, NO EN INTUICIÓN
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Dashboards personalizados que te muestran exactamente qué está funcionando, qué no, y dónde está el dinero. Sin Excel, sin reportes manuales, sin perder tiempo buscando datos.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mb-8">
              <div>
                <p className="text-3xl font-bold text-gradient-mdk">-80%</p>
                <p className="text-sm text-muted-foreground">tiempo en reportes</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gradient-mdk">100%</p>
                <p className="text-sm text-muted-foreground">visibilidad pipeline</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gradient-mdk">Real-time</p>
                <p className="text-sm text-muted-foreground">datos actualizados</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="bg-gradient-mdk text-white hover:opacity-90 group rounded-full font-medium uppercase tracking-wide"
                asChild
              >
                <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
                  Ver demo de dashboards
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary rounded-full font-medium"
                asChild
              >
                <a href="#dashboards">
                  Explorar reportes
                </a>
              </Button>
            </div>
          </div>

          {/* Right visual - Dashboard mockup */}
          <div className="relative">
            <div className="bg-card border border-border rounded-2xl p-6 shadow-2xl">
              {/* Dashboard header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-semibold text-foreground">Dashboard Comercial</h3>
                  <p className="text-xs text-muted-foreground">Actualizado hace 2 min</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs text-muted-foreground">En vivo</span>
                </div>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-secondary/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Target className="h-4 w-4 text-primary" />
                    <span className="text-xs text-muted-foreground">Pipeline</span>
                  </div>
                  <p className="text-xl font-bold text-foreground">$2.4M</p>
                  <p className="text-xs text-green-500">+12% vs mes ant.</p>
                </div>
                <div className="bg-secondary/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="h-4 w-4 text-accent" />
                    <span className="text-xs text-muted-foreground">Win Rate</span>
                  </div>
                  <p className="text-xl font-bold text-foreground">34%</p>
                  <p className="text-xs text-green-500">+5% vs mes ant.</p>
                </div>
                <div className="bg-secondary/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <BarChart3 className="h-4 w-4 text-[#FFBC80]" />
                    <span className="text-xs text-muted-foreground">Forecast</span>
                  </div>
                  <p className="text-xl font-bold text-foreground">$890K</p>
                  <p className="text-xs text-muted-foreground">este mes</p>
                </div>
              </div>

              {/* Chart mockup */}
              <div className="bg-secondary/30 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-foreground">Pipeline por etapa</span>
                  <PieChart className="h-4 w-4 text-muted-foreground" />
                </div>
                {/* Funnel visualization */}
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-full bg-primary/80 h-6 rounded flex items-center px-2">
                      <span className="text-xs text-white font-medium">Prospecto (45)</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-[80%] bg-primary/60 h-6 rounded flex items-center px-2">
                      <span className="text-xs text-white font-medium">Calificado (32)</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-[55%] bg-accent/80 h-6 rounded flex items-center px-2">
                      <span className="text-xs text-white font-medium">Propuesta (18)</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-[30%] bg-accent h-6 rounded flex items-center px-2">
                      <span className="text-xs text-white font-medium">Negociación (8)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Team performance */}
              <div className="bg-secondary/30 rounded-lg p-4">
                <span className="text-sm font-medium text-foreground mb-3 block">Top vendedores</span>
                <div className="space-y-2">
                  {[
                    { name: "María G.", deals: 12, value: "$340K" },
                    { name: "Carlos R.", deals: 9, value: "$280K" },
                    { name: "Ana L.", deals: 8, value: "$220K" },
                  ].map((rep, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-mdk flex items-center justify-center text-xs text-white font-medium">
                          {i + 1}
                        </div>
                        <span className="text-sm text-foreground">{rep.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-medium text-foreground">{rep.value}</span>
                        <span className="text-xs text-muted-foreground ml-2">({rep.deals} deals)</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -z-10 -top-4 -right-4 w-full h-full bg-gradient-mdk rounded-2xl opacity-20 blur-xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
