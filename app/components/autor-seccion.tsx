import type React from "react"
import Image from "next/image"
import Link from "next/link"
import { Linkedin, FileText } from "lucide-react"
import { JuegoResponsable } from "./juego-responsable"

interface AutorProps {
  id: string
  nombre: string
  slug: string
  foto: string
  cargo: string
  biografia: string
  linkedin?: string
  twitter?: string
  especialidad: string
}

// Datos de ejemplo - en una implementación real, estos datos vendrían de una API o CMS
const autores: Record<string, AutorProps> = {
  carlos: {
    id: "carlos",
    nombre: "Carlos Martínez",
    slug: "carlos-martinez",
    foto: "/placeholder.svg?height=200&width=200&text=Carlos+M",
    cargo: "Analista Senior de Apuestas en Deportes de Motor",
    biografia:
      "Carlos Martínez cuenta con más de 15 años de experiencia en el mundo de las apuestas deportivas, especializado en competiciones de automovilismo como Fórmula 1, MotoGP y Rally. A lo largo de su carrera, ha desarrollado un profundo conocimiento de la industria, desde el funcionamiento de las casas de apuestas hasta las preferencias de los usuarios en distintos mercados. Carlos ha trabajado con diversas plataformas de apuestas online, enfocándose en el análisis estadístico y predictivo de carreras, siempre con un enfoque en el juego responsable. Su pasión por los deportes de motor lo ha llevado a explorar y analizar tendencias globales, adaptándolas a muchos mercados en España y América Latina, donde se ha convertido en una voz confiable y respetada. A través de su escritura, busca educar y orientar a los apostadores para que tomen decisiones informadas y disfruten de una experiencia de apuestas segura.",
    linkedin: "https://linkedin.com/in/carlosmartinez",
    twitter: "https://twitter.com/carlosmartinez",
    especialidad: "Fórmula 1 y Rally",
  },
  laura: {
    id: "laura",
    nombre: "Laura Rodríguez",
    slug: "laura-rodriguez",
    foto: "/placeholder.svg?height=200&width=200&text=Laura+R",
    cargo: "Experta en Apuestas de MotoGP",
    biografia:
      "Laura Rodríguez es una reconocida analista con más de 12 años de experiencia en el sector de apuestas deportivas, con especialización en MotoGP y otras competiciones de motociclismo. Su formación en estadística aplicada al deporte le ha permitido desarrollar modelos predictivos que han ayudado a miles de apostadores a mejorar sus resultados. Laura ha colaborado con las principales casas de apuestas especializadas en deportes de motor, aportando su visión única sobre las tendencias del mercado y las oportunidades de valor. Es conocida por su análisis detallado de pilotos, equipos y circuitos, así como por su capacidad para identificar apuestas con valor en mercados secundarios. Su objetivo es proporcionar a los lectores información clara, precisa y útil que les permita disfrutar de las apuestas de forma responsable y con mayores probabilidades de éxito.",
    linkedin: "https://linkedin.com/in/laurarodriguez",
    especialidad: "MotoGP y Superbikes",
  },
}

interface AutorSeccionProps {
  autorId?: string // Si no se proporciona, se muestra el autor por defecto (carlos)
  mostrarSeccion?: boolean // Nueva prop para controlar si se muestra la sección
}

export function AutorSeccion({ autorId = "carlos", mostrarSeccion = true }: AutorSeccionProps) {
  const autor = autores[autorId] || autores.carlos // Fallback al autor por defecto

  // Si mostrarSeccion es false, no renderizar nada
  if (!mostrarSeccion) {
    return null
  }

  // Verificación adicional de seguridad
  if (!autor) {
    return null
  }

  return (
    <section className="py-8 border-t border-slate-200 mt-8">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6">Autor</h2>

        <div className="rounded-lg border border-slate-200 p-6 bg-white shadow-sm">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Foto y nombre del autor */}
            <div className="flex flex-col items-center md:items-start">
              <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-2 border-f1-red">
                <Image
                  src={autor.foto || "/placeholder.svg"}
                  alt={autor.nombre}
                  width={128}
                  height={128}
                  className="object-cover"
                />
              </div>
              <div className="text-center md:text-left">
                <Link
                  href={`/autores/${autor.slug}`}
                  className="text-xl font-bold text-f1-blue hover:text-f1-red transition-colors"
                >
                  {autor.nombre}
                </Link>
                <p className="text-sm text-slate-600">{autor.cargo}</p>
              </div>

              {/* Redes sociales */}
              <div className="flex mt-4 space-x-2">
                {autor.linkedin && (
                  <a
                    href={autor.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5 text-slate-700" />
                  </a>
                )}
                {autor.twitter && (
                  <a
                    href={autor.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
                    aria-label="Twitter"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-slate-700"
                    >
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                    </svg>
                  </a>
                )}
              </div>
            </div>

            {/* Biografía */}
            <div className="flex-1">
              <p className="text-slate-700 text-base mb-4">
                {autor.nombre} es un profesional con{" "}
                <span className="font-semibold">
                  más de 15 años de experiencia en el mundo de las apuestas deportivas, especializado en competiciones
                  de automovilismo
                </span>{" "}
                como Fórmula 1, MotoGP y Rally.
              </p>
              <div className="space-y-3">
                {autor.biografia.split(". ").reduce((acc: React.ReactNode[], _, index, array) => {
                  // Agrupa las frases en párrafos de 2-3 frases
                  if (index % 3 === 0) {
                    const paragraph = array.slice(index, index + 3).join(". ") + (index + 3 < array.length ? "." : "")
                    if (paragraph.trim()) {
                      acc.push(
                        <p key={index} className="text-slate-700 text-base">
                          {paragraph}
                        </p>,
                      )
                    }
                  }
                  return acc
                }, [])}
              </div>
              <p className="text-slate-700 text-base">
                <span className="font-semibold">Especialidad:</span> {autor.especialidad}
              </p>

              {/* Botón para ver todas las entradas */}
              <div className="mt-6">
                <Link
                  href={`/autores/${autor.slug}/articulos`}
                  className="inline-flex items-center justify-center rounded-lg border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-5 py-2.5 text-base font-medium text-white transition-colors"
                >
                  <FileText className="w-5 h-5 mr-2" />
                  Ver todas las entradas
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Sección de Juego Responsable */}
        <JuegoResponsable />
      </div>
    </section>
  )
}

export default AutorSeccion
