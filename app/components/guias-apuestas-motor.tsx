import type React from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Calendar,
  ChevronRight,
  Award,
  TrendingUp,
  Zap,
  Shield,
  Target,
  Compass,
  Clock,
  Trophy,
  DollarSign,
  Lightbulb,
  Flag,
} from "lucide-react"

interface GuiaApuestaProps {
  id: string
  titulo: string
  slug: string
  descripcion: string
  imagen: string
  icono: React.ReactNode
  autor: string
  fecha: string
  categoria: string
}

const guiasApuestas: GuiaApuestaProps[] = [
  {
    id: "1",
    titulo: "Las mejores estrategias para apostar en Fórmula 1 en 2025",
    slug: "estrategias-apuestas-formula1-2025",
    descripcion:
      "Descubre las estrategias más efectivas para maximizar tus ganancias en las apuestas de F1 esta temporada",
    imagen: "/placeholder.svg?height=300&width=500&text=Estrategias+F1",
    icono: <TrendingUp className="h-5 w-5" />,
    autor: "Carlos Sainz",
    fecha: "15 abril 2025",
    categoria: "Fórmula 1",
  },
  {
    id: "2",
    titulo: "Guía completa: Cómo analizar estadísticas para apuestas en MotoGP",
    slug: "analisis-estadisticas-motogp",
    descripcion: "Aprende a interpretar datos clave que te darán ventaja al apostar en carreras de MotoGP",
    imagen: "/placeholder.svg?height=300&width=500&text=Estadísticas+MotoGP",
    icono: <Target className="h-5 w-5" />,
    autor: "Marc Márquez",
    fecha: "12 abril 2025",
    categoria: "MotoGP",
  },
  {
    id: "3",
    titulo: "10 consejos expertos para apostar en Rally con éxito",
    slug: "consejos-apuestas-rally",
    descripcion: "Estrategias probadas por expertos para mejorar tus resultados en apuestas de Rally y WRC",
    imagen: "/placeholder.svg?height=300&width=500&text=Consejos+Rally",
    icono: <Compass className="h-5 w-5" />,
    autor: "Carlos Sainz Sr.",
    fecha: "8 abril 2025",
    categoria: "Rally",
  },
  {
    id: "4",
    titulo: "Cómo identificar valor en las cuotas de apuestas de automovilismo",
    slug: "valor-cuotas-automovilismo",
    descripcion: "Técnicas avanzadas para encontrar valor real en las cuotas y maximizar tu ROI a largo plazo",
    imagen: "/placeholder.svg?height=300&width=500&text=Valor+en+Cuotas",
    icono: <Award className="h-5 w-5" />,
    autor: "Fernando Alonso",
    fecha: "5 abril 2025",
    categoria: "General",
  },
  {
    id: "5",
    titulo: "Apuestas en vivo: Maximiza tus ganancias durante las carreras",
    slug: "apuestas-vivo-carreras",
    descripcion: "Guía definitiva para aprovechar las oportunidades que surgen durante el transcurso de una carrera",
    imagen: "/placeholder.svg?height=300&width=500&text=Apuestas+en+Vivo",
    icono: <Zap className="h-5 w-5" />,
    autor: "Lewis Hamilton",
    fecha: "2 abril 2025",
    categoria: "En vivo",
  },
  {
    id: "6",
    titulo: "Gestión de bankroll: La clave del éxito en apuestas de motor",
    slug: "gestion-bankroll-apuestas-motor",
    descripcion: "Aprende a administrar tu capital de manera efectiva para obtener beneficios consistentes",
    imagen: "/placeholder.svg?height=300&width=500&text=Gestión+Bankroll",
    icono: <Shield className="h-5 w-5" />,
    autor: "Max Verstappen",
    fecha: "28 marzo 2025",
    categoria: "Bankroll",
  },
]

export function GuiasApuestasMotor() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black text-center mb-6">Guías sobre apuestas en deportes de motor</h2>

        <div className="text-center mb-10 max-w-4xl mx-auto">
          <p className="text-slate-700 mb-4">
            Explora nuestras{" "}
            <span className="font-bold text-f1-red">guías especializadas en apuestas de automovilismo</span> y
            conviértete en un experto en este apasionante mundo. Aquí te ofrecemos análisis detallados, estadísticas
            actualizadas y consejos prácticos para que tomes las decisiones más acertadas en cada carrera.
          </p>
          <p className="text-slate-700">
            Desde la Fórmula 1 hasta MotoGP, Rally y NASCAR, nuestras guías te proporcionan toda la información clave
            que necesitas para apostar con confianza y estar siempre un paso por delante.{" "}
            <span className="font-bold">¡Prepárate para dominar las apuestas en deportes de motor!</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {guiasApuestas.map((guia) => (
            <Link
              href={`/guias/${guia.slug}`}
              key={guia.id}
              className="group block overflow-hidden rounded-custom border border-slate-200 bg-white hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100">
                {/* Imagen de fondo */}
                <div className="absolute inset-0">
                  <Image src={guia.imagen || "/placeholder.svg"} alt={guia.titulo} fill className="object-cover" />
                </div>

                {/* Overlay para mejorar legibilidad del texto */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10"></div>

                {/* Categoría con icono */}
                <div className="absolute top-3 right-3 flex items-center gap-1.5 text-sm font-medium text-white bg-f1-red px-3 py-1.5 rounded-full z-20">
                  {guia.categoria === "Fórmula 1" && <Flag className="h-4 w-4" />}
                  {guia.categoria === "MotoGP" && <Zap className="h-4 w-4" />}
                  {guia.categoria === "Rally" && <Compass className="h-4 w-4" />}
                  {guia.categoria === "General" && <Lightbulb className="h-4 w-4" />}
                  {guia.categoria === "En vivo" && <Clock className="h-4 w-4" />}
                  {guia.categoria === "Bankroll" && <DollarSign className="h-4 w-4" />}
                  {guia.categoria}
                </div>

                {/* Icono decorativo */}
                <div className="absolute bottom-3 right-3 text-white/70 z-20">{guia.icono}</div>

                {/* Título de la guía */}
                <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                  <h3 className="text-xl font-bold text-white leading-tight group-hover:translate-y-[-3px] transition-transform duration-300">
                    {guia.titulo}
                  </h3>
                </div>
              </div>

              <div className="p-4">
                <p className="text-base text-slate-700 mb-4 line-clamp-2">{guia.descripcion}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-slate-600">
                    <span className="flex items-center gap-1.5">
                      <Trophy className="h-4 w-4 text-f1-red" />
                      <span className="font-medium">{guia.autor}</span>
                    </span>
                    <span className="mx-2">•</span>
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1 text-slate-500" />
                      <span>{guia.fecha}</span>
                    </span>
                  </div>
                  <span className="text-sm font-medium text-f1-red group-hover:underline flex items-center">
                    Leer más
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/guias-apuestas"
            className="inline-flex items-center justify-center rounded-custom border-2 border-f1-blue hover:border-f1-red bg-f1-blue hover:bg-f1-red px-7 py-3.5 text-base font-medium text-white transition-colors"
          >
            Ver más guías
            <ChevronRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
