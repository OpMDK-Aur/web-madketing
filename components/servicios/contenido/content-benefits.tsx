import { TrendingUp, Users, Zap, Target, Clock, DollarSign, CheckCircle2, X } from "lucide-react"

const benefits = [
  {
    icon: TrendingUp,
    title: "Alcance exponencial",
    description: "Contenido optimizado para los algoritmos que multiplica tu visibilidad orgánica"
  },
  {
    icon: Users,
    title: "Audiencia calificada",
    description: "Atraés a tu ICP con contenido relevante que filtra prospectos no calificados"
  },
  {
    icon: Zap,
    title: "Producción escalable",
    description: "Sistema de producción que genera contenido consistente sin saturar tu equipo"
  },
  {
    icon: Target,
    title: "Conversión medible",
    description: "Cada pieza de contenido tiene un objetivo claro y métricas de éxito"
  },
  {
    icon: Clock,
    title: "Time to market rápido",
    description: "De la idea al contenido publicado en días, no semanas"
  },
  {
    icon: DollarSign,
    title: "ROI comprobable",
    description: "Tracking de atribución para saber exactamente qué contenido genera pipeline"
  }
]

const comparison = [
  { aspect: "Estrategia", interno: "Reactiva y sin plan", mdk: "Basada en datos y buyer journey" },
  { aspect: "Producción", interno: "1-2 piezas por semana", mdk: "+15 piezas por semana" },
  { aspect: "Calidad", interno: "Variable, depende del tiempo", mdk: "Consistente y profesional" },
  { aspect: "Formatos", interno: "Limitado a 1-2 formatos", mdk: "Multiformato y multiplataforma" },
  { aspect: "UGC", interno: "Difícil de conseguir", mdk: "Red de creadores activa" },
  { aspect: "Medición", interno: "Vanity metrics", mdk: "Pipeline attribution" }
]

export function ContentBenefits() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Beneficios
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 uppercase">
            ¿POR QUÉ{" "}
            <span className="text-gradient-mdk">MDK CONTENT?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            No somos una agencia de contenido más. Somos tu partner de generación de demanda.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <benefit.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="max-w-4xl mx-auto">
          <h3 className="font-display text-2xl text-foreground text-center mb-8 uppercase">
            CONTENIDO INTERNO VS MDK CONTENT
          </h3>
          
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-3 bg-secondary">
              <div className="p-4 text-sm font-medium text-muted-foreground">
                Aspecto
              </div>
              <div className="p-4 text-sm font-medium text-muted-foreground text-center border-x border-border">
                Contenido interno
              </div>
              <div className="p-4 text-sm font-medium text-primary text-center">
                MDK Content
              </div>
            </div>

            {/* Rows */}
            {comparison.map((row, index) => (
              <div 
                key={index}
                className="grid grid-cols-3 border-t border-border"
              >
                <div className="p-4 text-sm font-medium text-foreground">
                  {row.aspect}
                </div>
                <div className="p-4 text-sm text-muted-foreground text-center border-x border-border flex items-center justify-center gap-2">
                  <X className="h-4 w-4 text-accent flex-shrink-0" />
                  <span>{row.interno}</span>
                </div>
                <div className="p-4 text-sm text-foreground text-center flex items-center justify-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>{row.mdk}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
