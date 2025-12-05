import Link from "next/link"
import Image from "next/image"
// Importar correctamente el componente PreguntasFrecuentes
import PreguntasFrecuentes from "@/app/components/preguntas-frecuentes"
import { ChevronRight } from "lucide-react"

export default function PilotosPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero section */}
      <div className="bg-[#000E2F] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-f1-red">Pilotos</span> de automovilismo
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto">
            Conoce a los mejores pilotos de motor del mundo. Estadísticas, perfiles y análisis para tus apuestas en F1,
            MotoGP y Rally.
          </p>
        </div>
      </div>

      {/* Pilotos destacados section */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Pilotos destacados 2025</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Max Verstappen */}
          <div className="bg-white rounded-custom border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-4 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                    F1
                  </div>
                  <h3 className="text-xl font-bold">Max Verstappen</h3>
                </div>
                <div className="bg-amber-100 text-amber-800 text-xs font-medium px-2 py-1 rounded">CAMPEÓN 2024</div>
              </div>
            </div>

            <div className="h-56 bg-slate-200 relative">
              <Image src="/placeholder.svg?height=400&width=600" alt="Max Verstappen" fill className="object-cover" />
            </div>

            <div className="p-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-slate-500">Equipo</p>
                  <p className="font-medium">Red Bull Racing</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Nacionalidad</p>
                  <p className="font-medium">Países Bajos</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Victorias 2024</p>
                  <p className="font-medium text-f1-red">15</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Poles 2024</p>
                  <p className="font-medium">12</p>
                </div>
              </div>

              <p className="text-sm text-slate-600 mb-4">
                Verstappen ha dominado la F1 en los últimos años con su agresivo estilo de pilotaje y consistencia. Sus
                cuotas para ganar suelen ser bajas debido a su favoritismo.
              </p>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">Cuota campeón 2025:</p>
                  <p className="font-bold text-f1-red">1.75</p>
                </div>
                <Link
                  href="/pilotos/max-verstappen"
                  className="text-f1-red hover:underline text-sm font-medium flex items-center"
                >
                  Ver perfil completo
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Francesco Bagnaia */}
          <div className="bg-white rounded-custom border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-4 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                    GP
                  </div>
                  <h3 className="text-xl font-bold">Francesco Bagnaia</h3>
                </div>
                <div className="bg-amber-100 text-amber-800 text-xs font-medium px-2 py-1 rounded">CAMPEÓN 2024</div>
              </div>
            </div>

            <div className="h-56 bg-slate-200 relative">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Francesco Bagnaia"
                fill
                className="object-cover"
              />
            </div>

            <div className="p-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-slate-500">Equipo</p>
                  <p className="font-medium">Ducati Lenovo Team</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Nacionalidad</p>
                  <p className="font-medium">Italia</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Victorias 2024</p>
                  <p className="font-medium text-f1-red">9</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Poles 2024</p>
                  <p className="font-medium">8</p>
                </div>
              </div>

              <p className="text-sm text-slate-600 mb-4">
                Bagnaia ha consolidado su dominio en MotoGP con Ducati. Destaca especialmente en clasificación y en
                circuitos con largas rectas donde puede aprovechar la potencia de su moto.
              </p>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">Cuota campeón 2025:</p>
                  <p className="font-bold text-f1-red">2.25</p>
                </div>
                <Link
                  href="/pilotos/francesco-bagnaia"
                  className="text-f1-red hover:underline text-sm font-medium flex items-center"
                >
                  Ver perfil completo
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Kalle Rovanperä */}
          <div className="bg-white rounded-custom border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-4 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                    R
                  </div>
                  <h3 className="text-xl font-bold">Kalle Rovanperä</h3>
                </div>
                <div className="bg-amber-100 text-amber-800 text-xs font-medium px-2 py-1 rounded">CAMPEÓN 2024</div>
              </div>
            </div>

            <div className="h-56 bg-slate-200 relative">
              <Image src="/placeholder.svg?height=400&width=600" alt="Kalle Rovanperä" fill className="object-cover" />
            </div>

            <div className="p-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-slate-500">Equipo</p>
                  <p className="font-medium">Toyota Gazoo Racing</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Nacionalidad</p>
                  <p className="font-medium">Finlandia</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Victorias 2024</p>
                  <p className="font-medium text-f1-red">5</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Mejor superficie</p>
                  <p className="font-medium">Grava</p>
                </div>
              </div>

              <p className="text-sm text-slate-600 mb-4">
                El joven finlandés ha revolucionado el WRC con su talento precoz. Es especialmente fuerte en rallies de
                grava y en condiciones de baja adherencia.
              </p>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">Cuota campeón 2025:</p>
                  <p className="font-bold text-f1-red">2.50</p>
                </div>
                <Link
                  href="/pilotos/kalle-rovanpera"
                  className="text-f1-red hover:underline text-sm font-medium flex items-center"
                >
                  Ver perfil completo
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bonos especiales section */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Bonos especiales para apuestas a pilotos</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-custom border border-slate-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                1
              </div>
              <h3 className="text-xl font-bold">Bono de bienvenida</h3>
            </div>
            <p className="text-slate-600 mb-4">
              Hasta 100€ en apuestas gratis para nuevos usuarios que apuesten en carreras de motor.
            </p>
            <Link
              href="/bonos/bienvenida"
              className="inline-block bg-f1-blue hover:bg-f1-red text-white font-medium rounded-custom px-4 py-2 transition-colors"
            >
              Obtener bono
            </Link>
          </div>

          <div className="bg-white rounded-custom border border-slate-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                2
              </div>
              <h3 className="text-xl font-bold">Apuesta sin riesgo</h3>
            </div>
            <p className="text-slate-600 mb-4">
              Apuesta hasta 50€ al ganador de cualquier carrera y si pierdes, recupera tu apuesta.
            </p>
            <Link
              href="/bonos/sin-riesgo"
              className="inline-block bg-f1-blue hover:bg-f1-red text-white font-medium rounded-custom px-4 py-2 transition-colors"
            >
              Obtener bono
            </Link>
          </div>

          <div className="bg-white rounded-custom border border-slate-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                3
              </div>
              <h3 className="text-xl font-bold">Cuotas mejoradas</h3>
            </div>
            <p className="text-slate-600 mb-4">
              Cuotas aumentadas en un 25% para apuestas combinadas de 3 o más pilotos.
            </p>
            <Link
              href="/bonos/cuotas-mejoradas"
              className="inline-block bg-f1-blue hover:bg-f1-red text-white font-medium rounded-custom px-4 py-2 transition-colors"
            >
              Obtener bono
            </Link>
          </div>
        </div>
      </div>

      {/* Rivalidades destacadas */}
      <div className="container mx-auto px-4 py-12 bg-white rounded-custom border border-slate-200 mb-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Rivalidades destacadas</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-50 rounded-custom p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <div className="bg-f1-red text-white rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs mr-2">
                  F1
                </div>
                <h3 className="font-bold text-lg">Verstappen vs Hamilton</h3>
              </div>
              <div className="text-xs bg-slate-200 px-2 py-1 rounded-full">Temporada 2025</div>
            </div>

            <div className="flex justify-between items-center mb-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-slate-200 rounded-full mx-auto mb-2 relative overflow-hidden">
                  <Image
                    src="/placeholder.svg?height=100&width=100"
                    alt="Max Verstappen"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="font-medium text-sm">Verstappen</p>
              </div>

              <div className="text-center">
                <p className="text-2xl font-bold text-slate-400">VS</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-slate-200 rounded-full mx-auto mb-2 relative overflow-hidden">
                  <Image
                    src="/placeholder.svg?height=100&width=100"
                    alt="Lewis Hamilton"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="font-medium text-sm">Hamilton</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <p className="text-xs text-slate-500">Victorias 2024</p>
                <p className="font-bold text-f1-red">15</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-500">Enfrentamientos directos</p>
                <p className="font-bold">18-4</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-500">Victorias 2024</p>
                <p className="font-bold text-f1-red">2</p>
              </div>
            </div>

            <Link
              href="/rivalidades/verstappen-hamilton"
              className="block w-full text-center bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium rounded-custom px-4 py-2 transition-colors"
            >
              Ver historial completo
            </Link>
          </div>

          <div className="bg-slate-50 rounded-custom p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <div className="bg-f1-red text-white rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs mr-2">
                  GP
                </div>
                <h3 className="font-bold text-lg">Bagnaia vs Márquez</h3>
              </div>
              <div className="text-xs bg-slate-200 px-2 py-1 rounded-full">Temporada 2025</div>
            </div>

            <div className="flex justify-between items-center mb-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-slate-200 rounded-full mx-auto mb-2 relative overflow-hidden">
                  <Image
                    src="/placeholder.svg?height=100&width=100"
                    alt="Francesco Bagnaia"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="font-medium text-sm">Bagnaia</p>
              </div>

              <div className="text-center">
                <p className="text-2xl font-bold text-slate-400">VS</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-slate-200 rounded-full mx-auto mb-2 relative overflow-hidden">
                  <Image src="/placeholder.svg?height=100&width=100" alt="Marc Márquez" fill className="object-cover" />
                </div>
                <p className="font-medium text-sm">Márquez</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <p className="text-xs text-slate-500">Victorias 2024</p>
                <p className="font-bold text-f1-red">9</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-500">Enfrentamientos directos</p>
                <p className="font-bold">11-9</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-500">Victorias 2024</p>
                <p className="font-bold text-f1-red">5</p>
              </div>
            </div>

            <Link
              href="/rivalidades/bagnaia-marquez"
              className="block w-full text-center bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium rounded-custom px-4 py-2 transition-colors"
            >
              Ver historial completo
            </Link>
          </div>
        </div>
      </div>

      {/* Estadísticas de pilotos */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center mb-8">
          <svg
            className="w-6 h-6 text-f1-red mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
            />
          </svg>
          <h2 className="text-2xl md:text-3xl font-bold">Estadísticas de pilotos para apuestas</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div>
            <h3 className="font-bold text-lg mb-4">Fórmula 1</h3>
            <div className="overflow-x-auto">
              <table className="w-full stats-table">
                <thead>
                  <tr>
                    <th>Piloto</th>
                    <th>Victorias</th>
                    <th>Podios</th>
                    <th>Poles</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Verstappen</td>
                    <td className="text-f1-red">15</td>
                    <td>20</td>
                    <td>12</td>
                  </tr>
                  <tr>
                    <td>Norris</td>
                    <td className="text-f1-red">4</td>
                    <td>15</td>
                    <td>5</td>
                  </tr>
                  <tr>
                    <td>Leclerc</td>
                    <td className="text-f1-red">3</td>
                    <td>12</td>
                    <td>7</td>
                  </tr>
                  <tr>
                    <td>Hamilton</td>
                    <td className="text-f1-red">2</td>
                    <td>10</td>
                    <td>3</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-slate-500 mt-2">Estadísticas temporada 2024</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">MotoGP</h3>
            <div className="overflow-x-auto">
              <table className="w-full stats-table">
                <thead>
                  <tr>
                    <th>Piloto</th>
                    <th>Victorias</th>
                    <th>Podios</th>
                    <th>Poles</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Bagnaia</td>
                    <td className="text-f1-red">9</td>
                    <td>14</td>
                    <td>8</td>
                  </tr>
                  <tr>
                    <td>Martin</td>
                    <td className="text-f1-red">7</td>
                    <td>15</td>
                    <td>6</td>
                  </tr>
                  <tr>
                    <td>Márquez</td>
                    <td className="text-f1-red">5</td>
                    <td>11</td>
                    <td>4</td>
                  </tr>
                  <tr>
                    <td>Bastianini</td>
                    <td className="text-f1-red">3</td>
                    <td>9</td>
                    <td>2</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-slate-500 mt-2">Estadísticas temporada 2024</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">WRC (Rally)</h3>
            <div className="overflow-x-auto">
              <table className="w-full stats-table">
                <thead>
                  <tr>
                    <th>Piloto</th>
                    <th>Victorias</th>
                    <th>Podios</th>
                    <th>Etapas</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Rovanperä</td>
                    <td className="text-f1-red">5</td>
                    <td>8</td>
                    <td>42</td>
                  </tr>
                  <tr>
                    <td>Neuville</td>
                    <td className="text-f1-red">4</td>
                    <td>9</td>
                    <td>35</td>
                  </tr>
                  <tr>
                    <td>Tänak</td>
                    <td className="text-f1-red">3</td>
                    <td>7</td>
                    <td>38</td>
                  </tr>
                  <tr>
                    <td>Evans</td>
                    <td className="text-f1-red">2</td>
                    <td>6</td>
                    <td>29</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-slate-500 mt-2">Estadísticas temporada 2024</p>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-custom p-4 text-amber-800 text-sm">
          <div className="flex items-start">
            <svg
              className="w-5 h-5 text-amber-600 mr-2 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <p>
              Las estadísticas históricas son una herramienta valiosa, pero recuerda que el rendimiento pasado no
              garantiza resultados futuros. Considera siempre factores como la forma actual, el circuito específico y
              las condiciones de carrera. <strong>Apuesta siempre con responsabilidad.</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Mercados de apuestas */}
      <div className="container mx-auto px-4 py-12 bg-white rounded-custom border border-slate-200 mb-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Mercados de apuestas para pilotos</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="border border-slate-200 rounded-custom overflow-hidden">
            <div className="bg-[#000E2F] text-white p-4">
              <h3 className="font-bold">Ganador de carrera</h3>
            </div>
            <div className="p-4">
              <p className="text-sm text-slate-600 mb-4">
                Apuesta al piloto que ganará una carrera específica. El mercado más popular en apuestas de motor.
              </p>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Verstappen (GP España)</span>
                  <span className="font-bold">1.65</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Bagnaia (GP Holanda)</span>
                  <span className="font-bold">2.10</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Rovanperä (Rally Polonia)</span>
                  <span className="font-bold">2.25</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-slate-200 rounded-custom overflow-hidden">
            <div className="bg-[#000E2F] text-white p-4">
              <h3 className="font-bold">Podio</h3>
            </div>
            <div className="p-4">
              <p className="text-sm text-slate-600 mb-4">
                Apuesta a si un piloto terminará entre los tres primeros en una carrera.
              </p>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Norris (GP España)</span>
                  <span className="font-bold">1.40</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Márquez (GP Holanda)</span>
                  <span className="font-bold">1.75</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Neuville (Rally Polonia)</span>
                  <span className="font-bold">1.60</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-slate-200 rounded-custom overflow-hidden">
            <div className="bg-[#000E2F] text-white p-4">
              <h3 className="font-bold">Campeón del mundo</h3>
            </div>
            <div className="p-4">
              <p className="text-sm text-slate-600 mb-4">
                Apuesta al piloto que ganará el campeonato del mundo en su categoría.
              </p>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Verstappen (F1 2025)</span>
                  <span className="font-bold">1.75</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Bagnaia (MotoGP 2025)</span>
                  <span className="font-bold">2.25</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Rovanperä (WRC 2025)</span>
                  <span className="font-bold">2.50</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-slate-200 rounded-custom overflow-hidden">
            <div className="bg-[#000E2F] text-white p-4">
              <h3 className="font-bold">Pole position</h3>
            </div>
            <div className="p-4">
              <p className="text-sm text-slate-600 mb-4">
                Apuesta al piloto que conseguirá la primera posición en la clasificación.
              </p>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Verstappen (GP España)</span>
                  <span className="font-bold">1.80</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Bagnaia (GP Holanda)</span>
                  <span className="font-bold">2.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Leclerc (GP España)</span>
                  <span className="font-bold">3.50</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-slate-200 rounded-custom overflow-hidden">
            <div className="bg-[#000E2F] text-white p-4">
              <h3 className="font-bold">Duelos directos</h3>
            </div>
            <div className="p-4">
              <p className="text-sm text-slate-600 mb-4">
                Apuesta a qué piloto quedará mejor posicionado entre dos específicos.
              </p>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Verstappen vs Hamilton</span>
                  <span className="font-bold">1.30 / 3.25</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Bagnaia vs Márquez</span>
                  <span className="font-bold">1.85 / 1.85</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Rovanperä vs Neuville</span>
                  <span className="font-bold">1.65 / 2.10</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-slate-200 rounded-custom overflow-hidden">
            <div className="bg-[#000E2F] text-white p-4">
              <h3 className="font-bold">Puntos por carrera</h3>
            </div>
            <div className="p-4">
              <p className="text-sm text-slate-600 mb-4">
                Apuesta a si un piloto conseguirá más o menos de cierta cantidad de puntos.
              </p>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Verstappen +18.5 puntos</span>
                  <span className="font-bold">1.70</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Bagnaia +20.5 puntos</span>
                  <span className="font-bold">1.90</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Norris +15.5 puntos</span>
                  <span className="font-bold">1.85</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Consejos para apostar */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Consejos para apostar en pilotos</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-custom border border-slate-200 p-6">
            <div className="flex items-center mb-4">
              <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                1
              </div>
              <h3 className="text-xl font-bold">Analiza el historial del piloto</h3>
            </div>
            <p className="text-slate-600 mb-4">
              Algunos pilotos tienen circuitos donde históricamente rinden mejor. Por ejemplo, Hamilton en Silverstone o
              Márquez en el circuito de las Américas.
            </p>
            <ul className="list-disc list-inside text-slate-600 space-y-2 text-sm">
              <li>Revisa los resultados de los últimos 3 años en cada circuito</li>
              <li>Considera la adaptación del piloto a diferentes condiciones climáticas</li>
              <li>Analiza su rendimiento en circuitos con características similares</li>
            </ul>
          </div>

          <div className="bg-white rounded-custom border border-slate-200 p-6">
            <div className="flex items-center mb-4">
              <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                2
              </div>
              <h3 className="text-xl font-bold">Evalúa el rendimiento del equipo</h3>
            </div>
            <p className="text-slate-600 mb-4">
              En deportes de motor, el rendimiento del vehículo es tan importante como la habilidad del piloto. Un gran
              piloto en un coche inferior tendrá dificultades para ganar.
            </p>
            <ul className="list-disc list-inside text-slate-600 space-y-2 text-sm">
              <li>Sigue las actualizaciones técnicas de los equipos</li>
              <li>Considera el rendimiento del motor en diferentes tipos de circuitos</li>
              <li>Analiza la estrategia del equipo en carreras anteriores</li>
            </ul>
          </div>

          <div className="bg-white rounded-custom border border-slate-200 p-6">
            <div className="flex items-center mb-4">
              <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                3
              </div>
              <h3 className="text-xl font-bold">Considera las condiciones de carrera</h3>
            </div>
            <p className="text-slate-600 mb-4">
              Las condiciones meteorológicas pueden cambiar drásticamente el resultado de una carrera. Algunos pilotos
              destacan especialmente en mojado o con altas temperaturas.
            </p>
            <ul className="list-disc list-inside text-slate-600 space-y-2 text-sm">
              <li>Revisa el pronóstico del tiempo para el fin de semana de carrera</li>
              <li>Identifica pilotos que históricamente rinden bien en condiciones específicas</li>
              <li>Considera cómo afectan las temperaturas al rendimiento de los neumáticos</li>
            </ul>
          </div>

          <div className="bg-white rounded-custom border border-slate-200 p-6">
            <div className="flex items-center mb-4">
              <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                4
              </div>
              <h3 className="text-xl font-bold">Diversifica tus apuestas</h3>
            </div>
            <p className="text-slate-600 mb-4">
              No pongas todos tus huevos en la misma canasta. Considera diferentes mercados de apuestas para maximizar
              tus oportunidades.
            </p>
            <ul className="list-disc list-inside text-slate-600 space-y-2 text-sm">
              <li>Combina apuestas a ganador con apuestas a podio o puntos</li>
              <li>Considera apuestas a largo plazo como el campeón del mundo</li>
              <li>Utiliza apuestas en directo para aprovechar situaciones específicas durante la carrera</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Próximos eventos */}
      <div className="container mx-auto px-4 py-12 bg-white rounded-custom border border-slate-200 mb-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Próximos eventos destacados</h2>

        <div className="space-y-4">
          <div className="border border-slate-200 rounded-custom p-4 hover:shadow-sm transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                  F1
                </div>
                <div>
                  <h3 className="font-bold">GP de España</h3>
                  <p className="text-sm text-slate-500">Circuit de Barcelona-Catalunya</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium">23-25 Junio 2023</p>
                <Link href="/apuestas/formula-1/gp-espana" className="text-f1-red hover:underline text-sm font-medium">
                  Ver apuestas
                </Link>
              </div>
            </div>
          </div>

          <div className="border border-slate-200 rounded-custom p-4 hover:shadow-sm transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                  GP
                </div>
                <div>
                  <h3 className="font-bold">GP de Holanda</h3>
                  <p className="text-sm text-slate-500">TT Circuit Assen</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium">23-25 Junio 2023</p>
                <Link href="/apuestas/motogp/gp-holanda" className="text-f1-red hover:underline text-sm font-medium">
                  Ver apuestas
                </Link>
              </div>
            </div>
          </div>

          <div className="border border-slate-200 rounded-custom p-4 hover:shadow-sm transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-f1-red text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
                  WRC
                </div>
                <div>
                  <h3 className="font-bold">Rally de Polonia</h3>
                  <p className="text-sm text-slate-500">Mikołajki</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium">29 Junio - 2 Julio 2023</p>
                <Link href="/apuestas/rally/polonia" className="text-f1-red hover:underline text-sm font-medium">
                  Ver apuestas
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ section */}
      <div className="container mx-auto px-4 py-12">
        <PreguntasFrecuentes
          titulo="Preguntas frecuentes sobre pilotos"
          preguntas={[
            {
              id: 1,
              pregunta: "¿Qué factores debo considerar al apostar por un piloto?",
              respuesta:
                "Debes considerar el historial del piloto en el circuito específico, el rendimiento reciente, la competitividad de su vehículo, las condiciones climáticas previstas y la posición de salida. También es importante analizar su estilo de conducción y cómo se adapta a las características del circuito.",
            },
            {
              id: 2,
              pregunta: "¿Cómo afecta el equipo al rendimiento de un piloto?",
              respuesta:
                "En deportes de motor, el equipo y el vehículo son fundamentales. Un piloto excepcional en un coche inferior tendrá dificultades para competir con pilotos en equipos punteros. Es importante evaluar tanto la habilidad del piloto como la competitividad de su equipo, la estrategia de carrera y la fiabilidad del vehículo.",
            },
            {
              id: 3,
              pregunta: "¿Qué tipos de apuestas existen para pilotos?",
              respuesta:
                'Existen numerosos mercados: ganador de carrera, podio, pole position, puntos, duelos directos entre pilotos, campeón del mundo, mejor piloto de un equipo, y apuestas especiales como "safety car" o número de adelantamientos. Cada mercado tiene sus propias características y requiere diferentes análisis.',
            },
            {
              id: 4,
              pregunta: "¿Cómo puedo seguir el rendimiento de los pilotos?",
              respuesta:
                "Puedes seguir el rendimiento a través de las transmisiones oficiales, sitios web especializados, redes sociales de equipos y pilotos, y aplicaciones dedicadas. En ApuestaMotor también ofrecemos análisis detallados y estadísticas actualizadas de todos los pilotos en las principales competiciones.",
            },
          ]}
        />
      </div>
      {/* CTA section */}
      <div className="bg-[#0a1022] text-white py-12">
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
      </div>
    </div>
  )
}
