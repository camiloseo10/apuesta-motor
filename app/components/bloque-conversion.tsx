import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface BloqueConversionProps {
  title?: string
  description?: string
  ctaText?: string
  ctaLink?: string
  type?: "primary" | "secondary" | "bonus"
  className?: string
  // Versiones en español
  titulo?: string
  descripcion?: string
  textoCTA?: string
  enlaceCTA?: string
  tipo?: "primario" | "secundario" | "bonus"
}

export function BloqueConversion({
  title,
  description,
  ctaText,
  ctaLink,
  type = "primary",
  className,
  // Versiones en español
  titulo,
  descripcion,
  textoCTA,
  enlaceCTA,
  tipo,
}: BloqueConversionProps) {
  // Usar las versiones en inglés o español según lo que se proporcione
  const finalTitle = title || titulo || ""
  const finalDescription = description || descripcion || ""
  const finalCtaText = ctaText || textoCTA || ""
  const finalCtaLink = ctaLink || enlaceCTA || "#"
  const finalType = type || (tipo === "primario" ? "primary" : tipo === "secundario" ? "secondary" : tipo) || "primary"

  return (
    <div
      className={cn(
        "my-8 rounded-lg border p-6 shadow-sm",
        finalType === "primary" && "border-f1-red/20 bg-gradient-to-r from-f1-red/5 to-f1-red/10",
        finalType === "secondary" && "border-f1-blue/20 bg-gradient-to-r from-f1-blue/5 to-f1-blue/10",
        finalType === "bonus" && "border-amber-500/20 bg-gradient-to-r from-amber-500/5 to-amber-500/10",
        className,
      )}
    >
      <h3 className="mb-2 text-xl font-bold text-slate-800">{finalTitle}</h3>
      <p className="mb-4 text-slate-600">{finalDescription}</p>
      <Link
        href={finalCtaLink}
        className={cn(
          "inline-flex items-center rounded-md px-4 py-2 text-sm font-medium text-white transition-colors",
          finalType === "primary" && "bg-f1-red hover:bg-red-700",
          finalType === "secondary" && "bg-f1-blue hover:bg-blue-800",
          finalType === "bonus" && "bg-amber-500 hover:bg-amber-600",
        )}
      >
        {finalCtaText}
        <ArrowRight className="ml-2 h-4 w-4" />
      </Link>
    </div>
  )
}

export default BloqueConversion
