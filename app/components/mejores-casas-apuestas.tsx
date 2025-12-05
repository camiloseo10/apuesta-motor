import Image from "next/image"
import Link from "next/link"
import {
  ExternalLink,
  Star,
  Award,
  Shield,
  LightbulbIcon as LightBulb,
  Map,
  Cloud,
  Timer,
  Zap,
  Scale,
  HelpCircle,
  Wallet,
  Target,
  BarChart2,
} from "lucide-react"
import { ComparativaCuotas } from "./comparativa-cuotas"
import { GuiasApuestasMotor } from "./guias-apuestas-motor"
import { AutorSeccion } from "./autor-seccion"

interface CasaApuestaProps {
  id: number
  nombre: string
  logo: string
  descripcion: string
  ventajas: string[]
  porcentajePago: string
  especialidad: string
  cta: string
}

const casasApuestas: CasaApuestaProps[] = [
  {
    id: 1,
    nombre: "BetMotor",
    logo: "/placeholder.svg?height=60&width=180",
    descripcion:
      "Se posiciona como líder en apuestas de automovilismo, con una media de pagos del 97,2%, ofreciendo a los usuarios experiencias de apuestas atractivas en F1, MotoGP y otras competiciones. Su elevada tasa de retorno demuestra el compromiso de BetMotor en brindar valor en sus cuotas.",
    ventajas: [
      "Cuotas competitivas en tiempo real para todas las carreras",
      "Estadísticas detalladas de pilotos y escuderías",
      "Streaming en vivo de algunas competiciones",
      "Bonos exclusivos para nuevos usuarios",
    ],
    porcentajePago: "97,2%",
    especialidad: "Fórmula 1 y MotoGP",
    cta: "¡Regístrate hoy en BetMotor y lleva tus apuestas al máximo!",
  },
  {
    id: 2,
    nombre: "SpeedBet",
    logo: "/placeholder.svg?height=60&width=180",
    descripcion:
      "Sobresale en el sector de apuestas deportivas con una media de pagos del 96,8%, una de las más altas en el mercado. Esta destacada tasa de retorno refleja su compromiso en brindar valor a sus usuarios, especialmente con algunas de las mejores cuotas para eventos de automovilismo.",
    ventajas: [
      "Amplia cobertura de competiciones internacionales",
      "Mercados especiales para clasificaciones y vueltas rápidas",
      "Análisis previos a cada Gran Premio",
      "Apuestas combinadas con cuotas mejoradas",
    ],
    porcentajePago: "96,8%",
    especialidad: "Rally y NASCAR",
    cta: "¡Regístrate hoy en SpeedBet y lleva tus apuestas al siguiente nivel!",
  },
  {
    id: 3,
    nombre: "RacingOdds",
    logo: "/placeholder.svg?height=60&width=180",
    descripcion:
      "Se ha consolidado como una de las plataformas de apuestas más confiables para los aficionados al motor, con una media de pagos del 96,5%. Esta destacada tasa de retorno refleja su dedicación en ofrecer cuotas competitivas, especialmente en eventos de automovilismo y otras competiciones importantes.",
    ventajas: [
      "Interfaz especializada para apuestas de motor",
      "Notificaciones personalizadas para tus pilotos favoritos",
      "Programa de fidelidad para apostadores frecuentes",
      "Retiros rápidos y seguros",
    ],
    porcentajePago: "96,5%",
    especialidad: "Fórmula E y Superbikes",
    cta: "¡Regístrate en RacingOdds hoy y maximiza el valor de tus apuestas!",
  },
]

