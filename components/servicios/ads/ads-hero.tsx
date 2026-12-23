import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, Target, DollarSign } from "lucide-react"

export function AdsHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <a href="/" className="hover:text-foreground transition-colors">Inicio</a>
          <span>/</span>
          <a href="/#servicios" className="hover:text-foreground transition-colors">Servicios</a>
          <span>/</span>
          <span className="text-foreground">Ads</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <span className="inline-block text-sm font-medium text-primary uppercase tracking-widest mb-4">
              Generación de Demanda
            </span>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground mb-6 text-balance uppercase">
              CAMPAÑAS QUE GENERAN{" "}
              <span className="text-gradient-mdk">
                LEADS QUE CIERRAN
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-pretty">
              No hacemos campañas para mostrar métricas de vanidad. Diseñamos estrategias de performance marketing que llenan el pipeline de tu equipo comercial con oportunidades reales de negocio.
            </p>

            {/* Key stats */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">+180%</p>
                  <p className="text-xs text-muted-foreground">ROAS promedio</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">-45%</p>
                  <p className="text-xs text-muted-foreground">costo por lead</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <DollarSign className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">3x</p>
                  <p className="text-xs text-muted-foreground">conversión a venta</p>
                </div>
              </div>
            </div>

            {/* CTAs - MDK Style */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="bg-gradient-mdk text-white hover:opacity-90 group rounded-full font-medium uppercase tracking-wide"
                asChild
              >
                <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
                  Auditoría gratuita de campañas
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary rounded-full font-medium"
                asChild
              >
                <a href="#canales">
                  Ver canales
                </a>
              </Button>
            </div>
          </div>

          {/* Right visual - Campaign Dashboard Mock */}
          <div className="relative">
            <div className="relative bg-card border border-border rounded-2xl p-6 shadow-2xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <h3 className="font-semibold text-foreground">Dashboard de Campañas</h3>
                  <span className="text-sm text-primary font-medium">Últimos 30 días</span>
                </div>
                
                {/* Campaign metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-muted/50">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Leads generados</p>
                    <p className="text-2xl font-bold text-foreground">347</p>
                    <p className="text-xs text-green-500 flex items-center gap-1 mt-1">
                      <TrendingUp className="h-3 w-3" />
                      +23% vs mes anterior
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-muted/50">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Costo por Lead</p>
                    <p className="text-2xl font-bold text-foreground">$12.50</p>
                    <p className="text-xs text-green-500 flex items-center gap-1 mt-1">
                      <TrendingUp className="h-3 w-3 rotate-180" />
                      -18% vs mes anterior
                    </p>
                  </div>
                </div>

                {/* Campaign breakdown */}
                <div className="space-y-3">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Por canal</p>
                  {[
                    { channel: "Google Ads", leads: 156, spend: "$1,890", color: "bg-primary" },
                    { channel: "Meta Ads", leads: 124, spend: "$1,450", color: "bg-accent" },
                    { channel: "LinkedIn Ads", leads: 67, spend: "$980", color: "bg-[#FFBC80]" },
                  ].map((campaign, i) => (
                    <div 
                      key={i}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-8 rounded-full ${campaign.color}`} />
                        <div>
                          <p className="text-sm font-medium text-foreground">{campaign.channel}</p>
                          <p className="text-xs text-muted-foreground">{campaign.leads} leads</p>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-foreground">{campaign.spend}</span>
                    </div>
                  ))}
                </div>
                
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">ROAS total</span>
                    <span className="font-semibold text-primary">4.2x</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
