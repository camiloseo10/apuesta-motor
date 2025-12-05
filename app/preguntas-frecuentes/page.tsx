import PreguntasFrecuentes from "@/app/components/preguntas-frecuentes"
import MainLayout from "@/app/layouts/main-layout"

export default function PreguntasFrecuentesPage() {
  const preguntasApuestas = [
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
    {
      id: 5,
      pregunta: "¿Cómo afecta el clima a las apuestas en deportes de motor?",
      respuesta:
        "El clima puede alterar drásticamente el resultado de una carrera. Algunos pilotos destacan especialmente en condiciones de lluvia, como Lewis Hamilton o Fernando Alonso. Las condiciones cambiantes también pueden favorecer a equipos con buenas estrategias o crear oportunidades para equipos menos competitivos.",
    },
    {
      id: 6,
      pregunta: "¿Qué tipos de apuestas existen para Fórmula 1?",
      respuesta:
        "Existen numerosos mercados: ganador de carrera, podio, pole position, vuelta rápida, puntos, duelos directos entre pilotos, campeón del mundo, mejor equipo constructor, y apuestas especiales como safety car o número de abandonos.",
    },
    {
      id: 7,
      pregunta: "¿Cómo puedo seguir el rendimiento de los pilotos?",
      respuesta:
        "Puedes seguir el rendimiento a través de las transmisiones oficiales, sitios web especializados, redes sociales de equipos y pilotos, y aplicaciones dedicadas. En ApuestaMotor también ofrecemos análisis detallados y estadísticas actualizadas de todos los pilotos en las principales competiciones.",
    },
  ]

  const preguntasBonos = [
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
        "Si no cumples con los requisitos dentro del plazo establecido, normalmente perderás tanto el bono como las ganancias generadas con él. Es importante leer detenidamente los términos y condiciones antes de aceptar un bono.",
    },
    {
      id: 3,
      pregunta: "¿Puedo tener varios bonos activos al mismo tiempo?",
      respuesta:
        "Depende de la casa de apuestas. Algunas permiten tener varios bonos activos simultáneamente, mientras que otras requieren que completes un bono antes de activar otro. En general, no puedes tener dos bonos de bienvenida activos en la misma casa de apuestas.",
    },
  ]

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
    <MainLayout>
      <div className="bg-slate-50 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-12">Preguntas Frecuentes</h1>

          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6 text-center">Sobre apuestas en deportes de motor</h2>
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <PreguntasFrecuentes preguntas={preguntasApuestas} titulo="" />
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6 text-center">Sobre bonos y promociones</h2>
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <PreguntasFrecuentes preguntas={preguntasBonos} titulo="" />
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6 text-center">Sobre escuderías</h2>
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <PreguntasFrecuentes preguntas={preguntasEscuderias} titulo="" />
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
