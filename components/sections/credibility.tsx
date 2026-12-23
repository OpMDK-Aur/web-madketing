"use client"

export function CredibilitySection() {
  const clients = [
    {
      name: "Indusplast Piscinas",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iDvWl2dZxXqElvAYbmgB1CwkllRLPV.png",
      hasBg: false,
      scale: 1.1,
    },
    {
      name: "VW Global",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-QScHlxGoU1prSQoLRMhBHhpEkbG8Li.png",
      hasBg: false,
      scale: 1.1,
    },
    {
      name: "Universidad Kennedy",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Xs5QnQs46i2r2QYwdlVtqWFXQl5R4V.png",
      hasBg: false,
      scale: 1.5,
    },
    {
      name: "Marchesini Desarrollos",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ClobVzEV6FJ6nyFf035WM4X4ILnyLk.png",
      hasBg: false,
      scale: 1.6,
    },
    {
      name: "Hause Möbel",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-0LLUyiJHKsYtl2W3VGKGCBiwOIPvcA.png",
      hasBg: true,
      scale: 1.0,
    },
    {
      name: "Pire Rayen",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-mhHFURQakPV1udVW5bVOr4U5FrC0kk.png",
      hasBg: false,
      scale: 1.1,
    },
    {
      name: "Nobis",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iujw8gWf2IHfuHMHGygQvEoGhyJ9A5.png",
      hasBg: false,
      scale: 1.2,
    },
    {
      name: "Biblos Asesores Comerciales",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-oDWwLWD087S6lanLhNS5Vk3Eu9isWs.png",
      hasBg: false,
      scale: 1.2,
    },
    {
      name: "Diez y Asociados",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-AnQROa2XLt8Gt4HCVCOP5ZXSYBHv24.png",
      hasBg: false,
      scale: 1.3,
    },
    {
      name: "MundosE",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-0Q7LJQJ0TbPgMvpZUIXG5MZDzIQcBE.png",
      hasBg: false,
      scale: 1.1,
    },
    {
      name: "Mocona",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-cPSKk8Kjj0xV2uHeHzpRTAvomYlJhi.png",
      hasBg: false,
      scale: 1.2,
    },
  ]

  return (
    <section className="py-24 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Google Partner Badge */}
        <div className="text-center mb-20">
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 px-10 py-6 rounded-2xl border border-border bg-card">
            <svg
              className="h-10 w-auto"
              viewBox="0 0 272 92"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.86 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.54 12.51-13.44z" fill="#EA4335"/>
              <path d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.54 12.51-13.44z" fill="#FBBC05"/>
              <path d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z" fill="#4285F4"/>
              <path d="M225 3v65h-9.5V3h9.5z" fill="#34A853"/>
              <path d="M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z" fill="#EA4335"/>
              <path d="M35.29 41.41V32H67c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.91.36 15.93 16.32.47 35.3.47c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65l-22.49.01z" fill="#4285F4"/>
            </svg>
            <div className="h-px w-full sm:h-10 sm:w-px bg-border" />
            <div className="text-center sm:text-left">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Google Premier Partner</p>
              <p className="text-2xl font-bold text-foreground">Top 3% <span className="text-base font-normal text-muted-foreground">de agencias a nivel mundial</span></p>
            </div>
          </div>
        </div>

        {/* Client logos */}
        <div className="text-center">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-12">
            Empresas que confían en nosotros
          </p>

          {/* Scrolling marquee wrapper */}
          <div className="relative overflow-hidden">
            {/* Fade edges */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-background to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-background to-transparent" />

            <div className="flex gap-6 animate-marquee">
              {[...clients, ...clients].map((client, index) => (
                <div
                  key={index}
                  className={`flex-shrink-0 flex items-center justify-center rounded-xl border border-border transition-all duration-300 hover:border-primary/40 hover:shadow-sm hover:shadow-primary/10 ${
                    client.hasBg
                      ? "bg-[#c0392b] w-36 h-20 px-4"
                      : "bg-white w-36 h-20 px-4"
                  }`}
                >
                  <img
                    src={client.src}
                    alt={client.name}
                    className="max-h-12 max-w-full w-auto object-contain"
                    style={{
                      ...((!client.hasBg) ? { mixBlendMode: "multiply" as const } : {}),
                      transform: `scale(${client.scale})`,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
