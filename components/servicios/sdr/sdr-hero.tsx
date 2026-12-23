import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, Users, Target } from "lucide-react"

export function SDRHero() {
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
          <span className="text-foreground">SDR Salientes</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <span className="inline-block text-sm font-medium text-primary uppercase tracking-widest mb-4">
              Generación de Demanda
            </span>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground mb-6 text-balance uppercase">
              SDRS QUE LLENAN{" "}
              <span className="text-gradient-mdk">
                TU PIPELINE
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-pretty">
              Equipo de Sales Development Representatives dedicado a tu empresa. Prospectamos, calificamos y agendamos reuniones con tus clientes ideales para que tu equipo comercial solo se enfoque en cerrar.
            </p>

            {/* Key stats */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">+200</p>
                  <p className="text-xs text-muted-foreground">contactos/semana</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">15-25</p>
                  <p className="text-xs text-muted-foreground">reuniones/mes</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">100%</p>
                  <p className="text-xs text-muted-foreground">leads calificados</p>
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
                  Quiero más reuniones
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary rounded-full font-medium"
                asChild
              >
                <a href="#proceso">
                  Ver cómo funciona
                </a>
              </Button>
            </div>
          </div>

          {/* Right visual */}
          <div className="relative">
            <div className="relative bg-card border border-border rounded-2xl p-6 shadow-2xl">
              {/* Mock calendar/pipeline visual */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <h3 className="font-semibold text-foreground">Reuniones agendadas</h3>
                  <span className="text-sm text-primary font-medium">Esta semana</span>
                </div>
                
                {/* Mock meetings */}
                {[
                  { company: "TechCorp SA", role: "Director Comercial", time: "Lun 10:00", status: "confirmed" },
                  { company: "Industrias XYZ", role: "Gerente de Ventas", time: "Mar 15:30", status: "confirmed" },
                  { company: "Global Services", role: "CEO", time: "Mié 11:00", status: "confirmed" },
                  { company: "Nexo Digital", role: "VP Sales", time: "Jue 14:00", status: "pending" },
                  { company: "Grupo Alfa", role: "Director Regional", time: "Vie 09:30", status: "pending" },
                ].map((meeting, i) => (
                  <div 
                    key={i}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${meeting.status === 'confirmed' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                      <div>
                        <p className="text-sm font-medium text-foreground">{meeting.company}</p>
                        <p className="text-xs text-muted-foreground">{meeting.role}</p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">{meeting.time}</span>
                  </div>
                ))}
                
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Total esta semana</span>
                    <span className="font-semibold text-primary">5 reuniones</span>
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
