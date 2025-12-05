import type React from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import MainLayout from "@/app/layouts/main-layout"

export const metadata: Metadata = {
  title: "Guías de Fórmula 1 y Apuestas | ApuestaMotor",
  description:
    "Guías completas sobre cómo apostar en Fórmula 1, estrategias, tipos de apuestas, bonos y todo lo que necesitas saber sobre el mundo de la F1.",
  openGraph: {
    title: "Guías de Fórmula 1 y Apuestas | ApuestaMotor",
    description:
      "Guías completas sobre cómo apostar en Fórmula 1, estrategias, tipos de apuestas, bonos y todo lo que necesitas saber sobre el mundo de la F1.",
    type: "website",
    locale: "es_ES",
  },
}

export default function GuiasLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Artículos más leídos (esto podría venir de una API o CMS en una implementación real)
  const articulos_populares = [
    {
      id: 1,
      titulo: "Cómo apostar en Fórmula 1: Guía completa para principiantes",
      slug: "como-apostar-formula-1",
      imagen: "/placeholder.svg?height=80&width=120",
      fecha: "10 abr 2023",
    },
    {
      id: 2,
      titulo: "Estrategias avanzadas para apuestas de F1",
      slug: "estrategias-apuestas-formula-1",
      imagen: "/placeholder.svg?height=80&width=120",
      fecha: "15 mar 2023",
    },
    {
      id: 3,
      titulo: "Mejores bonos para apuestas de Fórmula 1",
      slug: "bonos-apuestas-formula-1",
      imagen: "/placeholder.svg?height=80&width=120",
      fecha: "20 feb 2023",
    },
  ]

  return (
    <MainLayout>
      {/* Breadcrumbs */}
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center text-sm text-slate-600">
            <Link href="/" className="hover:text-f1-red hover:underline">
              Inicio
            </Link>
            <ChevronRight className="mx-1 h-3 w-3" />
            <Link href="/guias" className="hover:text-f1-red hover:underline">
              Guías
            </Link>
          </div>
        </div>
      </div>

      {/* Contenido principal con sidebar */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Contenido principal */}
          <div className="w-full lg:w-3/4">{children}</div>

          {/* Sidebar */}
          <div className="w-full lg:w-1/4">
            {/* Lo más leído */}
            <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="mb-4 border-b border-slate-200 pb-2 text-lg font-bold text-slate-800">Lo más leído</h3>
              <div className="space-y-4">
                {articulos_populares.map((articulo) => (
                  <div key={articulo.id} className="flex gap-3">
                    <div className="flex-shrink-0">
                      <Link href={`/guias/${articulo.slug}`}>
                        <img
                          src={articulo.imagen || "/placeholder.svg"}
                          alt={articulo.titulo}
                          className="h-16 w-24 rounded-md object-cover"
                        />
                      </Link>
                    </div>
                    <div className="flex flex-col">
                      <Link
                        href={`/guias/${articulo.slug}`}
                        className="font-medium text-slate-800 hover:text-f1-red hover:underline"
                      >
                        {articulo.titulo}
                      </Link>
                      <span className="text-xs text-slate-500">{articulo.fecha}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bonos destacados */}
            <div className="mt-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="mb-4 border-b border-slate-200 pb-2 text-lg font-bold text-slate-800">Bonos destacados</h3>
              <div className="space-y-4">
                <div className="rounded-md bg-slate-50 p-3">
                  <div className="flex items-center mb-2">
                    <div className="w-12 h-12 bg-gray-200 rounded-md mr-3 flex items-center justify-center">
                      <img src="/placeholder.svg?height=40&width=40" alt="Logo Bet365" className="max-w-full" />
                    </div>
                    <div className="font-medium text-slate-800">Bet365</div>
                  </div>
                  <div className="mb-2 text-sm text-slate-600">Hasta 100€ en créditos de apuesta</div>
                  <Link
                    href="/bonos/bet365"
                    className="block rounded bg-[#000E2F] px-3 py-1 text-center text-sm font-medium text-white hover:bg-f1-red"
                  >
                    Obtener bono
                  </Link>
                </div>
                <div className="rounded-md bg-slate-50 p-3">
                  <div className="flex items-center mb-2">
                    <div className="w-12 h-12 bg-gray-200 rounded-md mr-3 flex items-center justify-center">
                      <img src="/placeholder.svg?height=40&width=40" alt="Logo William Hill" className="max-w-full" />
                    </div>
                    <div className="font-medium text-slate-800">William Hill</div>
                  </div>
                  <div className="mb-2 text-sm text-slate-600">Apuesta 10€ y recibe 30€ en apuestas gratis</div>
                  <Link
                    href="/bonos/william-hill"
                    className="block rounded bg-[#000E2F] px-3 py-1 text-center text-sm font-medium text-white hover:bg-f1-red"
                  >
                    Obtener bono
                  </Link>
                </div>
              </div>
            </div>

            {/* Próximas carreras */}
            <div className="mt-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="mb-4 border-b border-slate-200 pb-2 text-lg font-bold text-slate-800">
                Próximas carreras
              </h3>
              <div className="space-y-3">
                <div className="rounded-md bg-slate-50 p-3">
                  <div className="flex items-center mb-2">
                    <div className="w-8 h-6 bg-gray-200 rounded mr-2 flex items-center justify-center overflow-hidden">
                      <img src="/placeholder.svg?height=24&width=32" alt="Bandera de España" className="max-w-full" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-800">GP de España</div>
                      <div className="text-xs text-slate-500">23 Jun 2023</div>
                    </div>
                  </div>
                  <Link
                    href="/pronosticos/gp-espana"
                    className="block rounded bg-[#000E2F] px-3 py-1 text-center text-sm font-medium text-white hover:bg-f1-red"
                  >
                    Ver pronósticos
                  </Link>
                </div>
                <div className="rounded-md bg-slate-50 p-3">
                  <div className="flex items-center mb-2">
                    <div className="w-8 h-6 bg-gray-200 rounded mr-2 flex items-center justify-center overflow-hidden">
                      <img src="/placeholder.svg?height=24&width=32" alt="Bandera de Austria" className="max-w-full" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-800">GP de Austria</div>
                      <div className="text-xs text-slate-500">30 Jun 2023</div>
                    </div>
                  </div>
                  <Link
                    href="/pronosticos/gp-austria"
                    className="block rounded bg-[#000E2F] px-3 py-1 text-center text-sm font-medium text-white hover:bg-f1-red"
                  >
                    Ver pronósticos
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
