import { getGuiaBySlug, getAllGuias } from "@/lib/api"
import { notFound } from "next/navigation"
import Image from "next/image"
import { TablaContenido } from "@/app/components/tabla-contenido"
import { BloqueConversion } from "@/app/components/bloque-conversion"
import { AutorSeccion } from "@/app/components/autor-seccion"
import { processHeadings, extractHeadings } from "@/lib/content-processor"

export const revalidate = 3600 // Revalidar cada hora

// Genera rutas estáticas en build time
export async function generateStaticParams() {
  const guias = await getAllGuias()

  return guias.map((guia) => ({
    slug: guia.slug,
  }))
}

// Genera metadatos para SEO
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const guia = await getGuiaBySlug(params.slug)

  if (!guia) {
    return {
      title: "Guía no encontrada",
    }
  }

  return {
    title: guia.seo?.title || guia.title,
    description: guia.seo?.metaDesc || "",
  }
}

// Modificar la función de página para manejar mejor los casos donde guia o guia.content son undefined

export default async function GuiaPage({ params }: { params: { slug: string } }) {
  const guia = await getGuiaBySlug(params.slug)

  if (!guia) {
    notFound()
  }

  // Asegurarse de que guia.content existe antes de procesarlo
  const content = guia.content || ""

  // Procesa el contenido para convertir H4 y H5 a párrafos con clases específicas
  const processedContent = processHeadings(content)

  // Extrae solo los encabezados H2 y H3 para la tabla de contenido
  const headings = extractHeadings(processedContent)

  // Determinar el autorId basado en el nombre del autor de la guía
  const autorId = guia.author?.node?.name === "Laura Rodríguez" ? "laura" : "carlos"

  return (
    <article className="bg-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-4 text-3xl font-bold text-slate-800 md:text-4xl">{guia.title}</h1>

        {guia.featuredImage && guia.featuredImage.node && guia.featuredImage.node.sourceUrl && (
          <div className="mb-8 overflow-hidden rounded-lg">
            <Image
              src={guia.featuredImage.node.sourceUrl || "/placeholder.svg"}
              alt={guia.title || ""}
              width={1200}
              height={630}
              className="w-full object-cover"
            />
          </div>
        )}

        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="w-full lg:w-3/4">
            {/* Tabla de contenido */}
            {headings.length > 0 && <TablaContenido items={headings} />}

            {/* Contenido principal con H4 y H5 convertidos */}
            <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: processedContent }} />

            {/* Bloques de conversión personalizados */}
            {guia.acf?.bloqueConversion && (
              <BloqueConversion
                title={guia.acf.bloqueConversion.titulo}
                description={guia.acf.bloqueConversion.descripcion}
                ctaText={guia.acf.bloqueConversion.textoBoton}
                ctaLink={guia.acf.bloqueConversion.enlace}
                type="primary"
              />
            )}

            {/* Sección de autor - Ahora se oculta */}
            <AutorSeccion autorId={autorId} mostrarSeccion={false} />
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-1/4">{/* Contenido del sidebar */}</div>
        </div>
      </div>
    </article>
  )
}
