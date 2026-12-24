import type { Metadata } from "next"
import { S3EcommerceLanding } from "@/components/validacion/s3-ecommerce-landing"

export const metadata: Metadata = {
  title: "Ecommerce pago por resultados | Validación | MDK",
  description: "El ROAS de tu reporte y las ventas de tu tienda cuentan historias distintas.",
  robots: { index: false, follow: false },
}

export default function EcommerceResultadosPage() {
  return <S3EcommerceLanding />
}
