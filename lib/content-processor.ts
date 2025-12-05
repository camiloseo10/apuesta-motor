/**
 * Procesa el contenido HTML para convertir H4 y H5 a párrafos con clases específicas
 * manteniendo sus atributos originales como id
 */
export function processHeadings(content: string): string {
  // Si el contenido es undefined o null, devolver una cadena vacía
  if (!content) {
    return ""
  }

  // Convertir H4 a párrafos con clase text-h4
  let processed = content.replace(/<h4([^>]*)>(.*?)<\/h4>/g, '<p$1 class="text-h4">$2</p>')

  // Convertir H5 a párrafos con clase text-h5
  processed = processed.replace(/<h5([^>]*)>(.*?)<\/h5>/g, '<p$1 class="text-h5">$2</p>')

  return processed
}

/**
 * Extrae encabezados del contenido HTML (solo hasta H3)
 */
export function extractHeadings(content: string) {
  // Si el contenido es undefined o null, devolver un array vacío
  if (!content) {
    return []
  }

  const headings = []
  // Solo buscar H2 y H3
  const regex = /<h([2-3])[^>]*id="([^"]+)"[^>]*>(.*?)<\/h\1>/g
  let match

  while ((match = regex.exec(content)) !== null) {
    if (match[1] && match[2] && match[3]) {
      headings.push({
        level: Number.parseInt(match[1]),
        id: match[2],
        title: match[3].replace(/<[^>]+>/g, ""), // Elimina etiquetas HTML del título
      })
    }
  }

  return headings
}
