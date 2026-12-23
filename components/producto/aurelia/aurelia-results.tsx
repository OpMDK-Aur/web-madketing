const results = [
  {
    company: "Nobis Salud",
    stat: "+45%",
    label: "incremento en ventas",
    sublabel: "en los primeros 90 días"
  },
  {
    company: "Senda",
    stat: "4h → 15min",
    label: "tiempo de respuesta",
    sublabel: "reducción del 94%"
  },
  {
    company: "Indusplast",
    stat: "66%",
    label: "consultas resueltas",
    sublabel: "sin intervención humana"
  }
]

export function AureliaResults() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 uppercase">
            RESULTADOS REALES{" "}
            <span className="text-gradient-mdk">DE EMPRESAS COMO LA TUYA</span>
          </h2>
        </div>
        
        {/* Results grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {results.map((result, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-2xl p-8 text-center hover:border-primary/50 transition-colors"
            >
              {/* Company */}
              <p className="text-sm text-primary font-medium uppercase tracking-widest mb-4">
                {result.company}
              </p>
              
              {/* Stat */}
              <p className="text-5xl font-display text-gradient-mdk mb-2">
                {result.stat}
              </p>
              
              {/* Labels */}
              <p className="text-lg font-medium text-foreground">
                {result.label}
              </p>
              <p className="text-sm text-muted-foreground">
                {result.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
