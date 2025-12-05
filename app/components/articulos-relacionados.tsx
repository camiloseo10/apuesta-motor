import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface Articulo {
  titulo: string
  slug: string
  imagen: string
  descripcion?: string
}

interface ArticulosRelacionadosProps {
  articulos: Articulo[]
  titulo?: string
}

export function ArticulosRelacionados({
  articulos = [],
  titulo = "Artículos relacionados",
}: ArticulosRelacionadosProps) {
  return (
    <div className="my-8 rounded-lg border border-slate-200 bg-slate-50 p-6">
      <h3 className="mb-4 text-xl font-bold text-slate-800">{titulo}</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.isArray(articulos) &&
          articulos.map((articulo, index) => (
            <div key={index} className="rounded-lg bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
              <Link href={`/guias/${articulo.slug}`}>
                <img
                  src={articulo.imagen || "/placeholder.svg"}
                  alt={articulo.titulo}
                  className="mb-3 h-40 w-full rounded-md object-cover"
                />
              </Link>
              <h4 className="mb-2 font-medium text-slate-800">
                <Link href={`/guias/${articulo.slug}`} className="hover:text-f1-red hover:underline">
                  {articulo.titulo}
                </Link>
              </h4>
              {articulo.descripcion && <p className="mb-3 text-sm text-slate-600">{articulo.descripcion}</p>}
              <Link
                href={`/guias/${articulo.slug}`}
                className="inline-flex items-center text-sm font-medium text-f1-red hover:underline"
              >
                Leer más <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          ))}
      </div>
    </div>
  )
}

export default ArticulosRelacionados
