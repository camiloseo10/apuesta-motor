import { Flag, Gift, Trophy, Bike } from "lucide-react"
import { UltimosPronosticos } from "./components/ultimos-pronosticos"
import { MejoresCasasApuestas } from "./components/mejores-casas-apuestas"
import { MejoresPromociones } from "./components/mejores-promociones"

export default function Home() {
  return (
    <div className="space-y-0">
      {/* Hero Section - Estilo similar a la imagen de referencia */}
      <section className="bg-slate-900 py-12 md:py-16 w-full">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Contenido principal - 2/3 del ancho en desktop */}
            <div className="lg:col-span-2 space-y-6">
              <h1 className="hero-title text-4xl md:text-5xl font-bold tracking-normal">
                <span className="text-f1-red">Apuestas deportivas</span> <span className="text-white">en</span>
                <br />
                <span className="text-white">automovilismo: pronósticos, guías y bonos</span>
              </h1>

              <p className="text-white/90 text-lg">
                Accede a análisis actualizados, pronósticos de expertos y consejos prácticos que te permitirán tomar
                decisiones informadas en cada apuesta. Ya seas un principiante o un apostador experimentado,{" "}
                <span className="font-semibold">estamos aquí para guiarte en cada paso</span>.
              </p>

              <p className="text-white/80">
                Nuestro objetivo es que disfrutes aún más del automovilismo, apuestes con inteligencia y vivas la
                emoción de cada carrera como si estuvieras en el propio circuito.
              </p>
            </div>

            {/* Botones destacados - 1/3 del ancho en desktop, centrados verticalmente */}
            <div className="flex flex-col justify-center space-y-4 my-auto">
              <a
                href="/mejores-casas"
                className="block border-2 border-f1-red rounded-custom p-4 bg-slate-800/50 text-white hover:bg-slate-800 transition-colors"
              >
                <span className="text-f1-red mr-2">
                  <Trophy className="w-5 h-5 inline" />
                </span>
                <span className="font-medium nav-link">Mejores Casas de Apuestas</span>
              </a>

              <a
                href="/mejores-bonos"
                className="block border-2 border-f1-red rounded-custom p-4 bg-slate-800/50 text-white hover:bg-slate-800 transition-colors"
              >
                <span className="text-f1-red mr-2">
                  <Gift className="w-5 h-5 inline" />
                </span>
                <span className="font-medium nav-link">Mejores Bonos para Apostar</span>
              </a>

              <a
                href="/guia-apuestas-auto"
                className="block border-2 border-f1-red rounded-custom p-4 bg-slate-800/50 text-white hover:bg-slate-800 transition-colors"
              >
                <span className="text-f1-red mr-2">
                  <Flag className="w-5 h-5 inline" />
                </span>
                <span className="font-medium nav-link">Guía de Apuestas Automovilismo</span>
              </a>

              <a
                href="/guia-apuestas-motos"
                className="block border-2 border-f1-red rounded-custom p-4 bg-slate-800/50 text-white hover:bg-slate-800 transition-colors"
              >
                <span className="text-f1-red mr-2">
                  <Bike className="w-5 h-5 inline" />
                </span>
                <span className="font-medium nav-link">Guía de Apuestas Motos</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de contenido */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-custom border border-slate-200 p-6">
              <h2 className="text-xl font-bold mb-3">Próximas carreras</h2>
              <p className="text-slate-600">
                Consulta el calendario de las próximas competiciones y prepara tus apuestas
              </p>
            </div>

            <div className="rounded-custom border border-slate-200 p-6">
              <h2 className="text-xl font-bold mb-3">Mejores cuotas</h2>
              <p className="text-slate-600">Ofrecemos las mejores cuotas del mercado para todas las competiciones</p>
            </div>

            <div className="rounded-custom border border-slate-200 p-6">
              <h2 className="text-xl font-bold mb-3">Apuestas en vivo</h2>
              <p className="text-slate-600">Vive la emoción de las carreras y realiza tus apuestas en tiempo real</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Mejores Promociones */}
      <MejoresPromociones />

      {/* Sección de Últimos Pronósticos */}
      <UltimosPronosticos />

      {/* Sección de Mejores Casas de Apuestas */}
      <MejoresCasasApuestas />
    </div>
  )
}
