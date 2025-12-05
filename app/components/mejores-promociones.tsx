import Image from "next/image"
import Link from "next/link"
import { Calendar } from "lucide-react"

interface PromocionProps {
  id: string
  titulo: string
  descripcion: string
  casaApuesta: string
  logo: string
  imagen: string
  autor: string
  fecha: string
  enlace: string
  relacionado: string
  color: string
}

const promocionesMotor: PromocionProps[] = [
  {
    id: "1",
    titulo: "Bono F1 BetMotor: ¡100€ para apostar en el GP de Mónaco!",
    descripcion: "Consigue hasta 100€ en apuestas gratuitas para el Gran Premio más emblemático del calendario",
    casaApuesta: "BetMotor",
    logo: "/placeholder.svg?height=40&width=120",
    imagen: "/placeholder.svg?height=200&width=400",
    autor: "Carlos Sainz",
    fecha: "15 abril 2025",
    enlace: "/promociones/betmotor-monaco",
    relacionado: "Fórmula 1",
    color: "from-red-600/20 to-blue-900/40",
  },
  {
    id: "2",
    titulo: "SpeedBet: Apuesta sin riesgo en la clasificación de MotoGP",
    descripcion: "Si tu piloto no consigue la pole, te devolvemos el importe de tu apuesta hasta 50€",
    casaApuesta: "SpeedBet",
    logo: "/placeholder.svg?height=40&width=120",
    imagen: "/placeholder.svg?height=200&width=400",
    autor: "Marc Márquez",
    fecha: "12 abril 2025",
    enlace: "/promociones/speedbet-motogp",
    relacionado: "MotoGP",
    color: "from-yellow-600/20 to-red-900/40",
  },
  {
    id: "3",
    titulo: "RacingOdds: Multiplica x3 tus ganancias en el Rally de Finlandia",
    descripcion: "Apuesta al ganador y multiplica tus ganancias si lidera de principio a fin",
    casaApuesta: "RacingOdds",
    logo: "/placeholder.svg?height=40&width=120",
    imagen: "/placeholder.svg?height=200&width=400",
    autor: "Carlos Sainz",
    fecha: "10 abril 2025",
    enlace: "/promociones/racingodds-rally",
    relacionado: "Rally",
    color: "from-green-600/20 to-blue-900/40",
  },
]

export function MejoresPromociones() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black text-center mb-6">
          ¡Aprovecha las mejores promociones para apostar en deportes de motor!
        </h2>

        <div className="text-center mb-10 max-w-4xl mx-auto">
          <p className="text-slate-700">
            Descubre las <span className="font-bold text-f1-red">promociones más destacadas</span> de las principales
            casas de apuestas y maximiza tus ganancias en cada carrera.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {promocionesMotor.map((promocion) => (
            <Link
              href={promocion.enlace}
              key={promocion.id}
              className="group block overflow-hidden rounded-custom border border-slate-200 bg-white hover:shadow-md transition-shadow"
            >
              <div className="relative h-48 bg-slate-900 overflow-hidden">
                {/* Fondo con efecto de oscurecimiento y gradiente */}
                <div className="absolute inset-0 bg-slate-900/70 z-10"></div>

                {/* Placeholder con gradiente personalizado */}
                <div className={`absolute inset-0 bg-gradient-to-br ${promocion.color} z-5`}></div>

                {/* Elementos decorativos para simular coches/motos */}
                <div className="absolute bottom-0 right-0 w-32 h-32 opacity-20 z-5">
                  <Image
                    src="/placeholder.svg?height=128&width=128"
                    alt=""
                    width={128}
                    height={128}
                    className="object-contain"
                  />
                </div>

                {/* Logo de casa de apuestas */}
                <div className="absolute top-3 left-3 z-20 bg-white/90 px-3 py-1.5 rounded-custom">
                  <Image
                    src={promocion.logo || "/placeholder.svg?height=40&width=120"}
                    alt={promocion.casaApuesta}
                    width={120}
                    height={40}
                    className="h-6 w-auto object-contain"
                  />
                </div>

                {/* Etiqueta de competición relacionada */}
                <div className="absolute top-3 right-3 text-sm font-medium text-white bg-f1-red px-3 py-1.5 rounded z-20">
                  {promocion.relacionado}
                </div>

                {/* Título de la promoción */}
                <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                  <h3 className="text-lg font-bold text-white group-hover:text-f1-red transition-colors">
                    {promocion.titulo}
                  </h3>
                </div>
              </div>

              <div className="p-4">
                <p className="text-base text-slate-700 mb-3 line-clamp-2">{promocion.descripcion}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-slate-600">
                    <span>{promocion.autor}</span>
                    <span className="mx-2">•</span>
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{promocion.fecha}</span>
                  </div>
                  <span className="text-sm font-medium text-f1-red group-hover:underline">Ver promoción</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
