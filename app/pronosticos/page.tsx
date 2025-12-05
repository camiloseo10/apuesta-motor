import Link from "next/link"
import Image from "next/image"
import {
  Calendar,
  ChevronRight,
  TrendingUp,
  Star,
  DollarSign,
  Clock,
  Zap,
  Award,
  BarChart2,
  Target,
  AlertTriangle,
  ExternalLink,
  Flag,
  Gift,
} from "lucide-react"
import MainLayout from "../layouts/main-layout"

export default function PronosticosPage() {
  return (
    <MainLayout autorId="carlos">
      <div className="bg-slate-900 py-12 md:py-16 w-full">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="hero-title text-4xl md:text-5xl font-bold tracking-normal mb-6">
              <span className="text-f1-red">Pronósticos</span> <span className="text-white">de automovilismo</span>
            </h1>
            <p className="text-white/90 text-lg mb-4">
              Accede a los análisis más precisos y <span className="font-semibold">pronósticos actualizados</span> para
              todas las competiciones de motor. Nuestros expertos analizan cada detalle para ofrecerte las mejores
              predicciones.
            </p>
          </div>
        </div>
      </div>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Pronósticos destacados para los próximos eventos</h2>

          <div className="overflow-x-auto mb-8">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-100">
                  <th className="p-4 text-left font-semibold border-b border-slate-200">Evento</th>
                  <th className="p-4 text-left font-semibold border-b border-slate-200">Fecha</th>
                  <th className="p-4 text-left font-semibold border-b border-slate-200">Pronóstico</th>
                  <th className="p-4 text-left font-semibold border-b border-slate-200">Cuota</th>
                  <th className="p-4 text-left font-semibold border-b border-slate-200">Confianza</th>
                  <th className="p-4 text-left font-semibold border-b border-slate-200">Casa de apuestas</th>
                  <th className="p-4 text-left font-semibold border-b border-slate-200">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50">
                  <td className="p-4">
                    <div className="flex items-center">
                      <Flag className="h-5 w-5 text-f1-red mr-2" />
                      <div>
                        <span className="font-medium block">GP de Mónaco</span>
                        <span className="text-sm text-slate-600">Fórmula 1</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-slate-500 mr-2" />
                      <span>21/04/2025</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="font-medium">Verstappen ganador</span>
                  </td>
                  <td className="p-4">
                    <span className="text-lg font-bold text-green-600">2.10</span>
                  </td>
                  <td className="p-4">
                    <div className="flex">
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-slate-300" />
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center">
                      <Image
                        src="/placeholder.svg?height=30&width=80"
                        alt="BetMotor"
                        width={80}
                        height={30}
                        className="h-6 w-auto"
                      />
                    </div>
                  </td>
                  <td className="p-4">
                    <Link
                      href="/pronosticos/gp-monaco-f1-2025"
                      className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                    >
                      Ver análisis
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-4">
                    <div className="flex items-center">
                      <Zap className="h-5 w-5 text-f1-red mr-2" />
                      <div>
                        <span className="font-medium block">GP de Jerez</span>
                        <span className="text-sm text-slate-600">MotoGP</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-slate-500 mr-2" />
                      <span>14/04/2025</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="font-medium">Márquez podio</span>
                  </td>
                  <td className="p-4">
                    <span className="text-lg font-bold text-green-600">1.85</span>
                  </td>
                  <td className="p-4">
                    <div className="flex">
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center">
                      <Image
                        src="/placeholder.svg?height=30&width=80"
                        alt="SpeedBet"
                        width={80}
                        height={30}
                        className="h-6 w-auto"
                      />
                    </div>
                  </td>
                  <td className="p-4">
                    <Link
                      href="/pronosticos/gp-jerez-motogp-2025"
                      className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                    >
                      Ver análisis
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-4">
                    <div className="flex items-center">
                      <Flag className="h-5 w-5 text-f1-red mr-2" />
                      <div>
                        <span className="font-medium block">Rally de Finlandia</span>
                        <span className="text-sm text-slate-600">WRC</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-slate-500 mr-2" />
                      <span>07/04/2025</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="font-medium">Tänak ganador</span>
                  </td>
                  <td className="p-4">
                    <span className="text-lg font-bold text-green-600">3.50</span>
                  </td>
                  <td className="p-4">
                    <div className="flex">
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-slate-300" />
                      <Star className="h-4 w-4 text-slate-300" />
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center">
                      <Image
                        src="/placeholder.svg?height=30&width=80"
                        alt="RacingOdds"
                        width={80}
                        height={30}
                        className="h-6 w-auto"
                      />
                    </div>
                  </td>
                  <td className="p-4">
                    <Link
                      href="/pronosticos/rally-finlandia-wrc-2025"
                      className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                    >
                      Ver análisis
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-slate-50 p-6 rounded-custom border border-slate-200 mb-12">
            <div className="flex items-center mb-4">
              <TrendingUp className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Bonos especiales para estos pronósticos</h3>
            </div>
            <p className="text-slate-700 mb-6">
              Aprovecha estas <strong>ofertas exclusivas</strong> para maximizar tus ganancias en los próximos eventos
              de motor. Estos bonos están disponibles por tiempo limitado.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-custom border border-slate-200 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    <Gift className="h-5 w-5 text-f1-red mr-2" />
                    <h4 className="font-semibold">Bono sin riesgo</h4>
                  </div>
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">
                    EXCLUSIVO
                  </span>
                </div>
                <div className="mb-3">
                  <Image
                    src="/placeholder.svg?height=40&width=120"
                    alt="BetMotor"
                    width={120}
                    height={40}
                    className="h-8 w-auto"
                  />
                </div>
                <p className="text-slate-700 mb-3">
                  <strong>Apuesta sin riesgo hasta 50€</strong> en el GP de Mónaco. Si pierdes, recuperas tu dinero.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">
                    Código: <strong>MOTOR50</strong>
                  </span>
                  <Link
                    href="/bonos/betmotor-monaco"
                    className="inline-flex items-center text-f1-red hover:underline text-sm font-medium"
                  >
                    Obtener bono
                    <ExternalLink className="ml-1 h-3 w-3" />
                  </Link>
                </div>
              </div>

              <div className="bg-white p-5 rounded-custom border border-slate-200 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    <Gift className="h-5 w-5 text-f1-red mr-2" />
                    <h4 className="font-semibold">Cuotas mejoradas</h4>
                  </div>
                  <span className="bg-amber-100 text-amber-800 text-xs font-medium px-2.5 py-1 rounded-full">
                    POPULAR
                  </span>
                </div>
                <div className="mb-3">
                  <Image
                    src="/placeholder.svg?height=40&width=120"
                    alt="SpeedBet"
                    width={120}
                    height={40}
                    className="h-8 w-auto"
                  />
                </div>
                <p className="text-slate-700 mb-3">
                  <strong>Cuotas aumentadas</strong> para los favoritos en MotoGP. Verstappen ganador a{" "}
                  <strong>cuota 3.00</strong> (antes 2.10).
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">
                    Código: <strong>BOOST3X</strong>
                  </span>
                  <Link
                    href="/bonos/speedbet-motogp"
                    className="inline-flex items-center text-f1-red hover:underline text-sm font-medium"
                  >
                    Obtener bono
                    <ExternalLink className="ml-1 h-3 w-3" />
                  </Link>
                </div>
              </div>

              <div className="bg-white p-5 rounded-custom border border-slate-200 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    <Gift className="h-5 w-5 text-f1-red mr-2" />
                    <h4 className="font-semibold">Cashback Rally</h4>
                  </div>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1 rounded-full">NUEVO</span>
                </div>
                <div className="mb-3">
                  <Image
                    src="/placeholder.svg?height=40&width=120"
                    alt="RacingOdds"
                    width={120}
                    height={40}
                    className="h-8 w-auto"
                  />
                </div>
                <p className="text-slate-700 mb-3">
                  <strong>25% de cashback</strong> en tus apuestas al Rally de Finlandia si tu piloto abandona en las
                  primeras 3 etapas.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">
                    Código: <strong>RALLY25</strong>
                  </span>
                  <Link
                    href="/bonos/racingodds-rally"
                    className="inline-flex items-center text-f1-red hover:underline text-sm font-medium"
                  >
                    Obtener bono
                    <ExternalLink className="ml-1 h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-bold mb-6">Mejores casas de apuestas para pronósticos de motor</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-white rounded-custom border border-slate-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                    1
                  </div>
                  <Image
                    src="/placeholder.svg?height=40&width=120"
                    alt="BetMotor"
                    width={120}
                    height={40}
                    className="h-8 w-auto"
                  />
                </div>
                <div className="flex">
                  <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                  <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                  <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                  <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                  <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                </div>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold mb-2">Puntos fuertes:</h4>
                <ul className="space-y-1">
                  <li className="flex items-start">
                    <span className="text-f1-red mr-2">•</span>
                    <span className="text-slate-700">
                      <strong>Análisis detallados</strong> de cada carrera
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-f1-red mr-2">•</span>
                    <span className="text-slate-700">
                      Más de 150 <strong>mercados de apuestas</strong> por evento
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-f1-red mr-2">•</span>
                    <span className="text-slate-700">
                      <strong>Streaming en vivo</strong> de algunas competiciones
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-sm text-slate-600">Bono de bienvenida:</span>
                  <span className="font-bold text-lg">100% hasta 100€</span>
                </div>
                <Link
                  href="/casas-apuestas/betmotor"
                  className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                >
                  Registrarse
                  <ExternalLink className="ml-1.5 h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-custom border border-slate-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                    2
                  </div>
                  <Image
                    src="/placeholder.svg?height=40&width=120"
                    alt="SpeedBet"
                    width={120}
                    height={40}
                    className="h-8 w-auto"
                  />
                </div>
                <div className="flex">
                  <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                  <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                  <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                  <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                  <Star className="h-4 w-4 text-slate-300" />
                </div>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold mb-2">Puntos fuertes:</h4>
                <ul className="space-y-1">
                  <li className="flex items-start">
                    <span className="text-f1-red mr-2">•</span>
                    <span className="text-slate-700">
                      <strong>Mejores cuotas</strong> para MotoGP
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-f1-red mr-2">•</span>
                    <span className="text-slate-700">
                      Apuestas especiales para <strong>clasificaciones</strong>
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-f1-red mr-2">•</span>
                    <span className="text-slate-700">
                      <strong>Cashback</strong> en apuestas combinadas
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-sm text-slate-600">Bono de bienvenida:</span>
                  <span className="font-bold text-lg">Apuesta 10€, juega con 30€</span>
                </div>
                <Link
                  href="/casas-apuestas/speedbet"
                  className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                >
                  Registrarse
                  <ExternalLink className="ml-1.5 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-custom border border-slate-200 p-6 mb-12">
            <div className="flex items-center mb-4">
              <BarChart2 className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Estadísticas clave para tus pronósticos</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-lg mb-3">Fórmula 1 - Últimas 5 carreras</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-100">
                        <th className="p-2 text-left font-semibold">Piloto</th>
                        <th className="p-2 text-center font-semibold">Victorias</th>
                        <th className="p-2 text-center font-semibold">Podios</th>
                        <th className="p-2 text-center font-semibold">Poles</th>
                        <th className="p-2 text-center font-semibold">V. Rápidas</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <td className="p-2 font-medium">Verstappen</td>
                        <td className="p-2 text-center">3</td>
                        <td className="p-2 text-center">5</td>
                        <td className="p-2 text-center">4</td>
                        <td className="p-2 text-center">3</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-medium">Norris</td>
                        <td className="p-2 text-center">1</td>
                        <td className="p-2 text-center">3</td>
                        <td className="p-2 text-center">0</td>
                        <td className="p-2 text-center">1</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-medium">Leclerc</td>
                        <td className="p-2 text-center">1</td>
                        <td className="p-2 text-center">3</td>
                        <td className="p-2 text-center">1</td>
                        <td className="p-2 text-center">1</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-medium">Hamilton</td>
                        <td className="p-2 text-center">0</td>
                        <td className="p-2 text-center">2</td>
                        <td className="p-2 text-center">0</td>
                        <td className="p-2 text-center">0</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-lg mb-3">MotoGP - Últimas 5 carreras</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-100">
                        <th className="p-2 text-left font-semibold">Piloto</th>
                        <th className="p-2 text-center font-semibold">Victorias</th>
                        <th className="p-2 text-center font-semibold">Podios</th>
                        <th className="p-2 text-center font-semibold">Poles</th>
                        <th className="p-2 text-center font-semibold">V. Rápidas</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <td className="p-2 font-medium">Bagnaia</td>
                        <td className="p-2 text-center">2</td>
                        <td className="p-2 text-center">4</td>
                        <td className="p-2 text-center">3</td>
                        <td className="p-2 text-center">2</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-medium">Márquez</td>
                        <td className="p-2 text-center">2</td>
                        <td className="p-2 text-center">3</td>
                        <td className="p-2 text-center">1</td>
                        <td className="p-2 text-center">2</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-medium">Martín</td>
                        <td className="p-2 text-center">1</td>
                        <td className="p-2 text-center">4</td>
                        <td className="p-2 text-center">1</td>
                        <td className="p-2 text-center">1</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-medium">Quartararo</td>
                        <td className="p-2 text-center">0</td>
                        <td className="p-2 text-center">1</td>
                        <td className="p-2 text-center">0</td>
                        <td className="p-2 text-center">0</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link
                href="/estadisticas"
                className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-white hover:bg-slate-50 px-5 py-2.5 text-sm font-medium text-f1-blue transition-colors"
              >
                Ver estadísticas completas
                <ChevronRight className="ml-1.5 h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="bg-slate-50 rounded-custom border border-slate-200 p-6 mb-12">
            <div className="flex items-center mb-4">
              <Target className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Consejos para aprovechar nuestros pronósticos</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <Award className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Compara cuotas</h4>
                </div>
                <p className="text-slate-700">
                  No te conformes con la primera casa de apuestas. <strong>Compara las cuotas</strong> entre diferentes
                  operadores para maximizar tus ganancias potenciales. Una diferencia de 0.20 en la cuota puede suponer
                  un 10% más de beneficio.
                </p>
              </div>

              <div className="bg-white p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <Clock className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Timing perfecto</h4>
                </div>
                <p className="text-slate-700">
                  El <strong>momento de realizar tu apuesta</strong> es crucial. Las cuotas suelen ser más favorables
                  antes de los entrenamientos libres, pero también pueden surgir oportunidades tras la clasificación
                  cuando se confirman las posiciones de salida.
                </p>
              </div>

              <div className="bg-white p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <AlertTriangle className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Gestión de bankroll</h4>
                </div>
                <p className="text-slate-700">
                  Establece un <strong>presupuesto específico</strong> para tus apuestas y no te desvíes. Recomendamos
                  no apostar más del 5% de tu bankroll en una sola predicción, independientemente de lo "segura" que
                  parezca.
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-custom">
              <div className="flex items-start">
                <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5 mr-3 flex-shrink-0" />
                <p className="text-amber-800 text-sm">
                  Recuerda que nuestros pronósticos son orientativos y están basados en análisis estadísticos y la
                  experiencia de nuestros expertos. Sin embargo, en los deportes de motor intervienen muchos factores
                  impredecibles. <strong>Apuesta siempre con responsabilidad</strong>.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-custom border border-slate-200 p-6 mb-12">
            <div className="flex items-center mb-6">
              <Calendar className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Próximos eventos con pronósticos disponibles</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link href="/pronosticos/gp-monaco-f1-2025" className="block group">
                <div className="relative h-48 bg-slate-900 rounded-t-custom overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent z-10"></div>
                  <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=600')] bg-cover bg-center opacity-70"></div>
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="bg-f1-red text-white text-sm font-medium px-2.5 py-1 rounded-full mb-2 inline-block">
                      21/04/2025
                    </span>
                    <h4 className="text-white text-xl font-bold">GP de Mónaco</h4>
                    <p className="text-white/80">Fórmula 1</p>
                  </div>
                </div>
                <div className="p-4 border border-t-0 border-slate-200 rounded-b-custom group-hover:bg-slate-50 transition-colors">
                  <p className="text-slate-700 mb-3">
                    Análisis completo del circuito urbano más emblemático con pronósticos para clasificación y carrera.
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">12 mercados analizados</span>
                    <span className="text-sm font-medium text-f1-red group-hover:underline flex items-center">
                      Ver pronósticos
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>

              <Link href="/pronosticos/gp-jerez-motogp-2025" className="block group">
                <div className="relative h-48 bg-slate-900 rounded-t-custom overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent z-10"></div>
                  <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=600')] bg-cover bg-center opacity-70"></div>
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="bg-f1-red text-white text-sm font-medium px-2.5 py-1 rounded-full mb-2 inline-block">
                      14/04/2025
                    </span>
                    <h4 className="text-white text-xl font-bold">GP de Jerez</h4>
                    <p className="text-white/80">MotoGP</p>
                  </div>
                </div>
                <div className="p-4 border border-t-0 border-slate-200 rounded-b-custom group-hover:bg-slate-50 transition-colors">
                  <p className="text-slate-700 mb-3">
                    Predicciones para la carrera española con foco en el duelo entre Márquez y Bagnaia.
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">9 mercados analizados</span>
                    <span className="text-sm font-medium text-f1-red group-hover:underline flex items-center">
                      Ver pronósticos
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>

              <Link href="/pronosticos/rally-finlandia-wrc-2025" className="block group">
                <div className="relative h-48 bg-slate-900 rounded-t-custom overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent z-10"></div>
                  <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=600')] bg-cover bg-center opacity-70"></div>
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="bg-f1-red text-white text-sm font-medium px-2.5 py-1 rounded-full mb-2 inline-block">
                      07/04/2025
                    </span>
                    <h4 className="text-white text-xl font-bold">Rally de Finlandia</h4>
                    <p className="text-white/80">WRC</p>
                  </div>
                </div>
                <div className="p-4 border border-t-0 border-slate-200 rounded-b-custom group-hover:bg-slate-50 transition-colors">
                  <p className="text-slate-700 mb-3">
                    Análisis de los tramos más rápidos del calendario con pronósticos para cada etapa.
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">7 mercados analizados</span>
                    <span className="text-sm font-medium text-f1-red group-hover:underline flex items-center">
                      Ver pronósticos
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/calendario"
                className="inline-flex items-center justify-center rounded-custom border-2 border-f1-blue hover:border-f1-red bg-f1-blue hover:bg-f1-red px-6 py-3 text-base font-medium text-white transition-colors"
              >
                Ver calendario completo
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-custom border border-slate-200 p-6 mb-12">
            <div className="flex items-center mb-4">
              <DollarSign className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Recursos adicionales para tus apuestas</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                href="/guias-apuestas/formula1"
                className="flex flex-col p-5 rounded-custom border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center mb-3">
                  <Flag className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Guía de apuestas F1</h4>
                </div>
                <p className="text-slate-700 mb-4 flex-grow">
                  Todo lo que necesitas saber para apostar con éxito en Fórmula 1: mercados, estrategias y consejos.
                </p>
                <span className="text-sm font-medium text-f1-red flex items-center self-start">
                  Leer guía
                  <ChevronRight className="ml-1 h-4 w-4" />
                </span>
              </Link>

              <Link
                href="/comparador-cuotas"
                className="flex flex-col p-5 rounded-custom border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center mb-3">
                  <BarChart2 className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Comparador de cuotas</h4>
                </div>
                <p className="text-slate-700 mb-4 flex-grow">
                  Herramienta para comparar las mejores cuotas en tiempo real entre diferentes casas de apuestas.
                </p>
                <span className="text-sm font-medium text-f1-red flex items-center self-start">
                  Comparar cuotas
                  <ChevronRight className="ml-1 h-4 w-4" />
                </span>
              </Link>

              <Link
                href="/bonos"
                className="flex flex-col p-5 rounded-custom border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center mb-3">
                  <Gift className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Bonos y promociones</h4>
                </div>
                <p className="text-slate-700 mb-4 flex-grow">
                  Descubre los mejores bonos de bienvenida y promociones especiales para eventos de motor.
                </p>
                <span className="text-sm font-medium text-f1-red flex items-center self-start">
                  Ver bonos
                  <ChevronRight className="ml-1 h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
