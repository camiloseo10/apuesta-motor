import Link from "next/link"
import Image from "next/image"
import { Gift, ChevronRight } from "lucide-react"
import MainLayout from "../layouts/main-layout"

export default function CarrerasPage() {
  return (
    <MainLayout autorId="carlos" mostrarAutor={false}>
      {/* Hero Section */}
      <div className="bg-slate-900 py-12 md:py-16 w-full">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="hero-title text-4xl md:text-5xl font-bold tracking-normal mb-6">
              <span className="text-f1-red">Calendario</span> <span className="text-white">de carreras 2025</span>
            </h1>
            <p className="text-white/90 text-lg">
              Toda la información sobre las próximas carreras de F1, MotoGP y Rally. Fechas, circuitos, estadísticas y
              las mejores cuotas para tus apuestas.
            </p>
          </div>
        </div>
      </div>

      {/* Próximas carreras destacadas */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Próximas carreras destacadas</h2>

          <div className="overflow-x-auto">
            <table className="w-full stats-table">
              <thead>
                <tr>
                  <th>Evento</th>
                  <th>Fecha</th>
                  <th>Circuito</th>
                  <th>Categoría</th>
                  <th>Mejor cuota</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="flex items-center">
                      <div className="text-f1-red mr-2">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M3 9H21M9 21V9M7 3H17L21 9V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V9L7 3Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <div>
                        <div className="font-medium">GP de Mónaco</div>
                        <div className="text-xs text-slate-600">Circuito de Mónaco</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="mr-2 text-slate-400"
                      >
                        <path
                          d="M8 7V3M16 7V3M7 11H17M5 21H19C20.1046 21 21 20.1046 21 19V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V19C3 20.1046 3.89543 21 5 21Z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      23-25 Mayo 2025
                    </div>
                  </td>
                  <td>Urbano</td>
                  <td>
                    <span className="font-medium">Fórmula 1</span>
                  </td>
                  <td>
                    <span className="text-green-600 font-bold text-lg">2.10</span>
                  </td>
                  <td>
                    <Link
                      href="/carreras/gp-monaco-2025"
                      className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                    >
                      Ver detalles
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="flex items-center">
                      <div className="text-f1-red mr-2">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M14.5 13.5L19.707 8.293C19.895 8.105 20 7.851 20 7.586V5C20 4.448 19.552 4 19 4H16.414C16.149 4 15.895 4.105 15.707 4.293L10.5 9.5M14.5 13.5L11.362 11.5L7.5 15.5M14.5 13.5L15.5 18.5L11.5 14.5M7.5 15.5L4.5 13.5L9.5 11.5M7.5 15.5L3.5 19.5L5.5 16.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <div>
                        <div className="font-medium">GP de Italia</div>
                        <div className="text-xs text-slate-600">Circuito de Mugello</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="mr-2 text-slate-400"
                      >
                        <path
                          d="M8 7V3M16 7V3M7 11H17M5 21H19C20.1046 21 21 20.1046 21 19V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V19C3 20.1046 3.89543 21 5 21Z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      30 Mayo - 1 Junio 2025
                    </div>
                  </td>
                  <td>Permanente</td>
                  <td>
                    <span className="font-medium">MotoGP</span>
                  </td>
                  <td>
                    <span className="text-green-600 font-bold text-lg">3.25</span>
                  </td>
                  <td>
                    <Link
                      href="/carreras/gp-italia-motogp-2025"
                      className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                    >
                      Ver detalles
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="flex items-center">
                      <div className="text-f1-red mr-2">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M3 9H21M9 21V9M7 3H17L21 9V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V9L7 3Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <div>
                        <div className="font-medium">Rally de Cerdeña</div>
                        <div className="text-xs text-slate-600">Italia</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="mr-2 text-slate-400"
                      >
                        <path
                          d="M8 7V3M16 7V3M7 11H17M5 21H19C20.1046 21 21 20.1046 21 19V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V19C3 20.1046 3.89543 21 5 21Z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      29 Mayo - 1 Junio 2025
                    </div>
                  </td>
                  <td>Grava</td>
                  <td>
                    <span className="font-medium">WRC</span>
                  </td>
                  <td>
                    <span className="text-green-600 font-bold text-lg">4.50</span>
                  </td>
                  <td>
                    <Link
                      href="/carreras/rally-cerdena-2025"
                      className="inline-flex items-center justify-center rounded-custom border border-f1-blue bg-f1-blue hover:bg-f1-red hover:border-f1-red px-4 py-2 text-sm font-medium text-white transition-colors"
                    >
                      Ver detalles
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Bonos especiales */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-custom border border-slate-200 p-6">
            <div className="flex items-center mb-4">
              <Gift className="h-6 w-6 text-f1-red mr-3" />
              <h2 className="text-2xl font-bold">Bonos especiales para próximas carreras</h2>
            </div>

            <p className="text-slate-700 mb-6">
              Aprovecha estas <strong>ofertas exclusivas</strong> para maximizar tus ganancias en los próximos eventos
              de motor. Estos bonos están disponibles por tiempo limitado.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-5 rounded-custom border border-slate-200 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    <Gift className="h-5 w-5 text-f1-red mr-2" />
                    <h4 className="font-semibold">Bono GP de Mónaco</h4>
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
                    Código: <strong>MONACO50</strong>
                  </span>
                  <Link
                    href="/bonos/betmotor-monaco"
                    className="inline-flex items-center text-f1-red hover:underline text-sm font-medium"
                  >
                    Obtener bono
                    <ChevronRight className="ml-1 h-3 w-3" />
                  </Link>
                </div>
              </div>

              <div className="bg-white p-5 rounded-custom border border-slate-200 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    <Gift className="h-5 w-5 text-f1-red mr-2" />
                    <h4 className="font-semibold">Bono MotoGP Italia</h4>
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
                  <strong>Cuotas aumentadas</strong> para los favoritos en MotoGP. Márquez ganador a{" "}
                  <strong>cuota 5.00</strong> (antes 3.25).
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">
                    Código: <strong>MOTOGP5</strong>
                  </span>
                  <Link
                    href="/bonos/speedbet-motogp"
                    className="inline-flex items-center text-f1-red hover:underline text-sm font-medium"
                  >
                    Obtener bono
                    <ChevronRight className="ml-1 h-3 w-3" />
                  </Link>
                </div>
              </div>

              <div className="bg-white p-5 rounded-custom border border-slate-200 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    <Gift className="h-5 w-5 text-f1-red mr-2" />
                    <h4 className="font-semibold">Bono Rally Cerdeña</h4>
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
                  <strong>25% de cashback</strong> en tus apuestas al Rally de Cerdeña si tu piloto abandona en las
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
                    <ChevronRight className="ml-1 h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calendario completo */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Calendario completo 2025</h2>

          {/* Pestañas para diferentes categorías */}
          <div className="mb-6 border-b border-slate-200">
            <div className="flex flex-wrap -mb-px">
              <button className="inline-block p-4 border-b-2 border-f1-red text-f1-red font-medium">Fórmula 1</button>
              <button className="inline-block p-4 border-b-2 border-transparent hover:text-f1-red hover:border-f1-red font-medium text-slate-600">
                MotoGP
              </button>
              <button className="inline-block p-4 border-b-2 border-transparent hover:text-f1-red hover:border-f1-red font-medium text-slate-600">
                Rally WRC
              </button>
            </div>
          </div>

          {/* Tabla de calendario F1 */}
          <div className="overflow-x-auto">
            <table className="w-full stats-table">
              <thead>
                <tr>
                  <th>Gran Premio</th>
                  <th>Circuito</th>
                  <th>País</th>
                  <th>Fecha</th>
                  <th>Ganador 2024</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-medium">GP de Bahrein</td>
                  <td>Circuito Internacional de Bahrein</td>
                  <td>Bahrein</td>
                  <td>14-16 Marzo 2025</td>
                  <td>Max Verstappen</td>
                  <td>
                    <Link
                      href="/carreras/gp-bahrein-2025"
                      className="inline-flex items-center text-f1-red hover:underline text-sm font-medium"
                    >
                      Ver detalles
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">GP de Arabia Saudita</td>
                  <td>Circuito de la Corniche de Jeddah</td>
                  <td>Arabia Saudita</td>
                  <td>21-23 Marzo 2025</td>
                  <td>Max Verstappen</td>
                  <td>
                    <Link
                      href="/carreras/gp-arabia-saudita-2025"
                      className="inline-flex items-center text-f1-red hover:underline text-sm font-medium"
                    >
                      Ver detalles
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">GP de Australia</td>
                  <td>Circuito de Albert Park</td>
                  <td>Australia</td>
                  <td>4-6 Abril 2025</td>
                  <td>Carlos Sainz</td>
                  <td>
                    <Link
                      href="/carreras/gp-australia-2025"
                      className="inline-flex items-center text-f1-red hover:underline text-sm font-medium"
                    >
                      Ver detalles
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">GP de Japón</td>
                  <td>Circuito de Suzuka</td>
                  <td>Japón</td>
                  <td>18-20 Abril 2025</td>
                  <td>Max Verstappen</td>
                  <td>
                    <Link
                      href="/carreras/gp-japon-2025"
                      className="inline-flex items-center text-f1-red hover:underline text-sm font-medium"
                    >
                      Ver detalles
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">GP de China</td>
                  <td>Circuito Internacional de Shanghai</td>
                  <td>China</td>
                  <td>25-27 Abril 2025</td>
                  <td>Max Verstappen</td>
                  <td>
                    <Link
                      href="/carreras/gp-china-2025"
                      className="inline-flex items-center text-f1-red hover:underline text-sm font-medium"
                    >
                      Ver detalles
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">GP de Miami</td>
                  <td>Autódromo Internacional de Miami</td>
                  <td>Estados Unidos</td>
                  <td>9-11 Mayo 2025</td>
                  <td>Lando Norris</td>
                  <td>
                    <Link
                      href="/carreras/gp-miami-2025"
                      className="inline-flex items-center text-f1-red hover:underline text-sm font-medium"
                    >
                      Ver detalles
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">GP de Emilia Romagna</td>
                  <td>Autódromo Enzo e Dino Ferrari</td>
                  <td>Italia</td>
                  <td>16-18 Mayo 2025</td>
                  <td>Max Verstappen</td>
                  <td>
                    <Link
                      href="/carreras/gp-emilia-romagna-2025"
                      className="inline-flex items-center text-f1-red hover:underline text-sm font-medium"
                    >
                      Ver detalles
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">GP de Mónaco</td>
                  <td>Circuito de Mónaco</td>
                  <td>Mónaco</td>
                  <td>23-25 Mayo 2025</td>
                  <td>Charles Leclerc</td>
                  <td>
                    <Link
                      href="/carreras/gp-monaco-2025"
                      className="inline-flex items-center text-f1-red hover:underline text-sm font-medium"
                    >
                      Ver detalles
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/calendario-completo"
              className="inline-flex items-center justify-center rounded-custom border-2 border-f1-blue hover:border-f1-red bg-f1-blue hover:bg-f1-red px-7 py-3.5 text-base font-medium text-white transition-colors"
            >
              Ver calendario completo
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-12 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">¿Listo para apostar en las próximas carreras?</h2>
          <p className="text-lg max-w-3xl mx-auto mb-8">
            Aprovecha nuestros análisis y pronósticos para maximizar tus posibilidades de ganar en cada evento.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/pronosticos"
              className="inline-flex items-center justify-center rounded-custom border-2 border-f1-red bg-f1-red hover:bg-red-700 px-6 py-3 text-base font-medium text-white transition-colors"
            >
              Ver pronósticos
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/apuestas"
              className="inline-flex items-center justify-center rounded-custom border-2 border-white bg-transparent hover:bg-white/10 px-6 py-3 text-base font-medium text-white transition-colors"
            >
              Ver apuestas disponibles
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
