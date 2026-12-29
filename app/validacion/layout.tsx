import type { Metadata } from "next"
import { Syncopate } from "next/font/google"
import "@/components/validacion/atmosphere.css"

const syncopate = Syncopate({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-display-landing",
})

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function ValidacionLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <div className={`${syncopate.variable} mdk-validacion-root`}>{children}</div>
}
