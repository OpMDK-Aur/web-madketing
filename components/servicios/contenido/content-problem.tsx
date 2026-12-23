import { FileX, Users, TrendingDown, Clock } from "lucide-react"

const problems = [
  {
    icon: FileX,
    title: "Contenido genérico que nadie consume",
    description: "Publicás por publicar, sin estrategia ni conexión con el journey del comprador"
  },
  {
    icon: Users,
    title: "Audiencia que no compra",
    description: "Tenés seguidores pero no leads. El engagement no se traduce en pipeline"
  },
  {
    icon: TrendingDown,
    title: "Alcance orgánico en caída libre",
    description: "Los algoritmos cambiaron y tu contenido ya no llega a quien debería"
  },
  {
    icon: Clock,
    title: "Equipo interno saturado",
    description: "No tenés tiempo ni recursos para producir contenido de calidad constantemente"
  }
]

export function ContentProblem() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 uppercase">
            ¿TU CONTENIDO GENERA{" "}
            <span className="text-muted-foreground">LIKES O VENTAS?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            La mayoría de las empresas B2B crean contenido que nadie ve, nadie comparte y nadie convierte
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <problem.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {problem.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
