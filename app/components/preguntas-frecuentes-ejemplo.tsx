import PreguntasFrecuentes from "./preguntas-frecuentes"

export default function PreguntasFrecuentesEjemplo() {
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
    <div className="bg-slate-50 py-8 px-4">
      <PreguntasFrecuentes preguntas={preguntasEscuderias} />
    </div>
  )
}
