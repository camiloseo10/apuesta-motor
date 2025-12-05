import { getAllGuias } from "@/lib/api"
import Link from "next/link"
import Image from "next/image"
import { Book, ChevronRight } from "lucide-react"

export const revalidate = 3600 // Revalidar cada hora

export default async function GuiasPage() {
  const guias = await getAllGuias()

  return (
    <div className="bg-white">
      {/* Hero section */}
      <div className="bg-f1-blue py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="mb-4 text-4xl font-bold leading-tight md:text-5xl">Guías de Fórmula 1 y Apuestas</h1>
            <p className="text-xl text-slate-200">
              Todo lo que necesitas saber sobre la Fórmula 1 y cómo realizar apuestas exitosas en este emocionante
              deporte.
            </p>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="container mx-auto px-4 py-12">
        <section className="mb-16">
          <div className="mb-6 flex items-center">
            <Book className="mr-2 h-6 w-6 text-f1-red" />
            <h2 className="text-2xl font-bold text-slate-800">Todas nuestras guías</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {guias.map((guia) => (
              <Link
                key={guia.id}
                href={`/guias/${guia.slug}`}
                className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={guia.featuredImage?.node?.sourceUrl || "/placeholder.svg?height=200&width=300"}
                    alt={guia.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="mb-2 text-xl font-bold text-slate-800 group-hover:text-f1-red">{guia.title}</h3>
                  <p className="mb-4 text-sm text-slate-600">{guia.excerpt}</p>
                  <div className="flex items-center text-f1-red">
                    <span className="text-sm font-medium">Leer guía</span>
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA final */}
        <div className="rounded-lg bg-gradient-to-r from-f1-blue to-f1-blue/80 p-8 text-white">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">¿Listo para apostar en Fórmula 1?</h2>
            <p className="mb-6 text-lg text-slate-200">
              Ahora que tienes toda la información necesaria, es momento de poner en práctica tus conocimientos y
              disfrutar de la emoción de las{" "}
              <Link href="/apuestas" className="text-white font-bold hover:underline">
                apuestas en F1
              </Link>
              .
            </p>
            <Link
              href="/apuestas"
              className="inline-flex items-center rounded-md bg-f1-red px-6 py-3 text-base font-medium text-white transition-colors hover:bg-red-700"
            >
              Comenzar a apostar
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
