# Changelog

## 3.0.0

### Nuevo
- **Next.js 15 (App Router) en el puerto 3048**: `npm run dev` y `npm run start` abren `http://localhost:3048`. Rutas reales: `/`, `/jugar` y `/tutorial`.
- **Landing estilo paisaje**: título, descripción, demo del 2048 jugando solo (con un bot que llega al 2048) y dos botones grandes: Jugar y Tutorial.
- **Rediseño completo de la interfaz sin cajas innecesarias**: textos, puntajes y controles se funden con el fondo; el tablero escala con unidades `cqw` y se ve bien en pantalla vertical y horizontal.
- **Tutorial interactivo** de 10 pasos jugables (mover, fusionar, esquina, solo ← → ↓, zigzag, florecer el 2048, deshacer, límite de deshacer, sonido y final) con flechas guía, avisos y progreso.
- Componentes de React Bits: Aurora, ClickSpark, BlurText, SplitText, ShinyText, GradientText, CountUp, FadeContent, Magnet y StarBorder.
- La partida se conserva al ir al tutorial y volver. El historial es un panel deslizable.

### Cambios
- Se reemplaza Vite por Next.js; Tailwind sigue en la v3. GitHub Pages se publica con export estático (`out/`).
- Tipografías incluidas con `@fontsource` (Fraunces y Outfit), sin pedir nada a internet.
- Se eliminan `docs/`, `index.html` y `vite.config.ts`.

## 2.0.0

### Nuevo
- **Tutorial en página completa** (`#tutorial`) con carrusel de 13 pasos: introducción, 9 mini-tableros que enseñan la estrategia de la esquina, demo interactiva del slider de deshacer y guía de controles. Incluye panel de consejos y mascota, navegación con flechas/deslizar y botón para volver al juego sin perder la partida.
- Atajos de teclado: `U` / `Ctrl + Z` para deshacer y `M` para el sonido.
- Despliegue automático a **GitHub Pages** (`.github/workflows/deploy.yml`) y respaldo con `docs/`.
- Script `actualizar.sh` para compilar, hacer commit y subir al repo.
- README con banner y botones hacia la página del juego.

### Arquitectura
- El archivo único `App.tsx` se separó en módulos: lógica pura (`game/`), hooks, utilidades (`lib/`) y componentes.
- Estado del juego movido a un `useReducer`; el sonido y el guardado se disparan como efectos.
- Proyecto con Vite + Tailwind CSS compilado (ya no depende de un CDN ni de un `<style>` embebido).
- Build en un solo archivo (`docs/index.html`) que se abre localmente sin servidor.

### Correcciones
- Mover el slider de "Max Deshacer" ya no reinicia la partida.
- Las flores del fondo no cambian de posición en cada movimiento.
- El audio reutiliza un único `AudioContext` (antes creaba uno por sonido).
- Atajos como Ctrl+S / Cmd+A ya no se bloquean por las teclas WASD (solo actúan sin modificadores).
- El teclado no mueve fichas mientras el tutorial está abierto.
- Deslizar sobre el tablero en móvil ya no desplaza la página (`touch-none`).
- Deshacer ya no repite la animación de aparición/fusión en las fichas restauradas.

### Sin cambios
- Diseño, colores, animaciones, reglas y claves de `localStorage`.
