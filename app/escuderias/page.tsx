import Link from "next/link"
import Image from "next/image"
import { Info, Trophy, Users, Zap, ChevronRight } from "lucide-react"
import MainLayout from "../layouts/main-layout"
import PreguntasFrecuentes from "../components/preguntas-frecuentes"
import { MejoresPromociones } from "../components/mejores-promociones"

export default function EscuderiasPage() {
  // Preguntas frecuentes sobre escuderías
  const preguntasEscuderias = [
    {
      id: 1,
      pregunta: "¿Qué es el campeonato de constructores?",
      respuesta:
        "El campeonato de constructores es la competición entre equipos o escuderías. A diferencia del campeonato de pilotos, aquí se suman los puntos obtenidos por ambos pilotos de cada equipo en todas las carreras de la temporada.",
    },
    {
      id: 2,
      pregunta: "¿Cómo afectan los cambios de pilotos a las apuestas de escuderías?",
      respuesta:
        "Los cambios de pilotos pueden tener un impacto significativo en el rendimiento de una escudería. Si un equipo ficha a un piloto más competitivo, sus posibilidades de ganar el campeonato de constructores aumentan. Las casas de apuestas suelen ajustar las cuotas tras confirmarse cambios importantes de pilotos.",
    },
    {
      id: 3,
      pregunta: "¿Es rentable apostar por equipos pequeños en F1?",
      respuesta:
        'Apostar por equipos pequeños para ganar el campeonato de constructores suele ser arriesgado, pero puede haber valor en mercados específicos como "terminar en el top 5" o en apuestas para carreras individuales donde las condiciones climáticas o incidentes pueden favorecer a equipos menos potentes.',
    },
  ]

  return (
    <MainLayout autorId="carlos" mostrarAutor={false}>
      {/* Hero Section */}
      <div className="bg-slate-900 py-12 md:py-16 w-full">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="hero-title text-4xl md:text-5xl font-bold tracking-normal mb-6">
              <span className="text-f1-red">Escuderías</span> <span className="text-white">de automovilismo</span>
            </h1>
            <p className="text-white/90 text-lg">
              Conoce a los mejores equipos de motor del mundo. Estadísticas, análisis y pronósticos para tus apuestas en
              F1, MotoGP y Rally.
            </p>
          </div>
        </div>
      </div>

      {/* Escuderías Destacadas */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 border-b pb-2">Escuderías Destacadas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* F1 - Red Bull */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="bg-red-600 text-white py-2 px-4 text-sm font-semibold">Fórmula 1</div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Red Bull Racing</h3>
                <div className="flex items-center">
                  <Trophy className="h-5 w-5 text-yellow-500 mr-1" />
                  <span className="text-sm font-medium">Campeón 2023-2024</span>
                </div>
              </div>
              <div className="relative h-40 mb-4">
                <Image
                  src="/placeholder.svg?height=160&width=320"
                  alt="Red Bull Racing F1 Team"
                  fill
                  className="object-cover rounded"
                />
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Pilotos 2025:</span>
                  <span className="font-medium">Max Verstappen, Sergio Pérez</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Victorias 2024:</span>
                  <span className="font-medium">19</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Poles 2024:</span>
                  <span className="font-medium">15</span>
                </div>
              </div>
              <div className="bg-gray-100 p-3 rounded-md">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Cuota Campeón Constructores 2025:</span>
                  <span className="text-red-600 font-bold">1.75</span>
                </div>
              </div>
            </div>
          </div>

          {/* MotoGP - Ducati */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="bg-red-600 text-white py-2 px-4 text-sm font-semibold">MotoGP</div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Ducati Lenovo Team</h3>
                <div className="flex items-center">
                  <Trophy className="h-5 w-5 text-yellow-500 mr-1" />
                  <span className="text-sm font-medium">Campeón 2023-2024</span>
                </div>
              </div>
              <div className="relative h-40 mb-4">
                <Image
                  src="/placeholder.svg?height=160&width=320"
                  alt="Ducati MotoGP Team"
                  fill
                  className="object-cover rounded"
                />
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Pilotos 2025:</span>
                  <span className="font-medium">F. Bagnaia, M. Márquez</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Victorias 2024:</span>
                  <span className="font-medium">14</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Poles 2024:</span>
                  <span className="font-medium">12</span>
                </div>
              </div>
              <div className="bg-gray-100 p-3 rounded-md">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Cuota Campeón Constructores 2025:</span>
                  <span className="text-red-600 font-bold">1.50</span>
                </div>
              </div>
            </div>
          </div>

          {/* WRC - Toyota */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="bg-red-600 text-white py-2 px-4 text-sm font-semibold">Rally WRC</div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Toyota Gazoo Racing</h3>
                <div className="flex items-center">
                  <Trophy className="h-5 w-5 text-yellow-500 mr-1" />
                  <span className="text-sm font-medium">Campeón 2023-2024</span>
                </div>
              </div>
              <div className="relative h-40 mb-4">
                <Image
                  src="/placeholder.svg?height=160&width=320"
                  alt="Toyota WRC Team"
                  fill
                  className="object-cover rounded"
                />
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Pilotos 2025:</span>
                  <span className="font-medium">K. Rovanperä, E. Evans, T. Katsuta</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Victorias 2024:</span>
                  <span className="font-medium">8</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Podios 2024:</span>
                  <span className="font-medium">22</span>
                </div>
              </div>
              <div className="bg-gray-100 p-3 rounded-md">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Cuota Campeón Constructores 2025:</span>
                  <span className="text-red-600 font-bold">2.10</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bonos para Apuestas en Escuderías */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 border-b pb-2">Bonos para Apuestas en Escuderías</h2>
          <MejoresPromociones />
        </div>
      </section>

      {/* Rivalidades entre Escuderías */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 border-b pb-2">Rivalidades Destacadas</h2>
        <div className="space-y-6">
          {/* F1 Rivalry */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
            <div className="bg-red-600 text-white py-2 px-4 text-sm font-semibold">Fórmula 1</div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-4">Red Bull vs. McLaren</h3>
              <div className="flex flex-col md:flex-row gap-6 mb-6">
                <div className="flex-1 relative h-48">
                  <Image
                    src="/placeholder.svg?height=192&width=384"
                    alt="Red Bull vs McLaren"
                    fill
                    className="object-cover rounded"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-gray-700 mb-4">
                    La batalla por el campeonato de constructores 2025 se perfila como un duelo épico entre Red Bull y
                    McLaren. Tras años de dominio de Red Bull, McLaren ha emergido como un serio contendiente con su
                    mejorado rendimiento y la dupla Norris-Piastri.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-100 p-3 rounded-md">
                      <div className="text-center">
                        <span className="block font-medium">Red Bull</span>
                        <span className="text-red-600 font-bold text-lg">1.75</span>
                      </div>
                    </div>
                    <div className="bg-gray-100 p-3 rounded-md">
                      <div className="text-center">
                        <span className="block font-medium">McLaren</span>
                        <span className="text-red-600 font-bold text-lg">2.50</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MotoGP Rivalry */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
            <div className="bg-red-600 text-white py-2 px-4 text-sm font-semibold">MotoGP</div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-4">Ducati vs. KTM</h3>
              <div className="flex flex-col md:flex-row gap-6 mb-6">
                <div className="flex-1 relative h-48">
                  <Image
                    src="/placeholder.svg?height=192&width=384"
                    alt="Ducati vs KTM"
                    fill
                    className="object-cover rounded"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-gray-700 mb-4">
                    Ducati ha dominado MotoGP en los últimos años, pero KTM está invirtiendo fuertemente para desafiar
                    su hegemonía. Con pilotos de la talla de Brad Binder y Jack Miller, KTM busca dar el salto
                    definitivo en 2025 para luchar por el título de constructores.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-100 p-3 rounded-md">
                      <div className="text-center">
                        <span className="block font-medium">Ducati</span>
                        <span className="text-red-600 font-bold text-lg">1.50</span>
                      </div>
                    </div>
                    <div className="bg-gray-100 p-3 rounded-md">
                      <div className="text-center">
                        <span className="block font-medium">KTM</span>
                        <span className="text-red-600 font-bold text-lg">4.50</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Estadísticas de Escuderías */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 border-b pb-2">Estadísticas de Escuderías</h2>

          {/* F1 Stats */}
          <div className="mb-10">
            <h3 className="text-2xl font-bold mb-4">Fórmula 1 - Temporada 2024</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-md">
                <thead className="bg-gray-800 text-white">
                  <tr>
                    <th className="py-3 px-4 text-left">Escudería</th>
                    <th className="py-3 px-4 text-center">Puntos</th>
                    <th className="py-3 px-4 text-center">Victorias</th>
                    <th className="py-3 px-4 text-center">Podios</th>
                    <th className="py-3 px-4 text-center">Poles</th>
                    <th className="py-3 px-4 text-center">Vueltas Rápidas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">Red Bull Racing</td>
                    <td className="py-3 px-4 text-center">620</td>
                    <td className="py-3 px-4 text-center">19</td>
                    <td className="py-3 px-4 text-center">32</td>
                    <td className="py-3 px-4 text-center">15</td>
                    <td className="py-3 px-4 text-center">14</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">McLaren</td>
                    <td className="py-3 px-4 text-center">550</td>
                    <td className="py-3 px-4 text-center">4</td>
                    <td className="py-3 px-4 text-center">25</td>
                    <td className="py-3 px-4 text-center">8</td>
                    <td className="py-3 px-4 text-center">6</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">Ferrari</td>
                    <td className="py-3 px-4 text-center">510</td>
                    <td className="py-3 px-4 text-center">3</td>
                    <td className="py-3 px-4 text-center">18</td>
                    <td className="py-3 px-4 text-center">3</td>
                    <td className="py-3 px-4 text-center">5</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">Mercedes</td>
                    <td className="py-3 px-4 text-center">480</td>
                    <td className="py-3 px-4 text-center">2</td>
                    <td className="py-3 px-4 text-center">15</td>
                    <td className="py-3 px-4 text-center">2</td>
                    <td className="py-3 px-4 text-center">3</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">Aston Martin</td>
                    <td className="py-3 px-4 text-center">150</td>
                    <td className="py-3 px-4 text-center">0</td>
                    <td className="py-3 px-4 text-center">2</td>
                    <td className="py-3 px-4 text-center">0</td>
                    <td className="py-3 px-4 text-center">0</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* MotoGP Stats */}
          <div>
            <h3 className="text-2xl font-bold mb-4">MotoGP - Temporada 2024</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-md">
                <thead className="bg-gray-800 text-white">
                  <tr>
                    <th className="py-3 px-4 text-left">Escudería</th>
                    <th className="py-3 px-4 text-center">Puntos</th>
                    <th className="py-3 px-4 text-center">Victorias</th>
                    <th className="py-3 px-4 text-center">Podios</th>
                    <th className="py-3 px-4 text-center">Poles</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">Ducati</td>
                    <td className="py-3 px-4 text-center">580</td>
                    <td className="py-3 px-4 text-center">14</td>
                    <td className="py-3 px-4 text-center">35</td>
                    <td className="py-3 px-4 text-center">12</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">KTM</td>
                    <td className="py-3 px-4 text-center">320</td>
                    <td className="py-3 px-4 text-center">2</td>
                    <td className="py-3 px-4 text-center">12</td>
                    <td className="py-3 px-4 text-center">3</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">Aprilia</td>
                    <td className="py-3 px-4 text-center">300</td>
                    <td className="py-3 px-4 text-center">2</td>
                    <td className="py-3 px-4 text-center">10</td>
                    <td className="py-3 px-4 text-center">3</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">Yamaha</td>
                    <td className="py-3 px-4 text-center">180</td>
                    <td className="py-3 px-4 text-center">0</td>
                    <td className="py-3 px-4 text-center">2</td>
                    <td className="py-3 px-4 text-center">0</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">Honda</td>
                    <td className="py-3 px-4 text-center">120</td>
                    <td className="py-3 px-4 text-center">0</td>
                    <td className="py-3 px-4 text-center">1</td>
                    <td className="py-3 px-4 text-center">0</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Mercados de Apuestas para Escuderías */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 border-b pb-2">Mercados de Apuestas para Escuderías</h2>
        <div className="space-y-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <Trophy className="h-6 w-6 text-red-600" />
              <h3 className="text-xl font-bold">Campeón de Constructores</h3>
            </div>
            <p className="text-gray-700 mb-4">
              El mercado más popular para apostar en escuderías. Predice qué equipo sumará más puntos a lo largo de toda
              la temporada. Es una apuesta a largo plazo que se resuelve al final del campeonato.
            </p>
            <div className="bg-gray-100 p-4 rounded-md">
              <h4 className="font-semibold mb-2">Cuotas Campeón Constructores F1 2025</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                <div className="bg-white p-2 rounded border text-center">
                  <span className="block font-medium">Red Bull</span>
                  <span className="text-red-600 font-bold">1.75</span>
                </div>
                <div className="bg-white p-2 rounded border text-center">
                  <span className="block font-medium">McLaren</span>
                  <span className="text-red-600 font-bold">2.50</span>
                </div>
                <div className="bg-white p-2 rounded border text-center">
                  <span className="block font-medium">Ferrari</span>
                  <span className="text-red-600 font-bold">4.00</span>
                </div>
                <div className="bg-white p-2 rounded border text-center">
                  <span className="block font-medium">Mercedes</span>
                  <span className="text-red-600 font-bold">6.00</span>
                </div>
                <div className="bg-white p-2 rounded border text-center">
                  <span className="block font-medium">Aston Martin</span>
                  <span className="text-red-600 font-bold">50.00</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="h-6 w-6 text-red-600" />
              <h3 className="text-xl font-bold">Equipo con Más Victorias</h3>
            </div>
            <p className="text-gray-700 mb-4">
              Apuesta por el equipo que conseguirá más victorias durante la temporada. A diferencia del campeonato de
              constructores, aquí solo cuentan las victorias, no los puntos totales.
            </p>
            <div className="bg-gray-100 p-4 rounded-md">
              <h4 className="font-semibold mb-2">Cuotas Equipo con Más Victorias MotoGP 2025</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                <div className="bg-white p-2 rounded border text-center">
                  <span className="block font-medium">Ducati</span>
                  <span className="text-red-600 font-bold">1.40</span>
                </div>
                <div className="bg-white p-2 rounded border text-center">
                  <span className="block font-medium">KTM</span>
                  <span className="text-red-600 font-bold">5.00</span>
                </div>
                <div className="bg-white p-2 rounded border text-center">
                  <span className="block font-medium">Aprilia</span>
                  <span className="text-red-600 font-bold">7.50</span>
                </div>
                <div className="bg-white p-2 rounded border text-center">
                  <span className="block font-medium">Yamaha</span>
                  <span className="text-red-600 font-bold">15.00</span>
                </div>
                <div className="bg-white p-2 rounded border text-center">
                  <span className="block font-medium">Honda</span>
                  <span className="text-red-600 font-bold">20.00</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <Users className="h-6 w-6 text-red-600" />
              <h3 className="text-xl font-bold">Duelos Directos entre Escuderías</h3>
            </div>
            <p className="text-gray-700 mb-4">
              Apuesta por cuál de dos escuderías específicas terminará mejor en la clasificación final o en una carrera
              concreta. Este tipo de mercado reduce las opciones a solo dos equipos.
            </p>
            <div className="bg-gray-100 p-4 rounded-md">
              <h4 className="font-semibold mb-2">Ejemplo: Ferrari vs Mercedes (Temporada 2025)</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-3 rounded border text-center">
                  <span className="block font-medium">Ferrari</span>
                  <span className="text-red-600 font-bold text-lg">1.85</span>
                </div>
                <div className="bg-white p-3 rounded border text-center">
                  <span className="block font-medium">Mercedes</span>
                  <span className="text-red-600 font-bold text-lg">1.95</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consejos para Apostar en Escuderías */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 border-b pb-2">Consejos para Apostar en Escuderías</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <Info className="h-6 w-6 text-red-600" />
                <h3 className="text-xl font-bold">Analiza el Desarrollo Técnico</h3>
              </div>
              <p className="text-gray-700">
                Las escuderías con mayor capacidad de desarrollo durante la temporada suelen mejorar significativamente.
                Presta atención a las actualizaciones técnicas y su impacto en el rendimiento a lo largo del año.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <Info className="h-6 w-6 text-red-600" />
                <h3 className="text-xl font-bold">Evalúa la Dupla de Pilotos</h3>
              </div>
              <p className="text-gray-700">
                Para el campeonato de constructores, ambos pilotos suman puntos. Un equ ipo con dos pilotos competitivos
                tiene ventaja sobre equipos con un solo piloto destacado.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <Info className="h-6 w-6 text-red-600" />
                <h3 className="text-xl font-bold">Considera los Circuitos Favorables</h3>
              </div>
              <p className="text-gray-700">
                Algunas escuderías rinden mejor en ciertos tipos de circuitos. Analiza el historial de cada equipo en
                las pistas del calendario antes de apostar.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <Info className="h-6 w-6 text-red-600" />
                <h3 className="text-xl font-bold">Fiabilidad del Monoplaza</h3>
              </div>
              <p className="text-gray-700">
                La fiabilidad es crucial para sumar puntos consistentemente. Un coche rápido pero poco fiable puede
                perder muchos puntos por abandonos, afectando las apuestas a largo plazo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Preguntas Frecuentes */}
      <div className="container mx-auto px-4 py-12">
        <PreguntasFrecuentes titulo="Preguntas frecuentes sobre escuderías" preguntas={preguntasEscuderias} />
      </div>

      {/* CTA section */}
      <section className="py-12 bg-slate-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">¿Listo para apostar en las próximas carreras?</h2>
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
