import Link from "next/link"
import Image from "next/image"
import {
  Calendar,
  ChevronRight,
  Gift,
  Star,
  DollarSign,
  BarChart2,
  AlertTriangle,
  ExternalLink,
  Flag,
  Percent,
  Lightbulb,
  Info,
  Bookmark,
  Tag,
  TrendingUp,
  Users,
  Shield,
} from "lucide-react"
import MainLayout from "../layouts/main-layout"
import PreguntasFrecuentes from "@/components/PreguntasFrecuentes"

export default function BonosPage() {
  return (
    <MainLayout autorId="carlos">
      <div className="bg-slate-900 py-12 md:py-16 w-full">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="hero-title text-4xl md:text-5xl font-bold tracking-normal mb-6">
              <span className="text-f1-red">Bonos</span> <span className="text-white">y promociones exclusivas</span>
            </h1>
            <p className="text-white/90 text-lg mb-4">
              Descubre los <span className="font-semibold">mejores bonos de bienvenida</span> y promociones especiales
              para apuestas en deportes de motor. Ofertas verificadas y actualizadas diariamente para maximizar tus
              ganancias.
            </p>
          </div>
        </div>
      </div>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Mejores bonos de bienvenida 2025</h2>

          <div className="overflow-x-auto mb-12">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-100">
                  <th className="p-4 text-left font-semibold border-b border-slate-200">Casa de apuestas</th>
                  <th className="p-4 text-center font-semibold border-b border-slate-200">Valoración</th>
                  <th className="p-4 text-center font-semibold border-b border-slate-200">Bono bienvenida</th>
                  <th className="p-4 text-center font-semibold border-b border-slate-200">Código</th>
                  <th className="p-4 text-center font-semibold border-b border-slate-200">Depósito mín.</th>
                  <th className="p-4 text-center font-semibold border-b border-slate-200">Requisitos</th>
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
                    <span className="font-medium">MOTOR100</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-medium">10€</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-medium">x5 (cuota mín. 1.50)</span>
                  </td>
                  <td className="p-4 text-center">
                    <Link
                      href="/bonos/betmotor-bienvenida"
                      className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                    >
                      Obtener bono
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
                    <span className="font-medium">SPEED30</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-medium">10€</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-medium">x1 (cuota mín. 2.00)</span>
                  </td>
                  <td className="p-4 text-center">
                    <Link
                      href="/bonos/speedbet-bienvenida"
                      className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                    >
                      Obtener bono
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
                    <span className="font-medium">RACING200</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-medium">20€</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-medium">x6 (cuota mín. 1.80)</span>
                  </td>
                  <td className="p-4 text-center">
                    <Link
                      href="/bonos/racingodds-bienvenida"
                      className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                    >
                      Obtener bono
                      <ExternalLink className="ml-1.5 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-4">
                    <div className="flex items-center">
                      <Image
                        src="/placeholder.svg?height=40&width=120"
                        alt="MotorBet"
                        width={120}
                        height={40}
                        className="h-8 w-auto mr-3"
                      />
                      <div>
                        <span className="font-medium block">MotorBet</span>
                        <span className="text-xs text-slate-600">Licencia regulada</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center">
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      <Star className="h-4 w-4 text-slate-300" />
                      <Star className="h-4 w-4 text-slate-300" />
                    </div>
                    <span className="text-sm font-medium">8.5/10</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-bold text-green-600">50% hasta 150€</span>
                    <span className="block text-xs text-slate-600 mt-1">+ 10€ sin depósito</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-medium">MBET50</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-medium">30€</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="font-medium">x8 (cuota mín. 1.60)</span>
                  </td>
                  <td className="p-4 text-center">
                    <Link
                      href="/bonos/motorbet-bienvenida"
                      className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                    >
                      Obtener bono
                      <ExternalLink className="ml-1.5 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-slate-50 p-6 rounded-custom border border-slate-200 mb-12">
            <div className="flex items-center mb-4">
              <Info className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Tipos de bonos para apuestas deportivas</h3>
            </div>
            <p className="text-slate-700 mb-6">
              Conocer los diferentes tipos de <strong>bonos y promociones</strong> te ayudará a elegir las ofertas que
              mejor se adapten a tu estilo de apuestas. Aquí te explicamos los principales tipos de bonos disponibles.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <Gift className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Bonos de bienvenida</h4>
                </div>
                <p className="text-slate-700">
                  Son ofertas exclusivas para <strong>nuevos usuarios</strong> que se registran por primera vez. Suelen
                  ser los más generosos y pueden incluir un porcentaje de tu primer depósito (100%, 200%, etc.) hasta
                  una cantidad máxima, o apuestas gratuitas por un valor determinado.
                </p>
              </div>

              <div className="bg-white p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <DollarSign className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Bonos sin depósito</h4>
                </div>
                <p className="text-slate-700">
                  Te permiten apostar <strong>sin arriesgar tu dinero</strong>. Se otorgan simplemente por registrarte o
                  realizar alguna acción específica. Aunque suelen ser de menor cuantía (5€-10€), son ideales para
                  probar una casa de apuestas sin compromiso.
                </p>
              </div>

              <div className="bg-white p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <Percent className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Cashback o devolución</h4>
                </div>
                <p className="text-slate-700">
                  Estos bonos te devuelven un <strong>porcentaje de tus pérdidas</strong> durante un período
                  determinado. Son una red de seguridad que te permite recuperar parte de tu inversión si tus apuestas
                  no resultan ganadoras.
                </p>
              </div>

              <div className="bg-white p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <TrendingUp className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Cuotas mejoradas</h4>
                </div>
                <p className="text-slate-700">
                  Ofrecen <strong>cuotas superiores a las estándar</strong> para determinados eventos o mercados. Por
                  ejemplo, la cuota para que Verstappen gane una carrera podría aumentar de 2.00 a 3.00, multiplicando
                  tus potenciales ganancias.
                </p>
              </div>

              <div className="bg-white p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <Flag className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Promociones para eventos específicos</h4>
                </div>
                <p className="text-slate-700">
                  Son ofertas temporales vinculadas a <strong>competiciones concretas</strong> como el GP de Mónaco o el
                  Rally de Finlandia. Pueden incluir apuestas sin riesgo, devoluciones si ocurre un evento específico o
                  ganancias extra.
                </p>
              </div>

              <div className="bg-white p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <Users className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Programas de fidelidad</h4>
                </div>
                <p className="text-slate-700">
                  Recompensan a los usuarios habituales con <strong>puntos canjeables</strong> por apuestas gratuitas,
                  bonos o incluso premios físicos. Cuanto más apuestes, más puntos acumulas y mayores serán los
                  beneficios que obtengas.
                </p>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-bold mb-6">Bonos exclusivos para deportes de motor</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-custom border border-slate-200 p-6 hover:shadow-md transition-shadow h-full flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                    F1
                  </div>
                  <Image
                    src="/placeholder.svg?height=40&width=120"
                    alt="BetMotor"
                    width={120}
                    height={40}
                    className="h-8 w-auto"
                  />
                </div>
                <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">
                  EXCLUSIVO
                </span>
              </div>

              <h4 className="font-bold text-lg mb-2">Bono F1: Apuesta sin riesgo hasta 50€</h4>
              <p className="text-slate-700 mb-4">
                Realiza tu primera apuesta en cualquier carrera de F1 y si pierdes, te devolvemos el importe íntegro
                hasta 50€ en saldo real, sin requisitos de apuesta.
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Código promocional:</span>
                  <span className="font-medium">F1RISK50</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Apuesta mínima:</span>
                  <span className="font-medium">10€</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Cuota mínima:</span>
                  <span className="font-medium">1.50</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Válido hasta:</span>
                  <span className="font-medium">31/12/2025</span>
                </div>
              </div>

              <Link
                href="/bonos/betmotor-f1"
                className="inline-flex items-center justify-center w-full rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2.5 text-sm font-medium text-white transition-colors mt-auto"
              >
                Obtener bono
                <ExternalLink className="ml-1.5 h-4 w-4" />
              </Link>
            </div>

            <div className="bg-white rounded-custom border border-slate-200 p-6 hover:shadow-md transition-shadow h-full flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                    GP
                  </div>
                  <Image
                    src="/placeholder.svg?height=40&width=120"
                    alt="SpeedBet"
                    width={120}
                    height={40}
                    className="h-8 w-auto"
                  />
                </div>
                <span className="bg-amber-100 text-amber-800 text-xs font-medium px-2.5 py-1 rounded-full">
                  POPULAR
                </span>
              </div>

              <h4 className="font-bold text-lg mb-2">Bono MotoGP: Cuotas aumentadas 50%</h4>
              <p className="text-slate-700 mb-4">
                Disfruta de cuotas un 50% superiores a las estándar en tu primera apuesta a cualquier mercado de MotoGP.
                Ganancias pagadas en saldo real.
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Código promocional:</span>
                  <span className="font-medium">MOTOGP50</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Apuesta máxima:</span>
                  <span className="font-medium">20€</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Cuota mínima:</span>
                  <span className="font-medium">1.80</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Válido hasta:</span>
                  <span className="font-medium">31/12/2025</span>
                </div>
              </div>

              <Link
                href="/bonos/speedbet-motogp"
                className="inline-flex items-center justify-center w-full rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2.5 text-sm font-medium text-white transition-colors mt-auto"
              >
                Obtener bono
                <ExternalLink className="ml-1.5 h-4 w-4" />
              </Link>
            </div>

            <div className="bg-white rounded-custom border border-slate-200 p-6 hover:shadow-md transition-shadow h-full flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                    R
                  </div>
                  <Image
                    src="/placeholder.svg?height=40&width=120"
                    alt="RacingOdds"
                    width={120}
                    height={40}
                    className="h-8 w-auto"
                  />
                </div>
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1 rounded-full">NUEVO</span>
              </div>

              <h4 className="font-bold text-lg mb-2">Bono Rally: 25% de cashback semanal</h4>
              <p className="text-slate-700 mb-4">
                Recupera el 25% de tus pérdidas en apuestas de Rally cada semana, hasta un máximo de 100€. El cashback
                se acredita automáticamente cada lunes.
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Código promocional:</span>
                  <span className="font-medium">RALLY25</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Apuesta mínima:</span>
                  <span className="font-medium">5€</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Requisitos:</span>
                  <span className="font-medium">x3 (cuota mín. 1.50)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Válido hasta:</span>
                  <span className="font-medium">31/12/2025</span>
                </div>
              </div>

              <Link
                href="/bonos/racingodds-rally"
                className="inline-flex items-center justify-center w-full rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2.5 text-sm font-medium text-white transition-colors mt-auto"
              >
                Obtener bono
                <ExternalLink className="ml-1.5 h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-custom border border-slate-200 p-6 mb-12">
            <div className="flex items-center mb-6">
              <Lightbulb className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Cómo aprovechar al máximo los bonos de apuestas</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-slate-50 p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <div className="bg-f1-red text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-2">
                    1
                  </div>
                  <h4 className="font-semibold">Lee siempre los términos y condiciones</h4>
                </div>
                <p className="text-slate-700">
                  Antes de aceptar cualquier bono, revisa detenidamente los{" "}
                  <strong>requisitos de apuesta (rollover)</strong>, las cuotas mínimas, los mercados válidos y el
                  tiempo disponible para cumplir las condiciones. Esto te evitará sorpresas desagradables.
                </p>
              </div>

              <div className="bg-slate-50 p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <div className="bg-f1-red text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-2">
                    2
                  </div>
                  <h4 className="font-semibold">Calcula el valor real del bono</h4>
                </div>
                <p className="text-slate-700">
                  Un bono del 100% hasta 100€ con requisitos de apuesta x5 no es lo mismo que uno del 50% hasta 50€ con
                  requisitos x2. Aprende a <strong>evaluar el valor real</strong> considerando todos los factores, no
                  solo el porcentaje o la cantidad máxima.
                </p>
              </div>

              <div className="bg-slate-50 p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <div className="bg-f1-red text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-2">
                    3
                  </div>
                  <h4 className="font-semibold">Aprovecha los bonos específicos para deportes de motor</h4>
                </div>
                <p className="text-slate-700">
                  Los bonos específicos para F1, MotoGP o Rally suelen ofrecer{" "}
                  <strong>mejores condiciones y mayor valor</strong> que los bonos genéricos. Busca promociones
                  diseñadas específicamente para los eventos que te interesan.
                </p>
              </div>

              <div className="bg-slate-50 p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <div className="bg-f1-red text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-2">
                    4
                  </div>
                  <h4 className="font-semibold">Diversifica tus bonos</h4>
                </div>
                <p className="text-slate-700">
                  No te limites a una sola casa de apuestas. Registrarte en varias plataformas te permite{" "}
                  <strong>aprovechar múltiples bonos de bienvenida</strong> y tener acceso a diferentes promociones
                  exclusivas para cada evento.
                </p>
              </div>

              <div className="bg-slate-50 p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <div className="bg-f1-red text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-2">
                    5
                  </div>
                  <h4 className="font-semibold">Utiliza los bonos para probar nuevas estrategias</h4>
                </div>
                <p className="text-slate-700">
                  Los bonos, especialmente las <strong>apuestas gratuitas</strong>, son ideales para experimentar con
                  nuevas estrategias o mercados que normalmente no considerarías con tu propio dinero. Aprovecha para
                  innovar sin riesgo.
                </p>
              </div>

              <div className="bg-slate-50 p-5 rounded-custom">
                <div className="flex items-center mb-3">
                  <div className="bg-f1-red text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-2">
                    6
                  </div>
                  <h4 className="font-semibold">Mantente informado sobre nuevas promociones</h4>
                </div>
                <p className="text-slate-700">
                  Suscríbete a los <strong>boletines informativos</strong> de las casas de apuestas y síguelas en redes
                  sociales para estar al tanto de nuevas promociones. Las mejores ofertas suelen tener disponibilidad
                  limitada.
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-custom">
              <div className="flex items-start">
                <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5 mr-3 flex-shrink-0" />
                <p className="text-amber-800 text-sm">
                  Recuerda que los bonos están diseñados para atraer nuevos usuarios y fomentar las apuestas. Utilízalos
                  de manera responsable y nunca apuestes más de lo que puedes permitirte perder solo para cumplir con
                  los requisitos de un bono. <strong>El juego debe ser siempre una forma de entretenimiento</strong>, no
                  una fuente de ingresos.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-custom border border-slate-200 p-6 mb-12">
            <div className="flex items-center mb-4">
              <Tag className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Términos y condiciones comunes en bonos de apuestas</h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-white">
                    <th className="p-3 text-left font-semibold border-b border-slate-200">Término</th>
                    <th className="p-3 text-left font-semibold border-b border-slate-200">Descripción</th>
                    <th className="p-3 text-left font-semibold border-b border-slate-200">Consejo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3 font-medium">Requisitos de apuesta (Rollover)</td>
                    <td className="p-3 text-slate-700">
                      Número de veces que debes apostar el bono (o bono + depósito) antes de poder retirar ganancias.
                    </td>
                    <td className="p-3 text-slate-700">
                      Busca bonos con requisitos bajos (x1-x5). Cuanto mayor sea el rollover, más difícil será liberar
                      el bono.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Cuota mínima</td>
                    <td className="p-3 text-slate-700">
                      Cuota mínima que deben tener tus apuestas para que cuenten para los requisitos del bono.
                    </td>
                    <td className="p-3 text-slate-700">
                      Las cuotas mínimas suelen estar entre 1.50 y 2.00. Cuanto más baja, más fácil será cumplir los
                      requisitos.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Tiempo de validez</td>
                    <td className="p-3 text-slate-700">
                      Período durante el cual debes cumplir con los requisitos de apuesta antes de que el bono expire.
                    </td>
                    <td className="p-3 text-slate-700">
                      Asegúrate de tener tiempo suficiente. Los plazos varían desde 7 días hasta 30 días o más.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Mercados válidos</td>
                    <td className="p-3 text-slate-700">
                      Tipos de apuestas que cuentan para cumplir con los requisitos del bono.
                    </td>
                    <td className="p-3 text-slate-700">
                      Algunos bonos excluyen ciertos mercados o deportes. Verifica que tus apuestas favoritas estén
                      incluidas.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Apuesta máxima</td>
                    <td className="p-3 text-slate-700">
                      Cantidad máxima que puedes apostar mientras tienes un bono activo.
                    </td>
                    <td className="p-3 text-slate-700">
                      Superar este límite puede resultar en la cancelación del bono y las ganancias asociadas.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Método de pago</td>
                    <td className="p-3 text-slate-700">
                      Algunos bonos no están disponibles con ciertos métodos de depósito (Skrill, Neteller, etc.).
                    </td>
                    <td className="p-3 text-slate-700">
                      Las tarjetas de crédito/débito y transferencias bancarias suelen ser válidas para todos los bonos.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-custom border border-slate-200 p-6 mb-12">
            <div className="flex items-center mb-4">
              <Calendar className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Promociones especiales para próximos eventos</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border border-slate-200 rounded-custom overflow-hidden">
                <div className="relative h-48 bg-slate-900">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent z-10"></div>
                  <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=600')] bg-cover bg-center opacity-70"></div>
                  <div className="absolute top-4 right-4 z-20">
                    <span className="bg-f1-red text-white text-sm font-medium px-2.5 py-1 rounded-full inline-block">
                      GP de Mónaco
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 z-20">
                    <h4 className="text-white text-xl font-bold">Apuesta sin riesgo 25€</h4>
                    <p className="text-white/80">BetMotor</p>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-slate-700 mb-4">
                    Apuesta 25€ al ganador del GP de Mónaco y si tu piloto no termina la carrera, recuperas tu apuesta
                    íntegra en saldo real.
                  </p>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-slate-500">
                      Código: <strong>MONACO25</strong>
                    </span>
                    <span className="text-sm text-slate-500">Válido: 15-21/04/2025</span>
                  </div>
                  <Link
                    href="/bonos/betmotor-monaco"
                    className="inline-flex items-center justify-center w-full rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                  >
                    Obtener promoción
                    <ExternalLink className="ml-1.5 h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="border border-slate-200 rounded-custom overflow-hidden">
                <div className="relative h-48 bg-slate-900">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent z-10"></div>
                  <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=600')] bg-cover bg-center opacity-70"></div>
                  <div className="absolute top-4 right-4 z-20">
                    <span className="bg-f1-red text-white text-sm font-medium px-2.5 py-1 rounded-full inline-block">
                      GP de Jerez
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 z-20">
                    <h4 className="text-white text-xl font-bold">Cuota 5.00 para Márquez</h4>
                    <p className="text-white/80">SpeedBet</p>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-slate-700 mb-4">
                    Apuesta a Marc Márquez como ganador del GP de Jerez con cuota mejorada de 5.00 (antes 3.25). Apuesta
                    máxima: 20€.
                  </p>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-slate-500">
                      Código: <strong>MARC500</strong>
                    </span>
                    <span className="text-sm text-slate-500">Válido: 10-14/04/2025</span>
                  </div>
                  <Link
                    href="/bonos/speedbet-jerez"
                    className="inline-flex items-center justify-center w-full rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                  >
                    Obtener promoción
                    <ExternalLink className="ml-1.5 h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="border border-slate-200 rounded-custom overflow-hidden">
                <div className="relative h-48 bg-slate-900">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent z-10"></div>
                  <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=600')] bg-cover bg-center opacity-70"></div>
                  <div className="absolute top-4 right-4 z-20">
                    <span className="bg-f1-red text-white text-sm font-medium px-2.5 py-1 rounded-full inline-block">
                      Rally de Finlandia
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 z-20">
                    <h4 className="text-white text-xl font-bold">10€ gratis por cada etapa</h4>
                    <p className="text-white/80">RacingOdds</p>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-slate-700 mb-4">
                    Recibe 10€ en apuestas gratuitas por cada etapa del Rally de Finlandia en la que apuestes al menos
                    30€.
                  </p>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-slate-500">
                      Código: <strong>RALLY10</strong>
                    </span>
                    <span className="text-sm text-slate-500">Válido: 01-07/04/2025</span>
                  </div>
                  <Link
                    href="/bonos/racingodds-finlandia"
                    className="inline-flex items-center justify-center w-full rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                  >
                    Obtener promoción
                    <ExternalLink className="ml-1.5 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/promociones"
                className="inline-flex items-center justify-center rounded-custom border-2 border-f1-blue hover:border-f1-red bg-f1-blue hover:bg-f1-red px-6 py-3 text-base font-medium text-white transition-colors"
              >
                Ver todas las promociones
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>

          <div className="bg-slate-50 rounded-custom border border-slate-200 p-6 mb-12">
            <PreguntasFrecuentes
              titulo="Preguntas frecuentes sobre bonos de apuestas"
              preguntas={[
                {
                  id: 1,
                  pregunta: "¿Puedo retirar un bono de bienvenida inmediatamente?",
                  respuesta:
                    "No, los bonos de bienvenida no se pueden retirar directamente. Primero debes cumplir con los requisitos de apuesta establecidos por la casa de apuestas. Una vez completados estos requisitos, tanto el bono como las ganancias generadas con él se convierten en saldo real que puedes retirar.",
                },
                {
                  id: 2,
                  pregunta: "¿Qué ocurre si no cumplo con los requisitos de un bono?",
                  respuesta:
                    "Si no cumples con los requisitos dentro del plazo establecido, normalmente perderás tanto el bono como las ganancias generadas con él. Es importante leer detenidamente los términos y condiciones y asegurarte de que puedes cumplir con los requisitos antes de aceptar un bono.",
                },
                {
                  id: 3,
                  pregunta: "¿Puedo tener varios bonos activos al mismo tiempo?",
                  respuesta:
                    "Depende de la casa de apuestas. Algunas permiten tener varios bonos activos simultáneamente, mientras que otras requieren que completes un bono antes de activar otro. En general, no puedes tener dos bonos de bienvenida activos en la misma casa de apuestas, pero sí puedes combinar un bono de bienvenida con promociones regulares.",
                },
                {
                  id: 4,
                  pregunta: "¿Los bonos tienen fecha de caducidad?",
                  respuesta:
                    "Sí, todos los bonos tienen un período de validez durante el cual debes cumplir con los requisitos de apuesta. Este período varía según la casa de apuestas y el tipo de bono, pero suele oscilar entre 7 y 30 días. Algunos bonos también tienen un plazo para ser activados tras el registro.",
                },
                {
                  id: 5,
                  pregunta: "¿Puedo usar un bono para cualquier tipo de apuesta?",
                  respuesta:
                    "No siempre. Muchos bonos tienen restricciones sobre los mercados en los que pueden utilizarse. Por ejemplo, algunos bonos excluyen las apuestas de sistema o las apuestas con cuotas muy bajas. Además, algunos bonos están diseñados específicamente para ciertos deportes o competiciones.",
                },
              ]}
              className="p-0 border-0 shadow-none"
            />
          </div>

          <div className="bg-white rounded-custom border border-slate-200 p-6 mb-12">
            <div className="flex items-center mb-4">
              <Bookmark className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Recursos adicionales</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                href="/guias/bonos-apuestas"
                className="flex flex-col p-5 rounded-custom border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center mb-3">
                  <Lightbulb className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Guía completa de bonos</h4>
                </div>
                <p className="text-slate-700 mb-4 flex-grow">
                  Todo lo que necesitas saber sobre los diferentes tipos de bonos, cómo funcionan y cómo sacarles el
                  máximo partido.
                </p>
                <span className="text-sm font-medium text-f1-red flex items-center self-start">
                  Leer guía
                  <ChevronRight className="ml-1 h-4 w-4" />
                </span>
              </Link>

              <Link
                href="/herramientas/calculadora-bonos"
                className="flex flex-col p-5 rounded-custom border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center mb-3">
                  <BarChart2 className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Calculadora de bonos</h4>
                </div>
                <p className="text-slate-700 mb-4 flex-grow">
                  Herramienta para calcular el valor real de los bonos y comparar diferentes ofertas según tus
                  preferencias de apuesta.
                </p>
                <span className="text-sm font-medium text-f1-red flex items-center self-start">
                  Usar calculadora
                  <ChevronRight className="ml-1 h-4 w-4" />
                </span>
              </Link>

              <Link
                href="/juego-responsable"
                className="flex flex-col p-5 rounded-custom border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center mb-3">
                  <Shield className="h-5 w-5 text-f1-red mr-2" />
                  <h4 className="font-semibold">Juego responsable</h4>
                </div>
                <p className="text-slate-700 mb-4 flex-grow">
                  Consejos y herramientas para mantener el control de tus apuestas y disfrutar del juego de manera
                  responsable.
                </p>
                <span className="text-sm font-medium text-f1-red flex items-center self-start">
                  Más información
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
