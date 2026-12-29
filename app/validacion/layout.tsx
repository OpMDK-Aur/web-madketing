import type { Metadata } from "next"
import type { ReactNode } from "react"
import localFont from "next/font/local"
import { ValidacionFontScope } from "@/components/validacion/font-scope"
import { AttribCapture } from "@/components/validacion/attrib-capture"
import "@/components/validacion/atmosphere.css"

const monument = localFont({
  src: [
    { path: "../../public/fonts/MonumentExtended-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/MonumentExtended-Ultrabold.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-display-landing",
  display: "swap",
  preload: true,
})

const neue = localFont({
  src: [
    { path: "../../public/fonts/NeueMontreal-Light.woff2", weight: "300", style: "normal" },
    { path: "../../public/fonts/NeueMontreal-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/NeueMontreal-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/NeueMontreal-Bold.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/NeueMontreal-Italic.woff2", weight: "400", style: "italic" },
    { path: "../../public/fonts/NeueMontreal-BoldItalic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-body-landing",
  display: "swap",
  // next/font preloads every file in the family. Regular and Medium are the hero body weights;
  // Light, Bold and italics stay in the same family so weight matching does not synthesize.
  preload: true,
})

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function ValidacionLayout({ children }: { children: ReactNode }) {
  const fontClasses = `${monument.variable} ${neue.variable}`
  return (
    <div className={`${fontClasses} mdk-validacion-root`}>
      <ValidacionFontScope classes={fontClasses} />
      <AttribCapture />
      {children}
    </div>
  )
}
