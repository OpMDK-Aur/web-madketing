import type { Metadata } from "next"
import "@/components/validacion/atmosphere.css"

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function ValidacionLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
