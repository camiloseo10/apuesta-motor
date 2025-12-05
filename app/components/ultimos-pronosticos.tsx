import type React from "react"
import Image from "next/image"
import Link from "next/link"
import { Calendar, ChevronRight, Flag, Trophy, Zap, Clock, Flame, Award } from "lucide-react"

interface PronosticoProps {
  id: string
  fecha: string
  titulo: string
  competicion: string
  imagen: string
  autor: string
  fechaPublicacion: string
  icono: React.ReactNode
  equipos: {
    equipo1: {
      nombre: string
      logo: string
    }
    equipo2?: {
      nombre: string
      logo: string
    }
  }
}

const pronosticos: PronosticoProps[] = [
  {
    id: "1",
    fecha: "21 / 04 / 2025",
    titulo: "Ferrari vs Red Bull: pronóstico, apuestas y mejores cuotas",
    competicion: "GP de Mónaco | Fórmula 1",
    imagen: "/f1-monaco-bg.jpg",
    autor: "Carlos Sainz",
    fechaPublicacion: "18 abril 2025",
    icono: <Trophy className="h-5 w-5" />,
    equipos: {
      equipo1: {
        nombre: "FERRARI",
        logo: "/logos/ferrari.png",
      },
      equipo2: {
        nombre: "RED BULL",
        logo: "/logos/redbull.png",
      },
    },
  },
  {
    id: "2",
    fecha: "14 / 04 / 2025",
    titulo: "Mercedes vs McLaren: pronóstico, apuestas y mejores cuotas",
    competicion: "GP de España | Fórmula 1",
    imagen: "/f1-spain-bg.jpg",
    autor: "Carlos Sainz",
    fechaPublicacion: "11 abril 2025",
    icono: <Flag className="h-5 w-5" />,
    equipos: {
      equipo1: {
        nombre: "MERCEDES",
        logo: "/logos/mercedes.png",
      },
      equipo2: {
        nombre: "MCLAREN",
        logo: "/logos/mclaren.png",
      },
    },
  },
  {
    id: "3",
    fecha: "07 / 04 / 2025",
    titulo: "Aston Martin vs Alpine: pronóstico, apuestas y mejores cuotas",
    competicion: "GP de Italia | Fórmula 1",
    imagen: "/f1-italy-bg.jpg",
    autor: "Carlos Sainz",
    fechaPublicacion: "4 abril 2025",
    icono: <Flame className="h-5 w-5" />,
    equipos: {
      equipo1: {
        nombre: "ASTON MARTIN",
        logo: "/logos/astonmartin.png",
      },
      equipo2: {
        nombre: "ALPINE",
        logo: "/logos/alpine.png",
      },
    },
  },
  {
    id: "4",
    fecha: "28 / 03 / 2025",
    titulo: "Ducati vs Honda: pronóstico, apuestas y mejores cuotas",
    competicion: "GP de Jerez | MotoGP",
    imagen: "/motogp-jerez-bg.jpg",
    autor: "Carlos Sainz",
    fechaPublicacion: "25 marzo 2025",
    icono: <Zap className="h-5 w-5" />,
    equipos: {
      equipo1: {
        nombre: "DUCATI",
        logo: "/logos/ducati.png",
      },
      equipo2: {
        nombre: "HONDA",
        logo: "/logos/honda.png",
      },
    },
  },
  {
    id: "5",
    fecha: "21 / 03 / 2025",
    titulo: "Yamaha vs KTM: pronóstico, apuestas y mejores cuotas",
    competicion: "GP de Francia | MotoGP",
    imagen: "/motogp-france-bg.jpg",
    autor: "Carlos Sainz",
    fechaPublicacion: "18 marzo 2025",
    icono: <Award className="h-5 w-5" />,
    equipos: {
      equipo1: {
        nombre: "YAMAHA",
        logo: "/logos/yamaha.png",
      },
      equipo2: {
        nombre: "KTM",
        logo: "/logos/ktm.png",
      },
    },
  },
  {
    id: "6",
    fecha: "14 / 03 / 2025",
    titulo: "La IA predice el GP de Las Vegas: cuotas, análisis y una apuesta que sorprende",
    competicion: "GP de Las Vegas | Fórmula 1",
    imagen: "/f1-vegas-bg.jpg",
    autor: "Carlos Sainz",
    fechaPublicacion: "11 marzo 2025",
    icono: <Clock className="h-5 w-5" />,
    equipos: {
      equipo1: {
        nombre: "IA PREDICCIÓN",
        logo: "/logos/ia-prediction.png",
      },
    },
  },
]

