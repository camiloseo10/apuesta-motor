import { guiaContent } from "./content"
import { TablaContenido } from "@/app/components/tabla-contenido"
import { BloqueConversion } from "@/app/components/bloque-conversion"
import PreguntasFrecuentes from "@/app/components/preguntas-frecuentes"
import { ImagenDestacada } from "@/app/components/imagen-destacada"
import { ArticulosRelacionados } from "@/app/components/articulos-relacionados"

// Función para convertir markdown a HTML (removida por no uso)

// Función para extraer los encabezados del contenido Markdown
function extractHeadings(markdown: string) {
  const headings = []
  const h2Regex = /^## (.*$)/gm
  const h3Regex = /^### (.*$)/gm

  let match

  // Extraer encabezados h2
  while ((match = h2Regex.exec(markdown)) !== null) {
    const title = match[1]
    if (title) {
      const id = title
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .replace(/\s+/g, "-")
      headings.push({ id, title, level: 2 })
    }
  }

  // Extraer encabezados h3
  while ((match = h3Regex.exec(markdown)) !== null) {
    const title = match[1]
    if (title) {
      const id = title
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .replace(/\s+/g, "-")
      headings.push({ id, title, level: 3 })
    }
  }

  return headings
}

export default function ComoApostarFormula1Page() {
  // Extraer los encabezados para la tabla de contenidos
  const headings = extractHeadings(guiaContent)

  // El contenido se renderiza directamente en JSX

  // Preguntas frecuentes
  const preguntasFrecuentes = [
    {
      id: 1,
      pregunta: "¿Cuál es la mejor apuesta para principiantes en F1?",
      respuesta:
        "Las apuestas a puntos (que un piloto termine entre los 10 primeros) o a podio son buenas opciones para comenzar, ya que ofrecen probabilidades razonables de éxito sin cuotas extremadamente bajas.",
    },
    {
      id: 2,
      pregunta: "¿Cómo afecta la clasificación a las apuestas de carrera?",
      respuesta:
        "La posición de salida es crucial, especialmente en circuitos donde adelantar es difícil como Mónaco o Singapur. En estos circuitos, quien consigue la pole position tiene muchas más probabilidades de ganar.",
    },
    {
      id: 3,
      pregunta: "¿Es rentable apostar al mismo piloto en todas las carreras?",
      respuesta:
        "No, ya que el rendimiento varía según el circuito. Incluso los mejores pilotos tienen pistas donde históricamente rinden peor, y los coches se adaptan diferentemente a cada trazado.",
    },
    {
      id: 4,
      pregunta: "¿Cuánto dinero debería invertir para empezar?",
      respuesta:
        "Comienza con una cantidad que puedas permitirte perder sin afectar tu economía personal. Para principiantes, un bankroll inicial de 50-100€ puede ser adecuado, realizando apuestas de 2-5€.",
    },
    {
      id: 5,
      pregunta: "¿Las apuestas en vivo son mejores que las previas a la carrera?",
      respuesta:
        "Ambas tienen ventajas. Las apuestas previas permiten más análisis, mientras que las apuestas en vivo te permiten reaccionar a eventos de carrera, pero requieren decisiones rápidas y buen conocimiento del deporte.",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-4 text-3xl font-bold text-slate-800 md:text-4xl">
        Cómo apostar en Fórmula 1: Guía completa para principiantes
      </h1>

      <ImagenDestacada
        src="/placeholder.svg?height=630&width=1200&text=Apuestas+F1"
        alt="Cómo apostar en Fórmula 1 - Guía completa"
        caption="Las apuestas en Fórmula 1 combinan conocimiento del deporte y estrategia para maximizar ganancias"
      />

      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="w-full lg:w-3/4">
          {/* Tabla de contenido */}
          <TablaContenido items={headings} />

          {/* Contenido principal */}
          <div className="prose prose-lg max-w-none">
            <p>
              La Fórmula 1 es uno de los deportes más emocionantes y tecnológicamente avanzados del mundo. Con millones
              de seguidores en todo el planeta, también se ha convertido en un terreno fértil para las apuestas
              deportivas. Si eres un aficionado a la F1 y quieres dar tus primeros pasos en el mundo de las apuestas,
              esta guía te proporcionará todo lo que necesitas saber para comenzar con buen pie.
            </p>

            <h2 id="qué-son-las-apuestas-en-fórmula-1">¿Qué son las apuestas en Fórmula 1?</h2>
            <p>
              Las apuestas en Fórmula 1 consisten en predecir diferentes aspectos de las carreras y del campeonato,
              arriesgando dinero con la esperanza de obtener beneficios si tus predicciones son correctas. A diferencia
              de otros deportes, la F1 ofrece una amplia variedad de mercados de apuestas debido a su naturaleza
              compleja y técnica.
            </p>
            <p>
              Las apuestas en F1 son particularmente interesantes porque combinan el conocimiento del deporte, el
              análisis estadístico y la comprensión de factores técnicos como la aerodinámica, la gestión de neumáticos
              o las estrategias de carrera. Esto permite a los apostadores informados encontrar valor en mercados que
              quizás el público general no considera.
            </p>
            <p>Para apostar en Fórmula 1, necesitarás:</p>
            <ul>
              <li>Una cuenta en una casa de apuestas regulada</li>
              <li>Conocimientos básicos sobre el funcionamiento de la F1</li>
              <li>Entender los diferentes tipos de apuestas disponibles</li>
              <li>Una estrategia clara y un presupuesto definido</li>
            </ul>

            <h2 id="fundamentos-de-la-fórmula-1-que-debes-conocer-antes-de-apostar">
              Fundamentos de la Fórmula 1 que debes conocer antes de apostar
            </h2>
            <p>
              Antes de realizar tu primera apuesta, es fundamental comprender cómo funciona este deporte y sus
              particularidades.
            </p>

            <h3 id="cómo-funciona-un-gran-premio-de-fórmula-1">¿Cómo funciona un Gran Premio de Fórmula 1?</h3>
            <p>Un fin de semana de Gran Premio típicamente se desarrolla a lo largo de tres días:</p>
            <p>
              <strong>Viernes:</strong>
            </p>
            <ul>
              <li>
                Dos sesiones de entrenamientos libres (FP1 y FP2) donde los equipos prueban diferentes configuraciones y
                neumáticos.
              </li>
            </ul>
            <p>
              <strong>Sábado:</strong>
            </p>
            <ul>
              <li>Una sesión de entrenamiento libre final (FP3)</li>
              <li>
                Clasificación: determina el orden de salida para la carrera, dividida en tres segmentos (Q1, Q2 y Q3)
              </li>
            </ul>
            <p>
              <strong>Domingo:</strong>
            </p>
            <ul>
              <li>
                La carrera principal, cuya duración máxima es de 2 horas o una distancia aproximada de 305 km (excepto
                en Mónaco)
              </li>
            </ul>
            <p>
              Cada Gran Premio otorga puntos a los 10 primeros clasificados (25, 18, 15, 12, 10, 8, 6, 4, 2, 1) y un
              punto adicional para quien realice la vuelta más rápida (siempre que termine entre los 10 primeros).
            </p>

            <h3 id="equipos-y-pilotos-más-destacados">Equipos y pilotos más destacados</h3>
            <p>En la F1 actual, algunos de los equipos y pilotos más relevantes son:</p>
            <p>
              <strong>Equipos principales:</strong>
            </p>
            <ul>
              <li>
                Red Bull Racing: Dominador en las últimas temporadas gracias a su excelente aerodinámica y motor Honda.
              </li>
              <li>
                Mercedes: Dominó la era híbrida desde 2014 hasta 2021 con 8 títulos consecutivos de constructores.
              </li>
              <li>
                Ferrari: El equipo más histórico y exitoso de la F1, aunque con resultados irregulares en los últimos
                años.
              </li>
              <li>McLaren: Equipo histórico en pleno resurgimiento tras años complicados.</li>
              <li>Aston Martin: Proyecto ambicioso con importantes inversiones recientes.</li>
            </ul>
            <p>
              <strong>Pilotos destacados:</strong>
            </p>
            <ul>
              <li>
                Max Verstappen (Red Bull): Actual campeón del mundo, conocido por su agresividad y talento natural.
              </li>
              <li>
                Lewis Hamilton (Mercedes): Siete veces campeón del mundo, igualando el récord de Michael Schumacher.
              </li>
              <li>Charles Leclerc (Ferrari): Joven talento con gran habilidad en clasificación.</li>
              <li>Lando Norris (McLaren): Uno de los jóvenes más prometedores de la parrilla.</li>
              <li>Fernando Alonso (Aston Martin): Bicampeón del mundo con gran experiencia y consistencia.</li>
            </ul>

            <h3 id="circuitos-más-famosos-del-calendario">Circuitos más famosos del calendario</h3>
            <p>Cada circuito tiene características únicas que favorecen a diferentes equipos y pilotos:</p>
            <ul>
              <li>
                <strong>Mónaco (Montecarlo)</strong>: Circuito urbano estrecho donde la clasificación es crucial y los
                adelantamientos son casi imposibles.
              </li>
              <li>
                <strong>Spa-Francorchamps (Bélgica)</strong>: Uno de los circuitos más largos y rápidos, con el famoso
                sector de Eau Rouge.
              </li>
              <li>
                <strong>Monza (Italia)</strong>: El "Templo de la Velocidad", con largas rectas que favorecen a coches
                con buena potencia.
              </li>
              <li>
                <strong>Silverstone (Reino Unido)</strong>: Circuito rápido con curvas de alta velocidad que pone a
                prueba la aerodinámica.
              </li>
              <li>
                <strong>Suzuka (Japón)</strong>: Trazado técnico en forma de ocho que exige precisión y buen equilibrio
                del coche.
              </li>
            </ul>
            <p>
              Conocer las características de cada circuito es fundamental para realizar apuestas informadas, ya que
              ciertos pilotos y equipos rinden mejor en determinados tipos de trazados.
            </p>
          </div>

          {/* Bloque de conversión - Bonos */}
          <BloqueConversion
            title="Aprovecha los mejores bonos para F1"
            description="Consigue bonos exclusivos para apostar en Fórmula 1 y multiplica tus ganancias desde el principio."
            ctaText="Ver bonos disponibles"
            ctaLink="/bonos"
            type="bonus"
          />

          <div className="prose prose-lg max-w-none">
            <h2 id="tipos-de-apuestas-en-fórmula-1">Tipos de apuestas en Fórmula 1</h2>
            <p>
              La F1 ofrece numerosos mercados de apuestas, desde los más básicos hasta opciones más específicas y
              técnicas.
            </p>

            <h3 id="apuesta-al-ganador-de-la-carrera">Apuesta al ganador de la carrera</h3>
            <p>
              Es la apuesta más popular y sencilla: predecir qué piloto ganará el Gran Premio. Las cuotas reflejan las
              probabilidades percibidas, con favoritos ofreciendo retornos menores y outsiders con cuotas más altas.
            </p>
            <p>
              <strong>Ejemplo:</strong> Si Verstappen tiene una cuota de 2.00 para ganar el GP de España y apuestas 10€,
              ganarías 20€ (10€ de beneficio) si resulta vencedor.
            </p>
            <p>
              <strong>Consejo:</strong> Analiza el rendimiento reciente, el historial del piloto en ese circuito y la
              posición de salida antes de apostar.
            </p>

            <h3 id="apuestas-al-podio">Apuestas al podio</h3>
            <p>
              Consiste en predecir si un piloto terminará entre los tres primeros puestos. Ofrece más seguridad que
              apostar al ganador, pero con cuotas más bajas.
            </p>
            <p>
              <strong>Ejemplo:</strong> Hamilton podría tener una cuota de 1.50 para terminar en el podio, lo que
              significa que por cada 10€ apostados, ganarías 15€ (5€ de beneficio) si queda entre los tres primeros.
            </p>
            <p>
              <strong>Consejo:</strong> Ideal para pilotos consistentes que regularmente terminan en buenas posiciones
              pero que quizás no siempre ganan carreras.
            </p>

            <h3 id="apuestas-a-la-pole-position">Apuestas a la pole position</h3>
            <p>
              Predice qué piloto conseguirá el mejor tiempo en la sesión de clasificación y saldrá desde la primera
              posición de la parrilla.
            </p>
            <p>
              <strong>Factores a considerar:</strong>
            </p>
            <ul>
              <li>Rendimiento del piloto en clasificación (algunos son especialistas en vueltas rápidas)</li>
              <li>Características del monoplaza (algunos coches rinden mejor en clasificación que en carrera)</li>
              <li>Historial del piloto en el circuito específico</li>
            </ul>

            <h3 id="apuestas-cara-a-cara-entre-pilotos">Apuestas cara a cara entre pilotos</h3>
            <p>
              Enfrenta a dos pilotos y debes predecir cuál quedará mejor posicionado al final de la carrera o la
              clasificación. No importa la posición absoluta, solo quién queda por delante entre los dos.
            </p>
            <p>
              <strong>Ejemplo:</strong> En un duelo Leclerc vs Sainz, si apuestas por Leclerc, ganarás si termina por
              delante de Sainz, independientemente de si acaba 1º y 2º o 19º y 20º.
            </p>
            <p>
              <strong>Consejo:</strong> Los duelos entre compañeros de equipo suelen ser los más equilibrados y ofrecen
              buenas oportunidades.
            </p>

            <h3 id="apuestas-por-vuelta-rápida">Apuestas por vuelta rápida</h3>
            <p>
              Consiste en predecir qué piloto realizará la vuelta más rápida durante la carrera. Este mercado ha ganado
              popularidad desde que se otorga un punto adicional al piloto que consigue la vuelta rápida (siempre que
              termine entre los 10 primeros).
            </p>
            <p>
              <strong>Estrategia recomendada:</strong> Presta atención a los equipos que pueden permitirse hacer una
              parada extra para montar neumáticos blandos al final de la carrera. También considera a pilotos que están
              fuera de los puntos pero cerca del top 10, ya que pueden arriesgar para conseguir la vuelta rápida.
            </p>

            <h3 id="apuestas-de-temporada-campeón-mundial-constructores-etc">
              Apuestas de temporada (campeón mundial, constructores, etc.)
            </h3>
            <p>Son apuestas a largo plazo que se resuelven al final de la temporada:</p>
            <ul>
              <li>
                <strong>Campeón del Mundo de Pilotos:</strong> Predice qué piloto ganará el campeonato.
              </li>
              <li>
                <strong>Campeón de Constructores:</strong> Apuesta por el equipo que sumará más puntos.
              </li>
              <li>
                <strong>Top 3 final:</strong> Predice si un piloto terminará entre los tres primeros del campeonato.
              </li>
              <li>
                <strong>Número de victorias:</strong> Apuesta sobre cuántas carreras ganará un piloto o equipo.
              </li>
            </ul>
            <p>
              <strong>Consejo:</strong> El valor suele encontrarse antes del inicio de la temporada o después de algunas
              carreras donde un favorito ha tenido mal inicio.
            </p>
          </div>

          {/* Bloque de conversión - Casas de apuestas */}
          <BloqueConversion
            title="¿Buscas la mejor casa de apuestas para F1?"
            description="Compara las mejores casas de apuestas con las cuotas más competitivas y bonos exclusivos para Fórmula 1."
            ctaText="Ver mejores casas de apuestas"
            ctaLink="/apuestas"
            type="primary"
          />

          <div className="prose prose-lg max-w-none">
            <h2 id="cómo-analizar-una-carrera-de-fórmula-1-antes-de-apostar">
              Cómo analizar una carrera de Fórmula 1 antes de apostar
            </h2>
            <p>El análisis previo es fundamental para realizar apuestas informadas en F1.</p>

            <h3 id="revisión-del-historial-de-pilotos">Revisión del historial de pilotos</h3>
            <p>Analiza el rendimiento de los pilotos en:</p>
            <ul>
              <li>
                <strong>El circuito específico:</strong> Algunos pilotos tienen circuitos "talismán" donde siempre
                rinden bien.
              </li>
              <li>
                <strong>Condiciones similares:</strong> Rendimiento en circuitos con características parecidas.
              </li>
              <li>
                <strong>Últimas carreras:</strong> Forma reciente y tendencias de rendimiento.
              </li>
            </ul>
            <p>
              <strong>Ejemplo:</strong> Hamilton ha ganado 8 veces en Silverstone, lo que lo convierte en una apuesta
              sólida en este circuito incluso cuando Mercedes no es el coche más rápido.
            </p>

            <h3 id="impacto-del-clima-y-la-pista">Impacto del clima y la pista</h3>
            <p>Las condiciones meteorológicas pueden alterar drásticamente el resultado de una carrera:</p>
            <ul>
              <li>
                <strong>Lluvia:</strong> Nivela las diferencias entre coches y favorece a pilotos con buena sensibilidad
                como Verstappen, Hamilton o Alonso.
              </li>
              <li>
                <strong>Temperatura:</strong> Afecta al rendimiento de los neumáticos y al enfriamiento del motor.
              </li>
              <li>
                <strong>Viento:</strong> Puede complicar la conducción en circuitos expuestos.
              </li>
            </ul>
            <p>
              <strong>Consejo:</strong> Consulta el pronóstico meteorológico antes de apostar y considera cómo han
              rendido los pilotos y equipos en condiciones similares anteriormente.
            </p>

            <h3 id="rendimiento-del-coche-y-estrategias-de-equipo">Rendimiento del coche y estrategias de equipo</h3>
            <p>Factores técnicos a considerar:</p>
            <ul>
              <li>
                <strong>Actualizaciones recientes:</strong> Mejoras aerodinámicas o de motor que pueden cambiar el
                rendimiento.
              </li>
              <li>
                <strong>Adaptación al circuito:</strong> Algunos coches funcionan mejor en circuitos rápidos, otros en
                trazados técnicos.
              </li>
              <li>
                <strong>Estrategia de neumáticos:</strong> Gestión de compuestos y número de paradas previstas.
              </li>
              <li>
                <strong>Jerarquía del equipo:</strong> Si hay órdenes de equipo que favorecen a un piloto sobre otro.
              </li>
            </ul>
            <p>
              <strong>Ejemplo:</strong> Ferrari suele rendir mejor en circuitos de alta temperatura donde la gestión de
              neumáticos es crucial, mientras que Red Bull destaca en circuitos con muchas curvas que requieren buena
              carga aerodinámica.
            </p>
          </div>

          {/* Continuar con el resto de secciones... */}
          <div className="prose prose-lg max-w-none">
            <h2 id="cómo-interpretar-las-cuotas-en-apuestas-de-f1">Cómo interpretar las cuotas en apuestas de F1</h2>
            <p>Entender las cuotas es esencial para evaluar el valor de tus apuestas.</p>

            <h3 id="cuotas-decimales-fraccionales-y-americanas">Cuotas decimales, fraccionales y americanas</h3>
            <p>Las casas de apuestas utilizan diferentes formatos:</p>
            <ul>
              <li>
                <strong>Decimales (europeas):</strong> Formato más común en Europa. Ejemplo: 2.50 significa que por cada
                euro apostado, recibirás 2.50€ (1.50€ de beneficio).
              </li>
              <li>
                <strong>Fraccionales (británicas):</strong> Expresadas como fracciones. Ejemplo: 3/2 significa que
                ganarás 3€ por cada 2€ apostados (1.50€ de beneficio).
              </li>
              <li>
                <strong>Americanas:</strong> Utilizan números positivos y negativos. Ejemplo: +150 significa que ganarás
                150€ por cada 100€ apostados; -200 significa que debes apostar 200€ para ganar 100€.
              </li>
            </ul>
            <p>La mayoría de casas de apuestas permiten cambiar el formato de visualización según tus preferencias.</p>

            <h3 id="valor-de-las-cuotas-y-su-relación-con-el-riesgo">
              Valor de las cuotas y su relación con el riesgo
            </h3>
            <p>
              Las cuotas no solo indican cuánto puedes ganar, sino también la probabilidad implícita que la casa de
              apuestas asigna a ese resultado:
            </p>
            <p>
              <strong>Probabilidad implícita = 1 / cuota decimal</strong>
            </p>
            <p>
              <strong>Ejemplo:</strong> Una cuota de 2.00 implica una probabilidad del 50% (1/2.00 = 0.50 o 50%).
            </p>
            <p>
              El concepto de "valor" surge cuando crees que la probabilidad real es mayor que la implícita en la cuota:
            </p>
            <ul>
              <li>
                Si crees que Leclerc tiene un 40% de posibilidades de ganar, pero la cuota es 3.00 (33% de probabilidad
                implícita), hay valor en esa apuesta.
              </li>
              <li>
                Si crees que Verstappen tiene un 60% de posibilidades de ganar, pero la cuota es 1.50 (67% de
                probabilidad implícita), NO hay valor.
              </li>
            </ul>
          </div>

          {/* Preguntas frecuentes */}
          <PreguntasFrecuentes
            titulo="Preguntas frecuentes sobre apuestas en Fórmula 1"
            preguntas={preguntasFrecuentes}
          />

          {/* Artículos relacionados */}
          <ArticulosRelacionados
            articulos={[
              {
                titulo: "Tipos de apuestas en Fórmula 1",
                slug: "tipos-apuestas-formula-1",
                imagen: "/placeholder.svg?height=150&width=250",
              },
              {
                titulo: "Mejores casas de apuestas para F1",
                slug: "mejores-casas-apuestas-f1",
                imagen: "/placeholder.svg?height=150&width=250",
              },
              {
                titulo: "Estrategias avanzadas para apuestas en F1",
                slug: "estrategias-apuestas-f1",
                imagen: "/placeholder.svg?height=150&width=250",
              },
            ]}
          />
        </div>

        <div className="w-full lg:w-1/4">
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
