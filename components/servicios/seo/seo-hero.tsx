import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, Globe, MapPin, Search, Star } from "lucide-react"

export function SEOHero() {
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
          <span className="text-foreground">SEO | GEO</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <span className="inline-block text-sm font-medium text-primary uppercase tracking-widest mb-4">
              Generación de Demanda
            </span>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground mb-6 text-balance uppercase">
              APARECER EN GOOGLE{" "}
              <span className="text-gradient-mdk">
                CUANDO TE BUSCAN
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-pretty">
              SEO + GEO estratégico para llenar tu pipeline de clientes locales y nacionales que ya están buscando lo que vendés. Tráfico orgánico que convierte 24/7.
            </p>

            {/* Key stats */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">+320%</p>
                  <p className="text-xs text-muted-foreground">tráfico orgánico</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Globe className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">-65%</p>
                  <p className="text-xs text-muted-foreground">costo por lead</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Search className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">24/7</p>
                  <p className="text-xs text-muted-foreground">generando leads</p>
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
                  Auditoría SEO gratuita
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary rounded-full font-medium"
                asChild
              >
                <a href="#servicios">
                  Ver estrategia
                </a>
              </Button>
            </div>
          </div>

          {/* Right visual - Google Search Results Mock */}
          <div className="relative">
            <div className="relative bg-card border border-border rounded-2xl p-6 shadow-2xl">
              <div className="space-y-4">
                {/* Search bar mock */}
                <div className="flex items-center gap-3 p-3 rounded-full bg-muted/50 border border-border">
                  <Search className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm text-foreground">software de gestión comercial argentina</span>
                </div>
                
                {/* Search results */}
                <div className="space-y-4 pt-4">
                  {/* First result - with badge */}
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-primary font-medium px-2 py-0.5 bg-primary/10 rounded">Posición #1</span>
                    </div>
                    <a href="#" className="text-lg font-medium text-primary hover:underline">
                      Tu Empresa | Software de Gestión Comercial
                    </a>
                    <p className="text-sm text-green-600 mt-1">tuempresa.com/gestion-comercial</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Optimizá tu proceso de ventas con nuestra solución. +500 empresas confían en nosotros...
                    </p>
                  </div>

                  {/* Other results - faded */}
                  <div className="p-4 rounded-xl bg-muted/30 opacity-60">
                    <a href="#" className="text-base font-medium text-foreground">
                      Competidor A | Gestión de Ventas
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">competidor-a.com</p>
                  </div>
                  
                  <div className="p-4 rounded-xl bg-muted/30 opacity-40">
                    <a href="#" className="text-base font-medium text-foreground">
                      Competidor B | CRM Comercial
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">competidor-b.com</p>
                  </div>
                </div>

                {/* Local pack preview */}
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">Google Maps - Local Pack</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                    <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                      <Globe className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Tu Empresa</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        {[1,2,3,4,5].map((i) => (
                          <Star key={i} className="h-3 w-3 fill-primary text-primary" />
                        ))}
                        <span className="text-xs text-muted-foreground ml-1">(127 reseñas)</span>
                      </div>
                    </div>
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
