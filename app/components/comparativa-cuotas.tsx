import Image from "next/image"
import Link from "next/link"
import { ExternalLink, BarChart3, TrendingUp, Star, DollarSign } from "lucide-react"

interface CasaApuestaCuotasProps {
  id: number
  nombre: string
  logo: string
  cuotas: {
    f1: string
    motogp: string
    rally: string
    nascar: string
    formulaE: string
    superbikes: string
  }
}

const casasApuestasCuotas: CasaApuestaCuotasProps[] = [
  {
    id: 1,
    nombre: "BetMotor",
    logo: "/placeholder.svg?height=60&width=180",
    cuotas: {
      f1: "96.75%",
      motogp: "95.80%",
      rally: "94.25%",
      nascar: "93.50%",
      formulaE: "92.90%",
      superbikes: "94.10%",
    },
  },
  {
    id: 2,
    nombre: "SpeedBet",
    logo: "/placeholder.svg?height=60&width=180",
    cuotas: {
      f1: "95.40%",
      motogp: "96.20%",
      rally: "97.15%",
      nascar: "94.75%",
      formulaE: "93.30%",
      superbikes: "92.85%",
    },
  },
  {
    id: 3,
    nombre: "RacingOdds",
    logo: "/placeholder.svg?height=60&width=180",
    cuotas: {
      f1: "94.90%",
      motogp: "94.35%",
      rally: "93.80%",
      nascar: "95.25%",
      formulaE: "96.40%",
      superbikes: "95.70%",
    },
  },
  {
    id: 4,
    nombre: "MotorBet",
    logo: "/placeholder.svg?height=60&width=180",
    cuotas: {
      f1: "97.20%",
      motogp: "93.75%",
      rally: "92.60%",
      nascar: "91.85%",
      formulaE: "94.50%",
      superbikes: "93.95%",
    },
  },
]