export function MejoresCasasApuestas() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black text-center mb-4">
          Apuestas deportivas de automovilismo en España 2025
        </h2>

        <div className="text-center mb-10 max-w-4xl mx-auto">
          <p className="text-slate-700 mb-4">
            Hemos evaluado a fondo todas las plataformas seguras y autorizadas en España y te presentamos las{" "}
            <span className="font-bold text-f1-red">mejores casas de apuestas online para automovilismo en 2025</span>.
          </p>
          <p className="text-slate-700">
            En esta selección destacamos operadores con amplios catálogos de deportes de motor, diversos campeonatos y
            mercados atractivos con cuotas competitivas.
            <span className="font-semibold"> Encabezando nuestro ranking se encuentra BetMotor</span>, que reúne todos
            los elementos esenciales para que aproveches al máximo tus apuestas en F1, MotoGP, Rally y otras
            competiciones.
          </p>
        </div>

        <h3 className="text-2xl md:text-3xl font-bold text-center mb-10">
          Nuestro top 3 en cuotas para apuestas de automovilismo
        </h3>

        <div className="space-y-12">
          {casasApuestas.map((casa) => (
            <div
              key={casa.id}
              className="bg-white rounded-custom border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Logo y posición */}
                <div className="bg-slate-100 p-6 flex flex-col items-center justify-center md:border-r border-slate-200">
                  <div className="relative w-12 h-12 mb-4">
                    <div className="absolute inset-0 flex items-center justify-center bg-f1-red text-white rounded-full font-bold text-lg">
                      {casa.id}
                    </div>
                  </div>
                  <div className="mb-4">
                    <Image
                      src={casa.logo || "/placeholder.svg"}
                      alt={casa.nombre}
                      width={180}
                      height={60}
                      className="object-contain"
                    />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-800">{casa.nombre}</h4>
                </div>

                {/* Información principal */}
                <div className="p-6 md:col-span-3">
                  <div className="flex flex-wrap gap-3 mb-4">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-green-100 text-green-800">
                      <Star className="w-4 h-4 mr-1.5" /> Pago: {casa.porcentajePago}
                    </span>
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                      <Award className="w-4 h-4 mr-1.5" /> Especialidad: {casa.especialidad}
                    </span>
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-amber-100 text-amber-800">
                      <Shield className="w-4 h-4 mr-1.5" /> Licencia regulada
                    </span>
                  </div>

                  <p className="text-slate-700 mb-4">{casa.descripcion}</p>

                  <div className="mb-6">
                    <h5 className="font-semibold text-slate-900 mb-2">Ventajas principales:</h5>
                    <ul className="space-y-1">
                      {casa.ventajas.map((ventaja, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-f1-red mr-2">•</span>
                          <span className="text-slate-700">{ventaja}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 items-center">
                    <p className="font-medium text-slate-800">{casa.cta}</p>
                    <Link
                      href={`/casas-apuestas/${casa.nombre.toLowerCase()}`}
                      className="inline-flex items-center justify-center rounded-custom border-2 border-f1-blue hover:border-f1-red bg-f1-blue hover:bg-f1-red px-6 py-3 text-base font-medium text-white transition-colors whitespace-nowrap"
                    >
                      Ver reseña completa
                      <ExternalLink className="ml-2 h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-slate-100 rounded-custom p-6 border border-slate-200">
          <h3 className="text-xl font-bold mb-4">¿Por qué apostar en automovilismo?</h3>
          <p className="text-slate-700 mb-4">
            Las apuestas en deportes de motor ofrecen una experiencia única debido a la combinación de factores
            técnicos, estratégicos y humanos que influyen en cada carrera. A diferencia de otros deportes, el
            automovilismo permite analizar datos precisos como tiempos de vuelta, rendimiento del motor, estrategias de
            neumáticos y condiciones climáticas, lo que proporciona a los apostadores información valiosa para tomar
            decisiones más informadas.
          </p>
          <p className="text-slate-700 mb-4">
            Además, la variedad de mercados disponibles es extraordinaria: desde el ganador de la carrera hasta apuestas
            más específicas como la vuelta más rápida, número de abandonos o duelos entre pilotos. Esta diversidad
            permite encontrar valor en nichos menos explorados por las casas de apuestas.
          </p>
          <p className="text-slate-700">
            En ApuestaMotor te ofrecemos análisis detallados, estadísticas actualizadas y consejos de expertos para
            maximizar tus posibilidades de éxito en cada Gran Premio, carrera de MotoGP o rally que sigas. Nuestro
            objetivo es convertirte en un apostador informado que pueda disfrutar aún más de la emoción del
            automovilismo.
          </p>
        </div>

        {/* Nueva sección con información adicional sobre apuestas en automovilismo */}
        <div className="mt-8 space-y-8">
          <div className="bg-white rounded-custom p-6 border border-slate-200">
            <h3 className="text-xl font-bold mb-4">Tipos de apuestas en deportes de motor</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-lg mb-3">Apuestas en Fórmula 1</h4>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-f1-red mr-2">•</span>
                    <span className="text-slate-700">
                      <span className="font-medium">Ganador de carrera:</span> La apuesta más popular, predice quién
                      cruzará primero la línea de meta.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-f1-red mr-2">•</span>
                    <span className="text-slate-700">
                      <span className="font-medium">Pole position:</span> Apuesta al piloto que conseguirá el mejor
                      tiempo en la clasificación.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-f1-red mr-2">•</span>
                    <span className="text-slate-700">
                      <span className="font-medium">Podio:</span> Predice si un piloto terminará entre los tres
                      primeros.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-f1-red mr-2">•</span>
                    <span className="text-slate-700">
                      <span className="font-medium">Vuelta rápida:</span> Apuesta al piloto que marcará la vuelta más
                      rápida durante la carrera.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-f1-red mr-2">•</span>
                    <span className="text-slate-700">
                      <span className="font-medium">Duelos:</span> Enfrenta a dos pilotos y debes predecir cuál
                      terminará mejor.
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-3">Apuestas en MotoGP y otras competiciones</h4>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-f1-red mr-2">•</span>
                    <span className="text-slate-700">
                      <span className="font-medium">Ganador de campeonato:</span> Apuesta a largo plazo sobre quién
                      ganará el título al final de temporada.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-f1-red mr-2">•</span>
                    <span className="text-slate-700">
                      <span className="font-medium">Constructor ganador:</span> Predice qué equipo o marca conseguirá
                      más puntos en la temporada.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-f1-red mr-2">•</span>
                    <span className="text-slate-700">
                      <span className="font-medium">Número de abandonos:</span> Apuesta sobre cuántos pilotos no
                      terminarán la carrera.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-f1-red mr-2">•</span>
                    <span className="text-slate-700">
                      <span className="font-medium">Margen de victoria:</span> Predice la diferencia de tiempo entre el
                      ganador y el segundo clasificado.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-f1-red mr-2">•</span>
                    <span className="text-slate-700">
                      <span className="font-medium">Safety Car/Bandera roja:</span> Apuesta si habrá interrupciones
                      durante la carrera.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Insertar aquí la nueva sección de comparativa de cuotas */}
          <ComparativaCuotas />
          <GuiasApuestasMotor />

          <div className="bg-white rounded-custom p-6 border border-slate-200">
            <div className="flex items-center mb-4">
              <LightBulb className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Estrategias para apostar en automovilismo</h3>
            </div>
            <p className="text-slate-700 mb-4">
              El éxito en las apuestas de automovilismo requiere un enfoque metódico y basado en datos. A diferencia de
              otros deportes donde el factor humano puede ser más impredecible, en el automovilismo existen numerosas
              variables medibles que pueden ayudarte a tomar decisiones más acertadas.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="bg-slate-50 p-4 rounded-custom">
                <div className="flex items-center mb-2">
                  <Map className="h-5 w-5 text-f1-red mr-2 flex-shrink-0" />
                  <h4 className="font-semibold text-lg">Análisis de circuitos</h4>
                </div>
                <p className="text-slate-700">
                  Cada pista favorece diferentes características de coches y estilos de pilotaje. Estudia el historial
                  de resultados en cada circuito, prestando atención a qué equipos y pilotos han destacado
                  históricamente. Por ejemplo, circuitos como Mónaco favorecen a pilotos con precisión en curvas lentas,
                  mientras que Monza beneficia a coches con mayor potencia en rectas.
                </p>
              </div>
              <div className="bg-slate-50 p-4 rounded-custom">
                <div className="flex items-center mb-2">
                  <Cloud className="h-5 w-5 text-f1-red mr-2 flex-shrink-0" />
                  <h4 className="font-semibold text-lg">Condiciones meteorológicas</h4>
                </div>
                <p className="text-slate-700">
                  El clima puede alterar drásticamente el resultado de una carrera. Algunos pilotos como Lewis Hamilton
                  o Fernando Alonso destacan especialmente en condiciones de lluvia. Consulta las previsiones
                  meteorológicas y analiza el rendimiento histórico de pilotos y equipos en condiciones similares antes
                  de realizar tus apuestas.
                </p>
              </div>
              <div className="bg-slate-50 p-4 rounded-custom">
                <div className="flex items-center mb-2">
                  <Timer className="h-5 w-5 text-f1-red mr-2 flex-shrink-0" />
                  <h4 className="font-semibold text-lg">Seguimiento de entrenamientos</h4>
                </div>
                <p className="text-slate-700">
                  Las sesiones de práctica y clasificación ofrecen pistas valiosas sobre el rendimiento potencial en
                  carrera. Presta atención no solo a los tiempos por vuelta, sino también al ritmo de carrera en tandas
                  largas y a los comentarios de los equipos sobre la degradación de neumáticos y el consumo de
                  combustible.
                </p>
              </div>
              <div className="bg-slate-50 p-4 rounded-custom">
                <div className="flex items-center mb-2">
                  <Zap className="h-5 w-5 text-f1-red mr-2 flex-shrink-0" />
                  <h4 className="font-semibold text-lg">Apuestas en vivo</h4>
                </div>
                <p className="text-slate-700">
                  Las apuestas durante la carrera pueden ofrecer excelentes oportunidades. Observa las estrategias de
                  paradas en boxes, el desgaste de neumáticos y las posiciones en pista. En F1, por ejemplo, un undercut
                  (parar antes que el rival) puede cambiar drásticamente las posiciones, creando oportunidades de
                  apuesta con valor.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-custom p-6 border border-slate-200">
            <div className="flex items-center mb-4">
              <Scale className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Diferencias entre apostar en distintas competiciones de motor</h3>
            </div>
            <p className="text-slate-700 mb-4">
              Cada competición de automovilismo tiene sus propias particularidades que afectan directamente a las
              estrategias de apuesta. Entender estas diferencias es fundamental para diversificar tus apuestas y
              encontrar valor en diferentes mercados.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="p-3 text-left font-semibold">Competición</th>
                    <th className="p-3 text-left font-semibold">Características</th>
                    <th className="p-3 text-left font-semibold">Factores clave</th>
                    <th className="p-3 text-left font-semibold">Mercados recomendados</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3 font-medium">
                      <div className="flex items-center">
                        <span className="inline-flex items-center justify-center bg-red-100 text-f1-red rounded-full p-1 mr-2">
                          <span className="text-xs font-bold">F1</span>
                        </span>
                        F1
                      </div>
                    </td>
                    <td className="p-3 text-slate-700">Alta dependencia tecnológica, estrategias complejas</td>
                    <td className="p-3 text-slate-700">
                      Rendimiento del coche, estrategia de equipo, gestión de neumáticos
                    </td>
                    <td className="p-3 text-slate-700">Ganador de carrera, podios, duelos entre pilotos</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">
                      <div className="flex items-center">
                        <span className="inline-flex items-center justify-center bg-blue-100 text-blue-700 rounded-full p-1 mr-2">
                          <span className="text-xs font-bold">GP</span>
                        </span>
                        MotoGP
                      </div>
                    </td>
                    <td className="p-3 text-slate-700">Mayor influencia del piloto, carreras más impredecibles</td>
                    <td className="p-3 text-slate-700">Estilo de pilotaje, condiciones de pista, salidas</td>
                    <td className="p-3 text-slate-700">Ganador, caídas, adelantamientos</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">
                      <div className="flex items-center">
                        <span className="inline-flex items-center justify-center bg-green-100 text-green-700 rounded-full p-1 mr-2">
                          <span className="text-xs font-bold">R</span>
                        </span>
                        Rally
                      </div>
                    </td>
                    <td className="p-3 text-slate-700">Competición por etapas, diversos terrenos</td>
                    <td className="p-3 text-slate-700">Experiencia en superficies, fiabilidad mecánica, clima</td>
                    <td className="p-3 text-slate-700">Ganador de etapa, diferencias de tiempo</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">
                      <div className="flex items-center">
                        <span className="inline-flex items-center justify-center bg-amber-100 text-amber-700 rounded-full p-1 mr-2">
                          <span className="text-xs font-bold">N</span>
                        </span>
                        NASCAR
                      </div>
                    </td>
                    <td className="p-3 text-slate-700">Carreras de contacto, drafting importante</td>
                    <td className="p-3 text-slate-700">Posición de salida, trabajo en equipo, reinicios</td>
                    <td className="p-3 text-slate-700">Top 5, número de cautions, margen de victoria</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-slate-100 rounded-custom p-6 border border-slate-200">
            <div className="flex items-center mb-4">
              <HelpCircle className="h-6 w-6 text-f1-red mr-3" />
              <h3 className="text-xl font-bold">Consejos finales para apostar en automovilismo</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-custom">
                <div className="flex items-center mb-2">
                  <Wallet className="h-5 w-5 text-f1-red mr-2 flex-shrink-0" />
                  <span className="font-semibold">Gestiona tu bankroll</span>
                </div>
                <p className="text-slate-700">
                  Establece un presupuesto específico para tus apuestas en automovilismo y no apuestes más del 5% de tu
                  bankroll en una sola apuesta, independientemente de lo "segura" que parezca.
                </p>
              </div>
              <div className="bg-white p-4 rounded-custom">
                <div className="flex items-center mb-2">
                  <Target className="h-5 w-5 text-f1-red mr-2 flex-shrink-0" />
                  <span className="font-semibold">Especialízate</span>
                </div>
                <p className="text-slate-700">
                  En lugar de apostar en todas las competiciones, concéntrate en una o dos categorías. Así podrás
                  detectar oportunidades que otros apostadores suelen pasar por alto y aumentar tus probabilidades de
                  éxito.
                </p>
              </div>
              <div className="bg-white p-4 rounded-custom">
                <div className="flex items-center mb-2">
                  <BarChart2 className="h-5 w-5 text-f1-red mr-2 flex-shrink-0" />
                  <span className="font-semibold">Compara cuotas</span>
                </div>
                <p className="text-slate-700">
                  Las cuotas pueden variar significativamente entre diferentes casas de apuestas. Utiliza comparadores y
                  mantén cuentas en varias plataformas para aprovechar las mejores oportunidades en cada carrera.
                </p>
              </div>
            </div>
            <p className="text-slate-700 mt-6">
              En ApuestaMotor estamos comprometidos a proporcionarte la información más completa y actualizada para que
              puedas disfrutar al máximo de tus apuestas en deportes de motor. Recuerda siempre apostar de manera
              responsable y utilizar nuestras guías como herramientas para tomar decisiones informadas, no como
              garantías de éxito.
            </p>
          </div>

          {/* Añadir la sección de autor después de los consejos finales */}
          <AutorSeccion autorId="carlos" />
        </div>
      </div>
    </section>
  )
}
