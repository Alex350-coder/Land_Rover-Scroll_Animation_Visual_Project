# Land Rover Defender - Experiencia Cinemática con Scroll

**[English](README.md)** | **Español**

Una experiencia web de alto rendimiento, interactiva y visualmente impactante, creada para presentar el concepto de Land Rover Defender. Este proyecto cuenta con una animación cinemática fluida vinculada al desplazamiento del usuario (scroll-linked) renderizada en un elemento HTML5 Canvas dinámico. Fomenta la interacción del usuario mediante microinteracciones premium, secciones que se revelan con el scroll y una sólida arquitectura de rendimiento frontend.

> [!NOTE]
> **Showcase de Proyecto de Portafolio**
> Este proyecto ha sido creado estrictamente con fines **educativos y de demostración para portafolio**. Demuestra técnicas avanzadas de desarrollo frontend, incluyendo animaciones de secuencias de canvas vinculadas al scroll, integración con GSAP, estilos de última generación y optimización de recursos. Es un trabajo personal y no está afiliado, patrocinado ni respaldado por Jaguar Land Rover.

---

## 🚀 Características Clave

* **Animación de Canvas vinculada al scroll:** Integra **GSAP (GreenSock Animation Platform) ScrollTrigger** para renderizar una secuencia de 300 imágenes en un canvas, asegurando una progresión visual fluida alineada con la velocidad de desplazamiento del usuario.
* **Cargador de fotogramas inteligente (`FrameSequenceLoader`):**
  * Carga de forma anticipada (eager) los primeros 32 fotogramas para una respuesta visual casi instantánea (mejorando el FCP / LCP).
  * Transmite el flujo (stream) de los 268 fotogramas restantes en segundo plano durante los ciclos inactivos del navegador (`requestIdleCallback` o temporizadores alternativos) para evitar bloquear el renderizado de la UI crítica.
  * Almacena en caché las imágenes localmente en memoria para evitar peticiones de red duplicadas y parpadeos visuales.
* **Redimensionamiento adaptativo según la relación de aspecto:** Dibuja dinámicamente en el canvas, manteniendo la relación de aspecto natural de las imágenes (`16:9`) dentro de la ventana gráfica del navegador (de forma similar a un `object-fit: cover` en CSS).
* **Accesibilidad de movimiento (Movimiento Reducido):** Respeta la configuración de accesibilidad del sistema operativo del usuario. Si la opción de "Movimiento Reducido" está activada, el sitio cambia automáticamente a un diseño estático de alta calidad, preservando la legibilidad y el acceso a la información sin animaciones de desplazamiento agresivas.
* **Estética y tipografía premium:** Implementa una estética moderna con fuentes de Google personalizadas (estilo Geist/Outfit), paletas de colores oscuras armoniosas, sutiles microanimaciones al pasar el cursor y gradientes elegantes.

---

## 🛠️ Tecnologías Utilizadas

* **Framework:** [Next.js](https://nextjs.org/) (App Router, componentes renderizados en servidor combinados con componentes cliente interactivos)
* **Librería:** [React](https://react.dev/)
* **Animaciones:** [GSAP](https://gsap.com/) y ScrollTrigger
* **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) con variables CSS nativas y PostCSS
* **Lenguaje:** [TypeScript](https://www.typescriptlang.org/) para tipado fuerte en tiempo de compilación
* **Linter:** [ESLint](https://eslint.org/) para asegurar la calidad y consistencia del código

---

## 📂 Arquitectura del Proyecto

Una guía rápida para navegar por el código fuente:

* **[src/components/hero](./src/components/hero)**: Contiene los componentes del canvas para el scroll hero (`ScrollHero.tsx`), los bloques de texto superpuestos (`HeroContentBlock.tsx`) y el cargador visual de progreso (`HeroLoader.tsx`).
* **[src/hooks](./src/hooks)**: Hooks personalizados para manejar el renderizado del canvas con scroll (`useScrollFrameRenderer.ts`), carga de secuencias en segundo plano (`useFrameSequence.ts`), revelaciones generales al hacer scroll (`useScrollReveal.ts`) y detección de accesibilidad del sistema (`useReducedMotion.ts`).
* **[src/lib](./src/lib)**: Archivos de utilidades puras que manejan la lógica de carga de secuencias (`frame-loader.ts`) y cálculos matemáticos para mapear el progreso del scroll (`scroll-math.ts`).
* **[src/constants](./src/constants)**: Constantes de configuración, incluyendo rutas de imágenes, especificaciones, dimensiones y estadísticas.
* **[public/frames](./public/frames)**: Contiene las imágenes JPEG optimizadas (`frame-001.jpg` a `frame-300.jpg`) que alimentan la secuencia principal de animación.

---

## ⚙️ Cómo Empezar

### Prerrequisitos

Asegúrate de tener [Node.js](https://nodejs.org/) instalado (se recomienda v18 o superior) y un gestor de paquetes (npm, yarn o pnpm).

### Instalación

1. Clona o descarga el repositorio.
2. Instala las dependencias del proyecto:

   ```bash
   npm install
   ```

### Desarrollo Local

Para lanzar el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la experiencia interactiva.

### Construir para Producción

Para crear una compilación de producción optimizada:

```bash
npm run build
```

Para ejecutar el build de producción localmente:

```bash
npm run start
```

---

## 📝 Notas de Optimización del Rendimiento

Para mantener una experiencia fluida de 60fps durante el scroll, el proyecto implementa varias optimizaciones clave:

1. **Renderizado en Canvas vs. Actualizaciones del DOM:** Dibuja las imágenes directamente en un `<canvas>` 2D de HTML5 en lugar de actualizar elementos de imagen en el DOM. Esto evita cálculos continuos de diseño y repintados del navegador.
2. **Predecodificación fuera de pantalla (Offscreen Pre-decoding):** `FrameSequenceLoader` activa mediante código la decodificación de las imágenes en el navegador antes de pintarlas, previniendo saltos de fotogramas o tirones.
3. **Cantidad de fotogramas optimizada:** Los 300 fotogramas secuenciales están altamente comprimidos en una resolución equilibrada (`1280x720`) para reducir la carga inicial a ~6MB manteniendo un gran nivel de detalle visual.
