import Link from "next/link"
import Image from "next/image"
import {
  Calendar,
  ChevronRight,
  Trophy,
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
  Percent,
  Lightbulb,
  HelpCircle,
  Scale,
} from "lucide-react"
import MainLayout from "../layouts/main-layout"
import PreguntasFrecuentes from "@/app/components/preguntas-frecuentes"

export default function ApuestasPage() {
  return (
    <MainLayout autorId="carlos">
      <div className="bg-slate-900 py-12 md:py-16 w-full">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="hero-title text-4xl md:text-5xl font-bold tracking-normal mb-6">
              <span className="text-f1-red">Apuestas</span> <span className="text-white">en deportes de motor</span>
            </h1>
            <p className="text-white/90 text-lg mb-4">
              Descubre las mejores opciones para <span className="font-semibold">apostar en automovilismo</span> con
              nuestra guía completa. Comparamos casas de apuestas, analizamos mercados y te ofrecemos consejos expertos
              para maximizar tus ganancias.
            </p>
          </div>
        </div>
      </div>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Mejores casas de apuestas para deportes de motor</h2>

          <div className="overflow-x-auto mb-12">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-100">
                  <th className="p-4 text-left font-semibold border-b border-slate-200">Casa de apuestas</th>
                  <th className="p-4 text-center font-semibold border-b border-slate-200">Valoración</th>
                  <th className="p-4 text-center font-semibold border-b border-slate-200">Bono bienvenida</th>
                  <th className="p-4 text-center font-semibold border-b border-slate-200">Mercados F1</th>
                  <th className="p-4 text-center font-semibold border-b border-slate-200">Mercados MotoGP</th>
                  <th className="p-4 text-center font-semibold border-b border-slate-200">Cuotas</th>
                  <th className="p-4 text-center font-semibold border-b border-slate-200">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50">
                  <td className="p-4">
                    <div className="flex items-center">
                      <Image
                        src="/placeholder.svg?height=40&width=120"
                        alt="BetMotor"
                        width={120}
                        height={40}
                        className="h-8 w-auto mr-3"
                      />
                      <div>
                        <span className="font-medium block">BetMotor</span>
                        <span className="text-xs text-slate-600">Licencia regulada</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center">
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                    </div>
                    <span className="text-sm font-medium">9.8/10</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-bold text-green-600">100% hasta 100€</span>
                    <span className="block text-xs text-slate-600 mt-1">+ 50€ apuesta gratis</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-medium">150+</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-medium">120+</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center">
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <Link
                      href="/casas-apuestas/betmotor"
                      className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                    >
                      Registrarse
                      <ExternalLink className="ml-1.5 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-4">
                    <div className="flex items-center">
                      <Image
                        src="/placeholder.svg?height=40&width=120"
                        alt="SpeedBet"
                        width={120}
                        height={40}
                        className="h-8 w-auto mr-3"
                      />
                      <div>
                        <span className="font-medium block">SpeedBet</span>
                        <span className="text-xs text-slate-600">Licencia regulada</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center">
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-slate-300" />
                    </div>
                    <span className="text-sm font-medium">9.2/10</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-bold text-green-600">Apuesta 10€, juega con 30€</span>
                    <span className="block text-xs text-slate-600 mt-1">Sin requisitos de apuesta</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-medium">120+</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-medium">140+</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center">
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-slate-300" />
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <Link
                      href="/casas-apuestas/speedbet"
                      className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                    >
                      Registrarse
                      <ExternalLink className="ml-1.5 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-4">
                    <div className="flex items-center">
                      <Image
                        src="/placeholder.svg?height=40&width=120"
                        alt="RacingOdds"
                        width={120}
                        height={40}
                        className="h-8 w-auto mr-3"
                      />
                      <div>
                        <span className="font-medium block">RacingOdds</span>
                        <span className="text-xs text-slate-600">Licencia regulada</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center">
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-slate-300" />
                    </div>
                    <span className="text-sm font-medium">8.9/10</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-bold text-green-600">Bono 200% primer depósito</span>
                    <span className="block text-xs text-slate-600 mt-1">Hasta 50€ en apuestas gratis</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-medium">100+</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-medium">90+</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center">
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-slate-300" />
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <Link
                      href="/casas-apuestas/racingodds"
                      className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                    >
                      Registrarse
                      <ExternalLink className="ml-1.5 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-slate-50 p-6 rounded-custom border border-slate-200 mb-12">
            <div className="flex items-center mb-4">
              <Gift className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Bonos exclusivos para apuestas en deportes de motor</h3>
            </div>
            <p className="text-slate-700 mb-6">
              Hemos negociado <strong>bonos exclusivos</strong> con las principales casas de apuestas para nuestros
              lectores. Aprovecha estas ofertas especiales para comenzar a apostar con ventaja.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-5 rounded-custom border border-slate-200 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    <Trophy className="h-5 w-5 text-f1-red mr-2" />
                    <h4 className="font-semibold">Bono de bienvenida</h4>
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
                  <strong>100% hasta 100€</strong> en tu primer depósito + <strong>50€ en apuestas gratis</strong> para
                  eventos de motor.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">
                    Código: <strong>MOTOR100</strong>
                  </span>
                  <Link
                    href="/bonos/betmotor-bienvenida"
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
                    <Percent className="h-5 w-5 text-f1-red mr-2" />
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
                  <strong>Cuotas aumentadas un 25%</strong> en tu primera apuesta a cualquier evento de F1, MotoGP o
                  Rally.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">
                    Código: <strong>BOOST25</strong>
                  </span>
                  <Link
                    href="/bonos/speedbet-cuotas"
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
                    <DollarSign className="h-5 w-5 text-f1-red mr-2" />
                    <h4 className="font-semibold">Cashback garantizado</h4>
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
                  <strong>10% de cashback semanal</strong> en todas tus apuestas de automovilismo, ganes o pierdas,
                  hasta 100€.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">
                    Código: <strong>CASHBACK10</strong>
                  </span>
                  <Link
                    href="/bonos/racingodds-cashback"
                    className="inline-flex items-center text-f1-red hover:underline text-sm font-medium"
                  >
                    Obtener bono
                    <ExternalLink className="ml-1 h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link
                href="/bonos"
                className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-white hover:bg-slate-50 px-5 py-2.5 text-sm font-medium text-f1-blue transition-colors"
              >
                Ver todos los bonos disponibles
                <ChevronRight className="ml-1.5 h-4 w-4" />
              </Link>
            </div>
          </div>

          <h3 className="text-2xl font-bold mb-6">Mercados de apuestas populares en deportes de motor</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-white rounded-custom border border-slate-200 p-6">
              <div className="flex items-center mb-4">
                <Flag className="h-5 w-5 text-f1-red mr-2" />
                <h4 className="text-lg font-bold">Fórmula 1</h4>
              </div>

              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-f1-red mr-2 mt-1">•</span>
                  <div>
                    <span className="font-medium block">Ganador de la carrera</span>
                    <p className="text-sm text-slate-700">Apuesta al piloto que cruzará primero la línea de meta.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-f1-red mr-2 mt-1">•</span>
                  <div>
                    <span className="font-medium block">Podio (Top 3)</span>
                    <p className="text-sm text-slate-700">Apuesta a si un piloto terminará entre los tres primeros.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-f1-red mr-2 mt-1">•</span>
                  <div>
                    <span className="font-medium block">Pole position</span>
                    <p className="text-sm text-slate-700">
                      Predice quién conseguirá el mejor tiempo en la clasificación.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-f1-red mr-2 mt-1">•</span>
                  <div>
                    <span className="font-medium block">Vuelta rápida</span>
                    <p className="text-sm text-slate-700">
                      Apuesta al piloto que marcará la vuelta más rápida durante la carrera.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-f1-red mr-2 mt-1">•</span>
                  <div>
                    <span className="font-medium block">Duelos entre pilotos</span>
                    <p className="text-sm text-slate-700">
                      Apuesta a cuál de dos pilotos específicos terminará mejor posicionado.
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-4 pt-4 border-t border-slate-200">
                <Link
                  href="/guias-apuestas/formula1"
                  className="inline-flex items-center text-f1-red hover:underline text-sm font-medium"
                >
                  Ver guía completa de apuestas en F1
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-custom border border-slate-200 p-6">
              <div className="flex items-center mb-4">
                <Zap className="h-5 w-5 text-f1-red mr-2" />
                <h4 className="text-lg font-bold">MotoGP</h4>
              </div>

              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-f1-red mr-2 mt-1">•</span>
                  <div>
                    <span className="font-medium block">Ganador de la carrera</span>
                    <p className="text-sm text-slate-700">Apuesta al piloto que ganará el Gran Premio.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-f1-red mr-2 mt-1">•</span>
                  <div>
                    <span className="font-medium block">Podio (Top 3)</span>
                    <p className="text-sm text-slate-700">Predice si un piloto terminará entre los tres primeros.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-f1-red mr-2 mt-1">•</span>
                  <div>
                    <span className="font-medium block">Pole position</span>
                    <p className="text-sm text-slate-700">
                      Apuesta a quién conseguirá la primera posición en la parrilla de salida.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-f1-red mr-2 mt-1">•</span>
                  <div>
                    <span className="font-medium block">Margen de victoria</span>
                    <p className="text-sm text-slate-700">
                      Predice la diferencia de tiempo entre el ganador y el segundo clasificado.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-f1-red mr-2 mt-1">•</span>
                  <div>
                    <span className="font-medium block">Número de caídas</span>
                    <p className="text-sm text-slate-700">
                      Apuesta sobre cuántos pilotos sufrirán caídas durante la carrera.
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-4 pt-4 border-t border-slate-200">
                <Link
                  href="/guias-apuestas/motogp"
                  className="inline-flex items-center text-f1-red hover:underline text-sm font-medium"
                >
                  Ver guía completa de apuestas en MotoGP
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-custom border border-slate-200 p-6 mb-12">
            <div className="flex items-center mb-6">
              <Lightbulb className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Guía rápida para apostar en deportes de motor</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-slate-50 p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <div className="bg-f1-red text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-2">
                    1
                  </div>
                  <h4 className="font-semibold">Elige una casa de apuestas</h4>
                </div>
                <p className="text-slate-700">
                  Selecciona una casa de apuestas regulada que ofrezca buenos mercados para deportes de motor. Verifica
                  que tenga <strong>licencia oficial</strong>, buenas cuotas y un bono de bienvenida atractivo.
                </p>
              </div>

              <div className="bg-slate-50 p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <div className="bg-f1-red text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-2">
                    2
                  </div>
                  <h4 className="font-semibold">Crea tu cuenta</h4>
                </div>
                <p className="text-slate-700">
                  Regístrate proporcionando tus datos personales y verifica tu identidad. Asegúrate de introducir el{" "}
                  <strong>código promocional</strong> correcto para reclamar tu bono de bienvenida exclusivo.
                </p>
              </div>

              <div className="bg-slate-50 p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <div className="bg-f1-red text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-2">
                    3
                  </div>
                  <h4 className="font-semibold">Realiza tu primer depósito</h4>
                </div>
                <p className="text-slate-700">
                  Haz un depósito utilizando tu método de pago preferido. Recuerda que el{" "}
                  <strong>importe mínimo</strong> para activar la mayoría de los bonos suele ser de 10€ o 20€.
                </p>
              </div>

              <div className="bg-slate-50 p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <div className="bg-f1-red text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-2">
                    4
                  </div>
                  <h4 className="font-semibold">Explora los mercados</h4>
                </div>
                <p className="text-slate-700">
                  Navega por las diferentes competiciones y mercados disponibles. Familiarízate con los{" "}
                  <strong>tipos de apuestas</strong> y las cuotas ofrecidas para cada evento.
                </p>
              </div>

              <div className="bg-slate-50 p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <div className="bg-f1-red text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-2">
                    5
                  </div>
                  <h4 className="font-semibold">Realiza tu apuesta</h4>
                </div>
                <p className="text-slate-700">
                  Selecciona el mercado que te interese, introduce la <strong>cantidad a apostar</strong> y confirma tu
                  apuesta. Revisa el potencial de ganancia antes de confirmar.
                </p>
              </div>

              <div className="bg-slate-50 p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <div className="bg-f1-red text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-2">
                    6
                  </div>
                  <h4 className="font-semibold">Sigue el evento y cobra</h4>
                </div>
                <p className="text-slate-700">
                  Disfruta del evento y sigue el desarrollo de tu apuesta. Si ganas, las{" "}
                  <strong>ganancias se acreditarán</strong> automáticamente en tu cuenta y podrás retirarlas.
                </p>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link
                href="/guias-apuestas/primeros-pasos"
                className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-5 py-2.5 text-sm font-medium text-white transition-colors"
              >
                Guía completa para principiantes
                <ChevronRight className="ml-1.5 h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="bg-slate-50 rounded-custom border border-slate-200 p-6 mb-12">
            <div className="flex items-center mb-4">
              <Target className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Consejos para maximizar tus ganancias</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <Scale className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Compara cuotas entre casas de apuestas</h4>
                </div>
                <p className="text-slate-700">
                  Las cuotas pueden variar significativamente entre diferentes operadores. Mantener cuentas en varias
                  casas de apuestas te permite <strong>aprovechar las mejores cuotas</strong> disponibles para cada
                  evento, maximizando tus ganancias potenciales a largo plazo.
                </p>
              </div>

              <div className="bg-white p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <BarChart2 className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Analiza estadísticas y tendencias</h4>
                </div>
                <p className="text-slate-700">
                  Antes de apostar, investiga el <strong>historial de resultados</strong>, rendimiento en circuitos
                  específicos, condiciones meteorológicas previstas y otros factores relevantes. Las estadísticas son
                  especialmente valiosas en deportes de motor, donde los datos técnicos pueden ofrecer ventajas
                  predictivas.
                </p>
              </div>

              <div className="bg-white p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <Clock className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Aprovecha las apuestas en vivo</h4>
                </div>
                <p className="text-slate-700">
                  Las apuestas durante el evento pueden ofrecer excelentes oportunidades, especialmente en deportes de
                  motor donde las circunstancias cambian rápidamente. Observa el{" "}
                  <strong>desarrollo de la carrera</strong> y aprovecha momentos clave como paradas en boxes, safety
                  cars o cambios en las condiciones de la pista.
                </p>
              </div>

              <div className="bg-white p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <HelpCircle className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Especialízate en mercados específicos</h4>
                </div>
                <p className="text-slate-700">
                  En lugar de apostar en todos los mercados disponibles, concéntrate en dominar uno o dos tipos de
                  apuestas. Esta <strong>especialización</strong> te permitirá desarrollar un conocimiento más profundo
                  y detectar oportunidades de valor que otros apostadores suelen pasar por alto.
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-custom">
              <div className="flex items-start">
                <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5 mr-3 flex-shrink-0" />
                <p className="text-amber-800 text-sm">
                  Recuerda que las apuestas deportivas deben ser una forma de entretenimiento, no una fuente de
                  ingresos. Establece un <strong>presupuesto específico</strong> para tus apuestas y nunca apuestes más
                  de lo que puedes permitirte perder. <strong>Apuesta siempre con responsabilidad</strong>.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-custom border border-slate-200 p-6 mb-12">
            <div className="flex items-center mb-6">
              <Calendar className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Próximos eventos destacados para apostar</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border border-slate-200 rounded-custom overflow-hidden">
                <div className="relative h-48 bg-slate-900">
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
                <div className="p-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-medium">Mercados disponibles:</span>
                    <span className="bg-slate-100 text-slate-800 text-xs font-medium px-2.5 py-1 rounded-full">
                      150+
                    </span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Verstappen ganador</span>
                      <span className="font-medium text-green-600">2.10</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Leclerc pole position</span>
                      <span className="font-medium text-green-600">3.50</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Safety car: Sí</span>
                      <span className="font-medium text-green-600">1.65</span>
                    </div>
                  </div>
                  <Link
                    href="/apuestas/gp-monaco-f1-2025"
                    className="inline-flex items-center justify-center w-full rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                  >
                    Ver todos los mercados
                    <ChevronRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="border border-slate-200 rounded-custom overflow-hidden">
                <div className="relative h-48 bg-slate-900">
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
                <div className="p-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-medium">Mercados disponibles:</span>
                    <span className="bg-slate-100 text-slate-800 text-xs font-medium px-2.5 py-1 rounded-full">
                      120+
                    </span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Márquez ganador</span>
                      <span className="font-medium text-green-600">3.25</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Bagnaia pole position</span>
                      <span className="font-medium text-green-600">2.75</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Más de 3 caídas</span>
                      <span className="font-medium text-green-600">1.90</span>
                    </div>
                  </div>
                  <Link
                    href="/apuestas/gp-jerez-motogp-2025"
                    className="inline-flex items-center justify-center w-full rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                  >
                    Ver todos los mercados
                    <ChevronRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="border border-slate-200 rounded-custom overflow-hidden">
                <div className="relative h-48 bg-slate-900">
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
                <div className="p-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-medium">Mercados disponibles:</span>
                    <span className="bg-slate-100 text-slate-800 text-xs font-medium px-2.5 py-1 rounded-full">
                      90+
                    </span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Tänak ganador</span>
                      <span className="font-medium text-green-600">3.50</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Rovanperä gana etapa 1</span>
                      <span className="font-medium text-green-600">2.25</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Toyota gana constructores</span>
                      <span className="font-medium text-green-600">1.75</span>
                    </div>
                  </div>
                  <Link
                    href="/apuestas/rally-finlandia-wrc-2025"
                    className="inline-flex items-center justify-center w-full rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                  >
                    Ver todos los mercados
                    <ChevronRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </div>
              </div>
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
              <Award className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Herramientas y recursos para apostadores</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                href="/herramientas/comparador-cuotas"
                className="flex flex-col p-5 rounded-custom border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center mb-3">
                  <BarChart2 className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Comparador de cuotas</h4>
                </div>
                <p className="text-slate-700 mb-4 flex-grow">
                  Compara en tiempo real las cuotas de diferentes casas de apuestas para encontrar el mejor valor para
                  cada mercado.
                </p>
                <span className="text-sm font-medium text-f1-red flex items-center self-start">
                  Comparar cuotas
                  <ChevronRight className="ml-1 h-4 w-4" />
                </span>
              </Link>

              <Link
                href="/herramientas/calculadora-apuestas"
                className="flex flex-col p-5 rounded-custom border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center mb-3">
                  <DollarSign className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Calculadora de apuestas</h4>
                </div>
                <p className="text-slate-700 mb-4 flex-grow">
                  Calcula tus potenciales ganancias, convierte formatos de cuotas y optimiza tus estrategias de
                  apuestas.
                </p>
                <span className="text-sm font-medium text-f1-red flex items-center self-start">
                  Usar calculadora
                  <ChevronRight className="ml-1 h-4 w-4" />
                </span>
              </Link>

              <Link
                href="/herramientas/estadisticas"
                className="flex flex-col p-5 rounded-custom border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center mb-3">
                  <TrendingUp className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Estadísticas avanzadas</h4>
                </div>
                <p className="text-slate-700 mb-4 flex-grow">
                  Accede a estadísticas detalladas de pilotos, equipos y circuitos para fundamentar tus decisiones de
                  apuesta.
                </p>
                <span className="text-sm font-medium text-f1-red flex items-center self-start">
                  Ver estadísticas
                  <ChevronRight className="ml-1 h-4 w-4" />
                </span>
              </Link>
            </div>

            <div className="mt-6 text-center">
              <Link
                href="/herramientas"
                className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-white hover:bg-slate-50 px-5 py-2.5 text-sm font-medium text-f1-blue transition-colors"
              >
                Ver todas las herramientas
                <ChevronRight className="ml-1.5 h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="bg-slate-50 rounded-custom border border-slate-200 p-6 mb-12">
            <PreguntasFrecuentes
              titulo="Preguntas frecuentes sobre apuestas"
              preguntas={[
                {
                  id: 1,
                  pregunta: "¿Cuál es la mejor casa de apuestas para Fórmula 1?",
                  respuesta:
                    "Según nuestro análisis, BetMotor ofrece la mejor experiencia para apostar en Fórmula 1, con más de 150 mercados por carrera, streaming en vivo y cuotas competitivas. SpeedBet es una excelente alternativa, especialmente por sus promociones específicas para F1.",
                },
                {
                  id: 2,
                  pregunta: "¿Qué tipos de apuestas son más rentables en deportes de motor?",
                  respuesta:
                    "Los mercados de apuestas a largo plazo (como ganador del campeonato) y las apuestas en mercados nicho (como número exacto de abandonos o duelos entre pilotos específicos) suelen ofrecer mejor valor, ya que las casas de apuestas dedican menos recursos a ajustar estas cuotas con precisión.",
                },
                {
                  id: 3,
                  pregunta: "¿Cómo afectan las condiciones meteorológicas a las apuestas?",
                  respuesta:
                    "Las condiciones meteorológicas tienen un impacto significativo en los deportes de motor, especialmente en F1 y MotoGP. La lluvia tiende a nivelar el rendimiento entre equipos y favorece a pilotos con habilidades específicas. Consultar el pronóstico meteorológico antes de apostar puede darte una ventaja importante.",
                },
                {
                  id: 4,
                  pregunta: "¿Es legal apostar en deportes de motor en España?",
                  respuesta:
                    "Sí, apostar en deportes de motor es completamente legal en España siempre que lo hagas en operadores con licencia de la Dirección General de Ordenación del Juego (DGOJ). Todas las casas de apuestas que recomendamos cuentan con las licencias necesarias para operar legalmente en España.",
                },
              ]}
              className="p-0 border-0 shadow-none"
            />
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
