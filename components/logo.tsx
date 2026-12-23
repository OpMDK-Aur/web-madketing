import Image from "next/image"

interface LogoProps {
  className?: string
  variant?: "full" | "icon"
}

export function Logo({ 
  className = "", 
  variant = "full"
}: LogoProps) {
  return (
    <Image
      src="/logo-mdk.png"
      alt="MDK - Tech Sales Company"
      width={120}
      height={40}
      className={className || "h-10 w-auto"}
      priority
    />
  )
}
