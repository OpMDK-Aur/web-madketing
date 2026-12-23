const timeline = [
  {
    year: "2018",
    title: "Agencia de performance",
    description: "Comenzamos enfocados en campañas de marketing digital y generación de leads"
  },
  {
    year: "2020",
    title: "Integración tecnológica",
    description: "Expandimos hacia la implementación de CRM y automatización de procesos"
  },
  {
    year: "2023",
    title: "Creación de Aurelia",
    description: "Lanzamos nuestra plataforma de AI para ventas automatizadas"
  },
  {
    year: "2024",
    title: "Tech Sales Company",
    description: "Evolucionamos hacia un modelo integral de tecnología + ventas + AI"
  }
]

export function EvolutionSection() {
  return (
    <section className="py-24 sm:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Nuestra evolución
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-4 text-balance">
            De agencia a{" "}
            <span className="text-primary">Tech Sales Company</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Una transformación continua para adaptarnos al futuro del comercio B2B
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-primary md:-translate-x-1/2" />

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <div 
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background md:-translate-x-1/2 -translate-y-1/2 top-6 md:top-1/2" />

                {/* Content */}
                <div className={`flex-1 pl-8 md:pl-0 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                  <div className="p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition-colors">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-3">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