export function UltimosPronosticos() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black text-center mb-6">Últimos pronósticos deportivos</h2>

        <div className="text-center mb-10 max-w-4xl mx-auto">
          <p className="text-slate-700">
            Mantente al día con los <span className="font-bold text-f1-red">últimos pronósticos deportivos</span> y no
            te pierdas la oportunidad de apostar con ventaja. En esta sección, encontrarás análisis frescos y
            actualizados de los eventos más destacados, desde la <span className="font-semibold">Fórmula 1</span> hasta{" "}
            <span className="font-semibold">MotoGP</span> y otras competiciones. Prepárate para sacar partido de las
            mejores cuotas y consejos estratégicos, porque cada detalle puede marcar la diferencia en tus apuestas.{" "}
            <span className="font-bold">¡Vamos a por esa victoria!</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {pronosticos.map((pronostico) => (
            <Link
              href={`/pronosticos/${pronostico.id}`}
              key={pronostico.id}
              className="group block overflow-hidden rounded-custom border border-slate-200 bg-white hover:shadow-md transition-shadow"
            >
              <div className="relative h-48 bg-slate-900 overflow-hidden">
                {/* Fondo con efecto de oscurecimiento */}
                <div className="absolute inset-0 bg-slate-900/80 z-10"></div>

                {/* Imagen de fondo (placeholder) */}
                <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=600')] bg-cover bg-center opacity-40"></div>

                {/* Fecha del evento */}
                <div className="absolute top-2 left-2 text-sm font-medium text-white bg-f1-red px-3 py-1.5 rounded z-20">
                  {pronostico.fecha}
                </div>

                {/* Icono decorativo */}
                <div className="absolute top-2 right-2 text-white bg-f1-blue/80 p-1.5 rounded-full z-20">
                  {pronostico.icono}
                </div>

                {/* Equipos enfrentados */}
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="flex items-center">
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-2 bg-white/10 rounded-full flex items-center justify-center">
                        <Image
                          src="/placeholder.svg?height=40&width=40"
                          alt={pronostico.equipos.equipo1.nombre}
                          width={40}
                          height={40}
                          className="object-contain"
                        />
                      </div>
                      <span className="text-sm font-bold text-white block">{pronostico.equipos.equipo1.nombre}</span>
                    </div>

                    {pronostico.equipos.equipo2 && (
                      <>
                        <div className="mx-4 text-white font-bold">VS</div>
                        <div className="text-center">
                          <div className="w-16 h-16 mx-auto mb-2 bg-white/10 rounded-full flex items-center justify-center">
                            <Image
                              src="/placeholder.svg?height=40&width=40"
                              alt={pronostico.equipos.equipo2.nombre}
                              width={40}
                              height={40}
                              className="object-contain"
                            />
                          </div>
                          <span className="text-sm font-bold text-white block">
                            {pronostico.equipos.equipo2.nombre}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-lg mb-1 group-hover:text-f1-red transition-colors">
                  {pronostico.titulo}
                </h3>
                <p className="text-base text-slate-700 mb-3">{pronostico.competicion}</p>
                <div className="flex items-center text-sm text-slate-600">
                  <span>{pronostico.autor}</span>
                  <span className="mx-2">•</span>
                  <Calendar className="w-4 h-4 mr-1" />
                  <span>{pronostico.fechaPublicacion}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/pronosticos"
            className="inline-flex items-center justify-center rounded-custom border-2 border-f1-blue hover:border-f1-red bg-f1-blue hover:bg-f1-red px-7 py-3.5 text-base font-medium text-white transition-colors"
          >
            Ver más pronósticos
            <ChevronRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
