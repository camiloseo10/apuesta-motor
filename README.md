# ApuestaMotor 🏎️

> Portal de apuestas deportivas especializado en F1, MotoGP y Rally

## 🚀 Tecnologías Principales

- **Framework**: Next.js 15.2.4 con App Router
- **Lenguaje**: TypeScript 5 (configuración estricta)
- **Estilos**: Tailwind CSS 3.4.17
- **UI Components**: shadcn/ui + Radix UI
- **Gestión de Estado**: React 19 con hooks
- **Iconos**: Lucide React
- **Tipografías**: Inter + Rajdhani
- **Gestor de Paquetes**: pnpm

## 📦 Dependencias Clave

### Producción
- `next` - Framework React
- `react` & `react-dom` - Biblioteca de UI
- `tailwindcss` - Framework CSS utility-first
- `@radix-ui/*` - Componentes UI accesibles
- `lucide-react` - Iconos SVG
- `next-themes` - Gestión de temas
- `react-hook-form` + `zod` - Formularios y validación
- `recharts` - Gráficos y visualizaciones
- `embla-carousel-react` - Carrusel
- `sonner` - Notificaciones toast
- `date-fns` - Manipulación de fechas
- `@vercel/analytics` - Analytics

### Desarrollo
- `jest` + `@testing-library/*` - Testing
- `eslint` + `@typescript-eslint/*` - Linting
- `prettier` - Formateo de código
- `@next/bundle-analyzer` - Análisis de bundle

## 🏗️ Arquitectura del Proyecto

```
apuesta-motor/
├── app/                    # App Router de Next.js
│   ├── layout.tsx         # Layout principal con SEO
│   ├── globals.css        # Estilos globales
│   └── page.tsx           # Página principal
├── components/            # Componentes reutilizables
│   └── ui/               # Componentes UI base
│       ├── button.tsx    # Componente botón
│       └── optimized-image.tsx # Imagen optimizada
├── lib/                  # Utilidades y configuraciones
│   ├── utils.ts         # Utilidades generales
│   └── seo.ts           # Configuración SEO
├── hooks/               # Custom hooks
│   └── use-lazy-load.tsx # Hook para lazy loading
├── __tests__/           # Tests
│   └── components/      # Tests de componentes
└── public/              # Archivos estáticos
```

## ⚡ Optimizaciones Implementadas

### 🔧 TypeScript Estricto
- Configuración estricta en `tsconfig.json`
- Verificación de tipos en build
- Reglas estrictas: `noUnusedLocals`, `noImplicitReturns`, etc.

### 🎨 ESLint Avanzado
- Configuración estricta con reglas personalizadas
- Integración con TypeScript
- Verificación habilitada en build

### 🖼️ Optimización de Imágenes
- Configuración avanzada de `next/image`
- Formatos optimizados: WebP, AVIF
- Lazy loading automático
- Componente `OptimizedImage` personalizado

### 🔍 SEO Avanzado
- Metadata dinámica con `generateSEO()`
- Open Graph y Twitter Cards
- Structured Data (JSON-LD)
- Configuración de viewport optimizada

### 🧪 Testing Completo
- Jest + React Testing Library
- Configuración para Next.js
- Mocks para navegación y APIs
- Coverage reports

### 🚀 Performance
- Lazy loading con Intersection Observer
- Code splitting automático
- Componente `LazyLoad` personalizado
- Bundle analyzer integrado

### 🔒 Seguridad
- Headers HTTP de seguridad
- Content Security Policy
- Middleware de Next.js
- Protección XSS y CSRF

### 💅 Formateo de Código
- Prettier configurado
- Reglas consistentes
- Integración con scripts

## 🛠️ Scripts Disponibles

### Desarrollo
```bash
pnpm dev          # Servidor de desarrollo
pnpm build        # Build de producción
pnpm start        # Servidor de producción
```

### Calidad de Código
```bash
pnpm lint         # Ejecutar ESLint
pnpm lint:fix     # Corregir errores de ESLint
pnpm type-check   # Verificar tipos TypeScript
pnpm format       # Formatear código con Prettier
pnpm format:check # Verificar formato
```

### Testing
```bash
pnpm test         # Ejecutar tests
pnpm test:watch   # Tests en modo watch
pnpm test:coverage # Tests con coverage
pnpm test:ci      # Tests para CI/CD
```

### Utilidades
```bash
pnpm validate     # Validación completa (tipos + lint + tests)
pnpm clean        # Limpiar archivos de build
pnpm analyze      # Analizar bundle size
pnpm pre-commit   # Script pre-commit
```

## 🚦 Configuración de Desarrollo

### Requisitos
- Node.js 18+
- pnpm (recomendado)

### Instalación
```bash
# Clonar repositorio
git clone <repository-url>
cd apuesta-motor

# Instalar dependencias
pnpm install

# Ejecutar en desarrollo
pnpm dev
```

### Variables de Entorno
Crear archivo `.env.local`:
```env
# Configuraciones específicas del entorno
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 📊 Métricas y Monitoreo

- **Analytics**: Vercel Analytics integrado
- **Performance**: Web Vitals tracking
- **Bundle Size**: Análisis con `@next/bundle-analyzer`
- **Coverage**: Reports de testing automáticos

## 🔄 CI/CD

El proyecto está optimizado para:
- Verificación automática de tipos
- Linting en build
- Tests automatizados
- Análisis de seguridad

## 📝 Convenciones de Código

- **Componentes**: PascalCase
- **Archivos**: kebab-case
- **Hooks**: camelCase con prefijo `use`
- **Utilidades**: camelCase
- **Constantes**: UPPER_SNAKE_CASE

## 🤝 Contribución

1. Fork del proyecto
2. Crear rama feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

### Antes de hacer commit:
```bash
pnpm pre-commit  # Formateo + lint + verificación de tipos
pnpm validate    # Validación completa
```

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 🏆 Características Destacadas

- ✅ **TypeScript Estricto**: Máxima seguridad de tipos
- ✅ **SEO Optimizado**: Metadata dinámica y structured data
- ✅ **Performance**: Lazy loading y optimizaciones avanzadas
- ✅ **Seguridad**: Headers HTTP y CSP configurados
- ✅ **Testing**: Cobertura completa con Jest
- ✅ **Accesibilidad**: Componentes Radix UI
- ✅ **DX**: Herramientas de desarrollo optimizadas
- ✅ **Escalabilidad**: Arquitectura modular y mantenible

---

**ApuestaMotor** - Portal de apuestas deportivas de nueva generación 🏁