export function ComparativaCuotas() {
  return (
    <div className="bg-white rounded-custom p-6 border border-slate-200 mt-8">
      <div className="flex items-center justify-center mb-4">
        <BarChart3 className="text-f1-red h-7 w-7 mr-3" />
        <h3 className="text-2xl font-bold text-center">Cuotas para maximizar tus apuestas en deportes de motor</h3>
      </div>

      <div className="max-w-4xl mx-auto">
        <p className="text-slate-700 mb-4">
          Lo primero a tener en cuenta es que las cuotas son altamente cambiantes, por lo que aquí solo{" "}
          <span className="font-semibold">podemos ofrecer estimaciones aproximadas</span>. Las cuotas reflejan la
          probabilidad de que ocurra un resultado específico, como que Max Verstappen gane el Gran Premio de Mónaco o
          que Ducati consiga el podio en Jerez.
        </p>

        <p className="text-slate-700 mb-6">
          Las casas de apuestas online determinan las cuotas considerando{" "}
          <span className="font-semibold">
            factores como los resultados previos, estadísticas, rendimiento de pilotos y equipos, y volumen de apuestas
          </span>{" "}
          y, naturalmente, su propio beneficio. En el mundo del motor, las cuotas pueden variar significativamente
          dependiendo de la categoría y el tipo de evento.
        </p>
      </div>

      <div className="overflow-x-auto mt-8">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="p-3 text-left min-w-[180px]"></th>
              <th className="p-3 text-center uppercase text-xs font-semibold text-slate-600">
                <div className="flex flex-col items-center">
                  <TrendingUp className="h-4 w-4 mb-1 text-f1-red" />
                  <span>
                    Cuotas de
                    <br />
                    Fórmula 1
                  </span>
                </div>
              </th>
              <th className="p-3 text-center uppercase text-xs font-semibold text-slate-600">
                <div className="flex flex-col items-center">
                  <TrendingUp className="h-4 w-4 mb-1 text-f1-red" />
                  <span>
                    Cuotas de
                    <br />
                    MotoGP
                  </span>
                </div>
              </th>
              <th className="p-3 text-center uppercase text-xs font-semibold text-slate-600">
                <div className="flex flex-col items-center">
                  <TrendingUp className="h-4 w-4 mb-1 text-f1-red" />
                  <span>
                    Cuotas de
                    <br />
                    Rally
                  </span>
                </div>
              </th>
              <th className="p-3 text-center uppercase text-xs font-semibold text-slate-600">
                <div className="flex flex-col items-center">
                  <TrendingUp className="h-4 w-4 mb-1 text-f1-red" />
                  <span>
                    Cuotas de
                    <br />
                    NASCAR
                  </span>
                </div>
              </th>
              <th className="p-3 text-center uppercase text-xs font-semibold text-slate-600">
                <div className="flex flex-col items-center">
                  <TrendingUp className="h-4 w-4 mb-1 text-f1-red" />
                  <span>
                    Cuotas de
                    <br />
                    Fórmula E
                  </span>
                </div>
              </th>
              <th className="p-3 text-center uppercase text-xs font-semibold text-slate-600">
                <div className="flex flex-col items-center">
                  <TrendingUp className="h-4 w-4 mb-1 text-f1-red" />
                  <span>
                    Cuotas de
                    <br />
                    Superbikes
                  </span>
                </div>
              </th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {casasApuestasCuotas.map((casa, index) => (
              <tr key={casa.id} className={`border-b border-slate-200 ${index % 2 === 0 ? "bg-white" : "bg-slate-50"}`}>
                <td className="p-4">
                  <div className="flex items-center">
                    <Image
                      src={casa.logo || "/placeholder.svg"}
                      alt={casa.nombre}
                      width={120}
                      height={40}
                      className="h-10 w-auto object-contain"
                    />
                  </div>
                </td>
                <td className="p-3 text-center">
                  <span className="text-lg font-bold text-slate-800 flex items-center justify-center">
                    <Star className="h-4 w-4 mr-1 text-amber-500" />
                    {casa.cuotas.f1}
                  </span>
                </td>
                <td className="p-3 text-center">
                  <span className="text-lg font-bold text-slate-800 flex items-center justify-center">
                    <Star className="h-4 w-4 mr-1 text-amber-500" />
                    {casa.cuotas.motogp}
                  </span>
                </td>
                <td className="p-3 text-center">
                  <span className="text-lg font-bold text-slate-800 flex items-center justify-center">
                    <Star className="h-4 w-4 mr-1 text-amber-500" />
                    {casa.cuotas.rally}
                  </span>
                </td>
                <td className="p-3 text-center">
                  <span className="text-lg font-bold text-slate-800 flex items-center justify-center">
                    <Star className="h-4 w-4 mr-1 text-amber-500" />
                    {casa.cuotas.nascar}
                  </span>
                </td>
                <td className="p-3 text-center">
                  <span className="text-lg font-bold text-slate-800 flex items-center justify-center">
                    <Star className="h-4 w-4 mr-1 text-amber-500" />
                    {casa.cuotas.formulaE}
                  </span>
                </td>
                <td className="p-3 text-center">
                  <span className="text-lg font-bold text-slate-800 flex items-center justify-center">
                    <Star className="h-4 w-4 mr-1 text-amber-500" />
                    {casa.cuotas.superbikes}
                  </span>
                </td>
                <td className="p-3">
                  <Link
                    href={`/casas-apuestas/${casa.nombre.toLowerCase()}`}
                    className="inline-flex items-center justify-center rounded-custom border border-f1-blue hover:border-f1-red bg-f1-blue hover:bg-f1-red px-4 py-2.5 text-sm font-medium text-white transition-colors whitespace-nowrap"
                  >
                    <DollarSign className="h-4 w-4 mr-1.5" />
                    Ver Más
                    <ExternalLink className="ml-1.5 h-4 w-4" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 bg-slate-50 p-4 rounded-custom text-sm text-slate-600">
        <p>
          <span className="font-semibold">Nota:</span> Los porcentajes mostrados representan el payout medio (RTP -
          Return To Player) que cada casa de apuestas ofrece para las diferentes categorías de deportes de motor. Un
          porcentaje más alto indica mejores cuotas para el apostante. Estos valores son aproximados y pueden variar
          según el evento específico y el momento de la temporada.
        </p>
      </div>
    </div>
  )
}
