const LOGO = {
  naranja: { src: "/brand/mdk-logo-naranja-ff7f00.png", width: 1735, height: 716 },
  negro: { src: "/brand/mdk-logo-negro-000000.png", width: 1616, height: 561 },
  blanco: { src: "/brand/mdk-logo-blanco-ffffff.png", width: 1616, height: 561 },
} as const

export function LandingLogo({
  tone = "naranja",
  className = "w-[96px] sm:w-[120px] h-auto flex-shrink-0",
}: {
  tone?: keyof typeof LOGO
  className?: string
}) {
  const logo = LOGO[tone]
  return (
    // PNG oficial con fondo transparente. Sin filtros ni deformación.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={logo.src} alt="MDK" width={logo.width} height={logo.height} className={className} />
  )
}
