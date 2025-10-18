# Codly Pet Frontend - Aplicación Web Progresiva (PWA)

<div align="center">
  <img src="https://codly.pet/brand/logo.svg" alt="Codly Pet" width="350">
</div>

|                                                  |                                                  |                                                  |
| ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ |
| ![Imagen 1](https://codly.pet/screenshots/5.png) | ![Imagen 2](https://codly.pet/screenshots/6.png) | ![Imagen 3](https://codly.pet/screenshots/7.png) |

## 📋 Tabla de Contenidos

- [Información del Proyecto](#información-del-proyecto)
- [Resumen Ejecutivo](#resumen-ejecutivo)
- [Arquitectura Técnica del Frontend](#arquitectura-técnica-del-frontend)
- [Stack Tecnológico](#stack-tecnológico)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Funcionalidades Principales](#funcionalidades-principales)
- [Experiencia de Usuario (UX/UI)](#experiencia-de-usuario-uxui)
- [Progressive Web App (PWA)](#progressive-web-app-pwa)
- [Seguridad Frontend](#seguridad-frontend)
- [Integración con Backend](#integración-con-backend)
- [Guía de Instalación](#guía-de-instalación)
- [Configuración de Entorno](#configuración-de-entorno)
- [Scripts Disponibles](#scripts-disponibles)
- [Despliegue en Producción](#despliegue-en-producción)

## 👥 Información del Proyecto

### Autores

- **David Morales Vega**
- **Andrea Megan Lafuente Rocha**

### Datos del Concurso

- **Organizador**: CITI (Centro de Investigación en Tecnología e Innovación)
- **Licencia**: Software Libre (MIT)

---

## 🎯 Resumen Ejecutivo

**Codly Pet Frontend** es una aplicación web progresiva (PWA) moderna construida con **Angular 20**, diseñada para proporcionar una experiencia de usuario excepcional en la gestión, búsqueda y reporte de mascotas perdidas y encontradas en Bolivia. Utiliza las últimas tecnologías de Angular, incluyendo **Signals**, **Standalone Components**, y **Zoneless Change Detection** para un rendimiento óptimo.

---

## 🏗️ Arquitectura Técnica del Frontend

La aplicación frontend está construida siguiendo una arquitectura modular y escalable que separa claramente las responsabilidades entre capas:

- **Capa de Presentación**: Componentes Angular con Standalone Components para máxima modularidad
- **Capa de Servicios**: Lógica de negocio centralizada con servicios inyectables
- **Capa de Estado**: Gestión reactiva del estado usando Angular Signals
- **Capa de Comunicación**: HTTP Interceptors para manejo centralizado de autenticación y errores
- **Capa PWA**: Service Workers para capacidades offline y caché inteligente

**Flujo de datos:**
Usuario → Componentes → Servicios → HTTP Interceptors → Backend API → Procesamiento → Actualización de estado (Signals) → Re-renderizado reactivo

---

## 🔧 Stack Tecnológico

| Categoría        | Tecnología             | Versión | Justificación Estratégica                                                                                                                                                                     |
| ---------------- | ---------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework        | Angular                | 20.3.0  | Framework moderno con Standalone Components, Signals para estado reactivo, Zoneless Change Detection para mejor rendimiento, y Type Safety con TypeScript estricto.                           |
| Lenguaje         | TypeScript             | 5.9.2   | Tipado estático que previene errores en tiempo de compilación, mejor IntelliSense, refactoring seguro, y mejor mantenibilidad del código.                                                     |
| UI Framework     | Angular Material       | 20.2.4  | Biblioteca oficial de componentes UI de Angular que sigue Material Design 3, garantiza accesibilidad (ARIA), componentes probados en producción, y actualizaciones sincronizadas con Angular. |
| CSS Framework    | BeerCSS                | 3.12.8  | Framework CSS ligero y moderno, mobile-first, con sintaxis simple tipo Tailwind, integración perfecta con Material Design, y tamaño reducido (<20KB).                                         |
| HTTP Client      | Angular HttpClient     | 20.3.0  | Cliente HTTP moderno con soporte para Observables RxJS, interceptors para autenticación, manejo de errores centralizado, y testing integrado.                                                 |
| Routing          | Angular Router         | 20.3.0  | Sistema de routing con lazy loading automático, guards para protección de rutas, resolvers para precarga de datos, y view transitions nativas.                                                |
| Maps             | Google Maps API        | Latest  | API líder en mapas con geocoding preciso, marcadores personalizados, geolocalización, y cobertura global. Integración con @angular/google-maps.                                               |
| PWA              | Angular Service Worker | 20.3.0  | Implementación oficial de PWA con cache strategies configurables, actualizaciones automáticas en background, y soporte offline completo.                                                      |
| State Management | Angular Signals        | 20.3.0  | Sistema reactivo moderno sin Zone.js, mejor rendimiento que RxJS para estado local, sintaxis simple, y detección de cambios quirúrgica (fine-grained reactivity).                             |
| Forms            | Reactive Forms         | 20.3.0  | Sistema de formularios tipados con validaciones síncronas/asíncronas, dirty checking, y integración perfecta con Material.                                                                    |
| Build Tool       | Angular CLI + esbuild  | 20.3.2  | Compilador ultra-rápido basado en esbuild (10x más rápido que webpack), tree-shaking agresivo, y optimización automática de bundles.                                                          |
| Testing          | Jasmine + Karma        | Latest  | Framework de testing oficial de Angular con soporte para unit tests, integration tests, y coverage reports.                                                                                   |

---

## 📁 Estructura del Proyecto

```
xCodlyFrontend/
├── src/
│   ├── app/
│   │   ├── core/                       # Servicios core y utilidades
│   │   │   ├── guards/                # Route guards (auth, role-based)
│   │   │   │   └── auth.guard.ts     # Protección de rutas autenticadas
│   │   │   ├── interceptors/         # HTTP Interceptors
│   │   │   │   └── auth.interceptor.ts # Inyección automática de JWT
│   │   │   ├── models/               # Interfaces TypeScript
│   │   │   │   ├── user.model.ts
│   │   │   │   ├── pet.model.ts
│   │   │   │   └── report.model.ts
│   │   │   └── services/             # Servicios de negocio
│   │   │       ├── auth.service.ts   # Autenticación y gestión de sesión
│   │   │       ├── pet.service.ts    # CRUD de mascotas
│   │   │       ├── report.service.ts # CRUD de reportes
│   │   │       ├── upload.service.ts # Subida de archivos
│   │   │       └── geolocation.service.ts # Geolocalización y mapas
│   │   ├── pages/                    # Páginas/Vistas de la aplicación
│   │   │   ├── welcome/             # Landing page
│   │   │   ├── auth/                # Login y registro
│   │   │   │   ├── login/
│   │   │   │   └── register/
│   │   │   ├── listPet/             # Lista de mascotas
│   │   │   ├── detailPet/           # Detalle de mascota
│   │   │   ├── registerPet/         # Registrar mascota
│   │   │   ├── reportPet/           # Crear reporte
│   │   │   └── profile/             # Perfil de usuario
│   │   ├── shared/                  # Componentes compartidos
│   │   │   ├── components/         # Componentes reutilizables
│   │   │   └── directives/         # Directivas custom
│   │   ├── app.config.ts           # Configuración de la aplicación
│   │   ├── app.routes.ts           # Definición de rutas
│   │   ├── app.ts                  # Componente raíz
│   │   └── app.html                # Template raíz
│   ├── assets/                     # Archivos estáticos
│   │   ├── images/                # Imágenes
│   │   ├── icons/                 # Iconos e íconos PWA
│   │   └── fonts/                 # Fuentes custom
│   ├── styles/                    # Estilos globales
│   │   └── styles.scss            # Estilos principales
│   ├── environments/              # Configuración de entornos
│   ├── index.html                 # HTML principal
│   ├── main.ts                    # Punto de entrada
│   └── manifest.webmanifest       # Configuración PWA
├── public/                        # Archivos públicos
│   ├── favicon.ico
│   └── robots.txt
├── .editorconfig                  # Configuración del editor
├── .gitignore                     # Archivos ignorados por Git
├── .prettierrc                    # Configuración de Prettier
├── angular.json                   # Configuración de Angular CLI
├── ngsw-config.json              # Configuración de Service Worker
├── package.json                  # Dependencias y scripts
├── tsconfig.json                 # Configuración de TypeScript
└── README.md                     # Este archivo
```

### 🏛️ Arquitectura de Componentes

El frontend sigue el patrón de **Smart/Dumb Components**:

- **Smart Components (Pages)**: Manejan lógica de negocio, llamadas a servicios, y estado
- **Dumb Components (Shared)**: Componentes de presentación puros que reciben datos vía @Input y emiten eventos vía @Output

---

## 🚀 Funcionalidades Principales

### 1. 📝 Gestión Completa de Mascotas

**Características Implementadas:**

- Formulario reactivo con validación en tiempo real
- Selector visual de tipo de mascota (Perro/Gato)
- Selector avanzado de razas con más de 30 opciones
- Sistema de colores predominantes y secundarios
- Subida múltiple de imágenes con preview
- Cálculo automático de edad
- Gestión de características especiales (pedigree, esterilización)

**Valor de Negocio:**

- Proceso de registro simplificado con validaciones automáticas
- Datos más precisos gracias a validaciones en tiempo real
- Búsqueda mejorada por características específicas registradas

### 2. 📍 Sistema de Reportes con Geolocalización

**Funcionalidades Avanzadas:**

- Geolocalización GPS automática con precisión
- Integración completa con Google Maps para selección de ubicación
- Geocoding inverso para obtener direcciones precisas
- Marcadores personalizados en el mapa
- Subida de fotos del lugar del incidente (hasta 3 fotos)

**Innovación Técnica:**

- Uso de Advanced Markers de Google Maps con fallback a marcadores clásicos
- Caché inteligente de ubicaciones frecuentes
- Optimización de rendimiento en dispositivos móviles
- Manejo de errores de geolocalización con mensajes contextuales

### 3. 🔍 Búsqueda Inteligente y Filtros

**Capacidades Implementadas:**

- Filtros por estado (En casa, Perdidas, Encontradas, En adopción)
- Sistema de chips de filtrado con Angular Material
- Vista de galería optimizada para móviles
- Búsqueda por texto (nombre, raza, características)
- Combinación de filtros múltiples
- Filtrado por usuario propietario

### 4. 💬 Sistema de Comunicación Integrado

**Características:**

- Enlaces directos a WhatsApp con mensajes pre-formateados
- Sistema de llamadas telefónicas directas
- Envío de emails automatizado
- Compartir reportes en redes sociales
- Generación automática de URLs para compartir

### 5. 🔐 Autenticación y Gestión de Sesión

**Implementación:**

- Login con email y contraseña
- Registro de nuevos usuarios
- JWT almacenado en LocalStorage
- Auto-refresh de token
- Guards para protección de rutas
- Interceptor HTTP para inyección automática de token

---

## 🎨 Experiencia de Usuario (UX/UI)

La experiencia de usuario está diseñada con un enfoque mobile-first, garantizando una interfaz intuitiva y accesible en todos los dispositivos. Implementamos un sistema de diseño cohesivo basado en Angular Material y BeerCSS que asegura consistencia visual y usabilidad.

Los colores no son solo estéticos, sino que comunican estados y urgencia: naranja para la marca (confianza y energía), azul para acciones profesionales (confiabilidad), verde para estados positivos (encontrado/en casa), rojo para situaciones urgentes (perdida), y amarillo para estados de atención (adopción).

Todos los componentes son completamente responsivos con breakpoints optimizados para móvil (1 columna), tablet (2 columnas) y desktop (3 columnas). La aplicación cumple con los estándares WCAG 2.1 AA de accesibilidad, incluyendo ARIA labels, navegación completa por teclado, contraste de colores adecuado, y soporte para lectores de pantalla.

---

## 📱 Progressive Web App (PWA)

La aplicación está configurada como PWA completa con Service Worker de Angular que implementa estrategias de caché inteligentes. Los recursos estáticos (HTML, CSS, JS) se precargan para carga instantánea, mientras que los assets (imágenes, fuentes) se cargan de forma lazy.

Los datos de la API tienen estrategias diferenciadas: mascotas se cachean por 1 hora con estrategia "freshness" (prioriza datos frescos pero usa caché si no hay conexión), mientras que reportes se cachean por 30 minutos para mayor actualización.

### Características PWA Implementadas

✅ **Instalable**: Se puede agregar a la pantalla de inicio
✅ **Offline**: Funciona sin conexión para datos cacheados
✅ **Actualizaciones Automáticas**: Service Worker actualiza en background
✅ **Notificaciones Push**: (Preparado para implementar)
✅ **Caché Inteligente**: Estrategias diferentes por tipo de dato
✅ **App Shell**: Carga instantánea del skeleton de la app

---

## 🔐 Seguridad Frontend

### Protecciones Implementadas

1. **XSS Protection**: Angular sanitiza automáticamente el HTML para prevenir ataques de cross-site scripting
2. **CSRF Protection**: Implementación de tokens CSRF en formularios críticos
3. **Content Security Policy**: Headers de seguridad configurados en el servidor
4. **Secure Storage**: JWT almacenado en LocalStorage con recomendación de migrar a HttpOnly cookies
5. **Route Guards**: Guards de autenticación que protegen rutas que requieren usuario autenticado
6. **Input Validation**: Validación robusta en formularios reactivos para prevenir datos maliciosos

Los Route Guards verifican la autenticación del usuario antes de permitir el acceso a rutas protegidas, guardando la URL solicitada para redireccionar después del login exitoso.

---

## 🔌 Integración con Backend

### Configuración de Entornos

La aplicación utiliza archivos de entorno separados para desarrollo y producción:

**Desarrollo:**

- API URL: `http://localhost:8001/api`
- Google Maps API Key configurada
- Configuraciones de desarrollo habilitadas

**Producción:**

- API URL: `https://api.codly.pet/api`
- Google Maps API Key de producción
- Optimizaciones de producción habilitadas
- Source maps deshabilitados

### Servicios HTTP

Los servicios HTTP utilizan Angular Signals para gestión de estado reactiva, proporcionando:

- Estado de carga (`loading`) para mostrar spinners
- Manejo de errores (`error`) para feedback al usuario
- Estado de datos (`pets`, `reports`, etc.) que se actualiza reactivamente
- Métodos async/await para operaciones CRUD limpias
- Actualización automática del estado local después de operaciones

---

## 🚀 Guía de Instalación

### 📋 Requisitos del Sistema

```bash
# Node.js 18 o superior
node --version  # v18.x o superior

# npm 9 o superior
npm --version   # v9.x o superior

# Angular CLI (opcional pero recomendado)
npm install -g @angular/cli
```

### 🔧 Instalación Paso a Paso

#### 1. Clonar el Repositorio

```bash
git clone https://github.com/Bemorex/xCodlyFrontend
cd xCodlyFrontend
```

#### 2. Instalar Dependencias

```bash
npm install
```

#### 3. Configurar Variables de Entorno

Editar `src/environments/environment.ts` con la configuración del backend y API de Google Maps.

#### 4. Iniciar Servidor de Desarrollo

```bash
ng serve
# o
npm start
```

La aplicación estará disponible en `http://localhost:4200`

---

## ⚙️ Configuración de Entorno

### Variables de Entorno

```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8001/api',
  googleMapsApiKey: 'YOUR_API_KEY_HERE',
  uploadMaxSize: 5242880, // 5MB
  allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp'],
};
```

### Obtener API Key de Google Maps

1. Ir a [Google Cloud Console](https://console.cloud.google.com/)
2. Crear un nuevo proyecto
3. Habilitar "Maps JavaScript API"
4. Crear credenciales (API Key)
5. Restringir la API key a tu dominio

---

## 📜 Scripts Disponibles

```bash
# Desarrollo
npm start                 # Inicia servidor de desarrollo
npm run watch             # Build en modo watch

# Producción
npm run build             # Build optimizado para producción

# Testing
npm test                  # Ejecuta tests unitarios
```

---

## 🚀 Despliegue en Producción

### Build de Producción

```bash
ng build --configuration production
```

Este comando genera una versión optimizada de la aplicación en el directorio `dist/` con:

- Minificación de código
- Tree-shaking para eliminar código no utilizado
- Optimización de assets
- Source maps deshabilitados
- AOT compilation habilitada
- Bundle size optimizado

### Opciones de Despliegue

**Netlify / Vercel**: Plataformas serverless ideales para aplicaciones Angular con configuración automática de redirects para SPA.

**Nginx**: Servidor web tradicional para hosting en infraestructura propia. Requiere configuración de rewrites para routing de Angular.

**Firebase Hosting**: Integración perfecta con Firebase ecosystem si se utiliza backend Firebase.

Todas las opciones requieren configuración de headers de seguridad (X-Frame-Options, Content-Security-Policy, etc.) y SSL/TLS para HTTPS.

---

## 🏆 Conclusiones

### 💪 Fortalezas del Frontend

- **Tecnología de Vanguardia**: Angular 20 con Signals y Standalone Components
- **Experiencia de Usuario Superior**: UX/UI diseñada para ser intuitiva y rápida
- **PWA Completa**: Instalable, offline, y con actualizaciones automáticas
- **Rendimiento Óptimo**: Zoneless change detection, lazy loading, optimización de bundles
- **Accesibilidad**: WCAG 2.1 AA compliant
- **Responsive**: Funciona perfectamente en mobile, tablet y desktop
- **Seguridad**: Múltiples capas de protección implementadas
- **Mantenibilidad**: Código limpio, tipado estricto, arquitectura modular

### 🎯 Tecnologías Clave

| Tecnología       | Beneficio Principal                     |
| ---------------- | --------------------------------------- |
| Angular 20       | Framework moderno y de alto rendimiento |
| Signals          | Estado reactivo eficiente               |
| Angular Material | Componentes UI probados y accesibles    |
| Google Maps      | Geolocalización precisa y confiable     |
| Service Worker   | Capacidades offline y PWA               |
| TypeScript       | Type safety y mejor DX                  |

---

## 📞 Soporte y Contribuciones

### 🐛 Reportar Bugs

Por favor, reporta cualquier bug en [GitHub Issues](https://github.com/Bemorex/xCodlyFrontend/issues).

### 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el repositorio
2. Crea una branch (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la branch (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

**Desarrollado con ❤️ por Andrea Megan Lafuente Rocha y David Morales Vega**

- **Repositorio Frontend**: [GitHub - xCodlyFrontend](https://github.com/Bemorex/xCodlyPetFrontend)
- **Repositorio Backend**: [GitHub - xCodlyBackend](https://github.com/Bemorex/xCodlyPetBackend)
- **Demo en vivo**: https://codly.pet
