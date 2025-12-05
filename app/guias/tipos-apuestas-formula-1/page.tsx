import { ImagenDestacada } from "@/app/components/imagen-destacada"
import { TablaContenido } from "@/app/components/tabla-contenido"
import { AutorSeccion } from "@/app/components/autor-seccion"
import { BloqueConversion } from "@/app/components/bloque-conversion"
import { ArticulosRelacionados } from "@/app/components/articulos-relacionados"
import PreguntasFrecuentes from "@/app/components/preguntas-frecuentes"

export default function TiposApuestasFormula1Page() {
  const headings = [
    { id: "apuestas-ganador-carrera", text: "Apuestas al ganador de la carrera", level: 2 },
    { id: "apuestas-podio", text: "Apuestas al podio", level: 2 },
    { id: "apuestas-pole-position", text: "Apuestas a la pole position", level: 2 },
    { id: "apuestas-vuelta-rapida", text: "Apuestas a la vuelta más rápida", level: 2 },
    { id: "apuestas-campeon-mundial", text: "Apuestas al campeón mundial", level: 2 },
    { id: "apuestas-constructor", text: "Apuestas al constructor", level: 2 },
    { id: "apuestas-margen-victoria", text: "Apuestas al margen de victoria", level: 2 },
    { id: "apuestas-safety-car", text: "Apuestas al safety car", level: 2 },
    { id: "apuestas-abandono", text: "Apuestas al primer abandono", level: 2 },
    { id: "apuestas-h2h", text: "Apuestas head-to-head", level: 2 },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-6">Tipos de Apuestas en Fórmula 1</h1>

      <ImagenDestacada
        src="/placeholder.svg?height=400&width=800"
        alt="Tipos de apuestas en Fórmula 1"
        width={800}
        height={400}
      />

      <div className="flex flex-col md:flex-row gap-8 mt-8">
        <div className="md:w-2/3">
          <AutorSeccion autorId="carlos" />

          <p className="my-4 text-lg">
            La Fórmula 1 ofrece numerosas oportunidades de apuesta más allá del simple ganador de la carrera. Conocer
            todos los tipos de apuestas disponibles te permitirá diversificar tus estrategias y encontrar valor en
            mercados menos explorados.
          </p>

          <TablaContenido items={headings.map((h) => ({ id: h.id, title: h.text, level: h.level }))} />

          <section className="my-8">
            <h2 id="apuestas-ganador-carrera" className="text-2xl font-bold mb-4">
              Apuestas al ganador de la carrera
            </h2>
            <p className="mb-4">
              La apuesta más popular en F1. Consiste en predecir qué piloto ganará una carrera específica. Las cuotas
              varían según el rendimiento reciente, la posición en la parrilla y el circuito.
            </p>
            <p className="text-h4 font-semibold mb-2">Ventajas</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Cuotas atractivas incluso para favoritos</li>
              <li>Fácil de entender para principiantes</li>
              <li>Disponible en todas las casas de apuestas</li>
            </ul>
            <p className="text-h4 font-semibold mb-2">Estrategias</p>
            <p className="mb-4">
              Analiza el rendimiento del piloto en el circuito específico, las condiciones climáticas previstas y la
              posición de salida. Los pilotos que salen desde la pole position tienen una ventaja estadística
              significativa en muchos circuitos.
            </p>

            <BloqueConversion
              title="Apuesta al ganador con bono"
              description="Aprovecha el bono de bienvenida de Bet365 para apostar al ganador de la próxima carrera"
              ctaText="Obtener bono"
              ctaLink="#"
              type="primary"
            />
          </section>

          <section className="my-8">
            <h2 id="apuestas-podio" className="text-2xl font-bold mb-4">
              Apuestas al podio
            </h2>
            <p className="mb-4">
              Consiste en predecir si un piloto terminará entre los tres primeros puestos de la carrera. Ofrece más
              seguridad que apostar al ganador, pero con cuotas más bajas.
            </p>
            <p className="text-h4 font-semibold mb-2">Cuándo apostar al podio</p>
            <p className="mb-4">
              Esta apuesta es ideal para pilotos consistentes que regularmente terminan en buenas posiciones pero que
              quizás no siempre ganan carreras. También es una buena opción cuando hay un claro favorito para ganar y
              buscas valor en otros pilotos.
            </p>
          </section>

          <section className="my-8">
            <h2 id="apuestas-pole-position" className="text-2xl font-bold mb-4">
              Apuestas a la pole position
            </h2>
            <p className="mb-4">
              Predice qué piloto conseguirá el mejor tiempo en la sesión de clasificación y saldrá desde la primera
              posición de la parrilla.
            </p>
            <p className="text-h4 font-semibold mb-2">Factores a considerar</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Rendimiento del piloto en clasificación</li>
              <li>Características del monoplaza (algunos coches rinden mejor en clasificación que en carrera)</li>
              <li>Historial del piloto en el circuito específico</li>
            </ul>
          </section>

          <section className="my-8">
            <h2 id="apuestas-vuelta-rapida" className="text-2xl font-bold mb-4">
              Apuestas a la vuelta más rápida
            </h2>
            <p className="mb-4">
              Consiste en predecir qué piloto realizará la vuelta más rápida durante la carrera. Este mercado ha ganado
              popularidad desde que se otorga un punto adicional al piloto que consigue la vuelta rápida (siempre que
              termine entre los 10 primeros).
            </p>
            <p className="text-h4 font-semibold mb-2">Estrategia recomendada</p>
            <p className="mb-4">
              Presta atención a los equipos que pueden permitirse hacer una parada extra para montar neumáticos blandos
              al final de la carrera. También considera a pilotos que están fuera de los puntos pero cerca del top 10,
              ya que pueden arriesgar para conseguir la vuelta rápida.
            </p>
          </section>

          <section className="my-8">
            <h2 id="apuestas-campeon-mundial" className="text-2xl font-bold mb-4">
              Apuestas al campeón mundial
            </h2>
            <p className="mb-4">
              Apuesta a largo plazo que consiste en predecir qué piloto ganará el campeonato mundial de pilotos.
              Disponible durante toda la temporada con cuotas que se ajustan según el desarrollo del campeonato.
            </p>
            <p className="text-h4 font-semibold mb-2">Mejor momento para apostar</p>
            <p className="mb-4">
              El valor suele encontrarse antes del inicio de la temporada o después de algunas carreras donde un
              favorito ha tenido mal inicio. Las cuotas se reducen significativamente conforme avanza la temporada y se
              clarifica la jerarquía.
            </p>

            <BloqueConversion
              title="Apuesta al campeón con cuotas mejoradas"
              description="William Hill ofrece cuotas mejoradas para el campeón del mundo de F1"
              ctaText="Ver cuotas"
              ctaLink="#"
              type="secondary"
            />
          </section>

          <section className="my-8">
            <h2 id="apuestas-constructor" className="text-2xl font-bold mb-4">
              Apuestas al constructor
            </h2>
            <p className="mb-4">
              Similar a la apuesta al campeón mundial, pero prediciendo qué equipo ganará el campeonato de
              constructores. Se basa en la suma de puntos conseguidos por ambos pilotos del equipo.
            </p>
            <p className="text-h4 font-semibold mb-2">Análisis necesario</p>
            <p className="mb-4">
              Evalúa la consistencia de ambos pilotos del equipo, no solo del piloto número uno. Un equipo con dos
              pilotos que suman puntos regularmente puede superar a un equipo con un piloto estrella y otro
              inconsistente.
            </p>
          </section>

          <section className="my-8">
            <h2 id="apuestas-margen-victoria" className="text-2xl font-bold mb-4">
              Apuestas al margen de victoria
            </h2>
            <p className="mb-4">
              Predice la diferencia de tiempo entre el ganador y el segundo clasificado. Suele ofrecerse en rangos
              (menos de 5 segundos, entre 5-10 segundos, etc.).
            </p>
            <p className="text-h4 font-semibold mb-2">Circuitos favorables</p>
            <p className="mb-4">
              Los circuitos donde es difícil adelantar (como Mónaco) suelen tener márgenes pequeños, mientras que
              circuitos con largas rectas y muchas zonas de DRS (como Bakú) pueden generar mayores diferencias si un
              piloto domina claramente.
            </p>
          </section>

          <section className="my-8">
            <h2 id="apuestas-safety-car" className="text-2xl font-bold mb-4">
              Apuestas al safety car
            </h2>
            <p className="mb-4">
              Apuesta a si el coche de seguridad saldrá durante la carrera. También puede apostarse al número de veces
              que saldrá o en qué vuelta aparecerá por primera vez.
            </p>
            <p className="text-h4 font-semibold mb-2">Estadísticas útiles</p>
            <p className="mb-4">
              Algunos circuitos como Bakú, Mónaco o Singapur tienen una alta probabilidad histórica de safety car.
              También influyen las condiciones climáticas y la primera vuelta, donde suelen producirse más incidentes.
            </p>
          </section>

          <section className="my-8">
            <h2 id="apuestas-abandono" className="text-2xl font-bold mb-4">
              Apuestas al primer abandono
            </h2>
            <p className="mb-4">
              Consiste en predecir qué piloto será el primero en abandonar la carrera, ya sea por accidente, problema
              mecánico u otra razón.
            </p>
            <p className="text-h4 font-semibold mb-2">Factores a considerar</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Fiabilidad reciente del monoplaza</li>
              <li>Posición en parrilla (pilotos en mitad de tabla suelen verse más involucrados en incidentes)</li>
              <li>Estilo de conducción del piloto (algunos son más propensos a accidentes)</li>
            </ul>
          </section>

          <section className="my-8">
            <h2 id="apuestas-h2h" className="text-2xl font-bold mb-4">
              Apuestas head-to-head
            </h2>
            <p className="mb-4">
              Enfrenta a dos pilotos y debes predecir cuál quedará mejor posicionado al final de la carrera o la
              clasificación. No importa la posición absoluta, solo quién queda por delante entre los dos.
            </p>
            <p className="text-h4 font-semibold mb-2">Duelos interesantes</p>
            <p className="mb-4">
              Los duelos entre compañeros de equipo suelen ser los más equilibrados y ofrecen buenas oportunidades.
              También son populares los enfrentamientos entre pilotos de equipos con rendimiento similar o rivalidades
              históricas.
            </p>

            <BloqueConversion
              title="Apuesta a duelos de pilotos"
              description="Codere ofrece los mejores duelos head-to-head para cada Gran Premio"
              ctaText="Apostar ahora"
              ctaLink="#"
              type="primary"
            />
          </section>

          <section className="my-8">
            <h3 className="text-xl font-bold mb-4">Consejos finales para apostar en F1</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Diversifica tus apuestas entre diferentes mercados</li>
              <li>Sigue las sesiones de entrenamientos libres para detectar el rendimiento real</li>
              <li>Considera factores como el desgaste de neumáticos y estrategias de paradas</li>
              <li>Las condiciones climáticas pueden alterar completamente el desarrollo de una carrera</li>
              <li>Aprovecha las apuestas en vivo cuando detectes tendencias durante la carrera</li>
            </ul>
          </section>

          {/* Preguntas frecuentes */}
          <section className="my-8">
            <PreguntasFrecuentes
              titulo="Preguntas frecuentes sobre tipos de apuestas en F1"
              preguntas={[
                {
                  id: 1,
                  pregunta: "¿Cuál es el mejor momento para apostar en F1?",
                  respuesta:
                    "El mejor momento depende del tipo de apuesta. Para apuestas a ganador de carrera, después de la clasificación suele ser ideal ya que conoces la parrilla de salida. Para apuestas a largo plazo como campeón del mundo, el valor suele encontrarse antes del inicio de la temporada o después de algunas carreras donde un favorito ha tenido mal inicio.",
                },
                {
                  id: 2,
                  pregunta: "¿Qué mercados ofrecen mejor valor en F1?",
                  respuesta:
                    "Los mercados menos populares como 'vuelta rápida', 'margen de victoria' o 'posición de llegada exacta' suelen ofrecer mejor valor ya que reciben menos atención de los apostadores y las casas de apuestas. También los duelos entre pilotos específicos pueden presentar buenas oportunidades.",
                },
                {
                  id: 3,
                  pregunta: "¿Cómo afecta la posición de salida a las apuestas?",
                  respuesta:
                    "La posición de salida es crucial en muchos circuitos, especialmente en aquellos donde adelantar es difícil como Mónaco o Singapur. En estos circuitos, salir desde la pole position puede ser determinante para ganar la carrera. En otros circuitos con largas rectas y zonas de DRS, la posición de salida es menos relevante.",
                },
                {
                  id: 4,
                  pregunta: "¿Qué estrategias son recomendables para principiantes?",
                  respuesta:
                    "Para principiantes, recomendamos comenzar con apuestas sencillas como ganador de carrera o podio. Es importante investigar bien antes de apostar, establecer un presupuesto claro y no dejarse llevar por favoritos emocionales. También es aconsejable seguir las sesiones de entrenamientos libres para detectar el rendimiento real de los equipos.",
                },
              ]}
            />
          </section>

          <ArticulosRelacionados
            articulos={[
              {
                titulo: "Cómo apostar en Fórmula 1",
                slug: "/guias/como-apostar-formula-1",
                imagen: "/placeholder.svg?height=150&width=250",
              },
              {
                titulo: "Mejores casas de apuestas para F1",
                slug: "/guias/mejores-casas-apuestas-f1",
                imagen: "/placeholder.svg?height=150&width=250",
              },
              {
                titulo: "Estrategias avanzadas para apuestas en F1",
                slug: "/guias/estrategias-apuestas-f1",
                imagen: "/placeholder.svg?height=150&width=250",
              },
            ]}
          />
        </div>

        <div className="md:w-1/3">
          {/* Sidebar con contenido relacionado */}
          <div className="bg-gray-100 p-4 rounded-lg mb-6">
            <h3 className="text-xl font-bold mb-4">Próximas carreras</h3>
            <ul className="space-y-2">
              <li className="border-b pb-2">GP de Mónaco - 26 de mayo</li>
              <li className="border-b pb-2">GP de Canadá - 9 de junio</li>
              <li className="border-b pb-2">GP de España - 23 de junio</li>
              <li>GP de Austria - 30 de junio</li>
            </ul>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <h3 className="text-xl font-bold mb-4">Mejores bonos para F1</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-2">
                <span className="font-bold">Bet365:</span>
                <span>Bono de bienvenida 100% hasta 100€</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="font-bold">William Hill:</span>
                <span>Apuesta 10€ y recibe 40€ en bonos</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="font-bold">Codere:</span>
                <span>Bono sin depósito de 10€ para nuevos usuarios</span>
              </li>
            </ul>
          </div>

          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Estadísticas F1 2024</h3>
            <div className="space-y-2">
              <p>
                <span className="font-bold">Poles:</span> Max Verstappen (4), Charles Leclerc (1)
              </p>
              <p>
                <span className="font-bold">Victorias:</span> Max Verstappen (3), Carlos Sainz (1), Charles Leclerc (1)
              </p>
              <p>
                <span className="font-bold">Podios:</span> Max Verstappen (5), Charles Leclerc (3), Carlos Sainz (3)
              </p>
              <p>
                <span className="font-bold">Vueltas rápidas:</span> Max Verstappen (2), Lewis Hamilton (1), Oscar
                Piastri (1), Sergio Pérez (1)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
