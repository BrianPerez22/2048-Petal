<div align="center">

<img src="assets/banner.svg" alt="2048 Petal" width="100%" />

<br />

<a href="https://brianperez22.github.io/2048-Petal/">
  <img src="assets/btn-jugar.svg" alt="Jugar ahora" width="340" />
</a>

<br />

<a href="https://brianperez22.github.io/2048-Petal/tutorial/">
  <img src="assets/btn-tutorial.svg" alt="Ver tutorial" width="340" />
</a>

<br /><br />

![Versión](https://img.shields.io/badge/versi%C3%B3n-3.0.0-F59E0B?style=flat-square)
![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)
![Pages](https://img.shields.io/badge/GitHub_Pages-activo-22C55E?style=flat-square&logo=github&logoColor=white)

**El clásico 2048, pero con margaritas y girasoles.** 🌼🌻
100 % front-end con Next.js, componentes de [React Bits](https://reactbits.dev) y puerto fijo **3048**.

</div>

---

## ✨ Características

- 🌅 **Landing estilo paisaje**: título, qué es el juego y, al bajar, una partida de 2048 que se juega sola hasta florecer el 2048. Dos botones grandes: **Jugar** y **Tutorial**.
- 🎮 **Pantalla de juego sin cajas**: textos y controles se funden con el fondo. Funciona en **vertical y horizontal** (el tablero siempre es el mayor cuadrado que cabe).
- 📖 **Tutorial interactivo**: 10 pasos guiados donde juegas de verdad (mover, fusionar, esquina, solo ← → ↓, zigzag, florecer el 2048, deshacer, límite de deshacer y sonido).
- ↩️ **Deshacer configurable** (0–10 movimientos) con slider.
- 🔊 Sonidos de burbuja generados con Web Audio (sin archivos de audio).
- 🏆 Récord personal e historial de partidas guardados en el navegador (panel deslizable).
- 📱 Teclado en PC y gestos de deslizar en móvil, en cualquier orientación.
- ✨ Componentes de React Bits: Aurora, ClickSpark, BlurText, SplitText, ShinyText, GradientText, CountUp, FadeContent, Magnet y StarBorder.

## 🎮 Controles

| Acción | PC | Móvil |
| --- | --- | --- |
| Mover fichas | Flechas o `W` `A` `S` `D` | Deslizar el dedo |
| Deshacer | `U` o `Ctrl + Z` | Botón **Deshacer** |
| Sonido | `M` | Botón del altavoz |
| Tutorial | Botón **Tutorial** | Botón **Tutorial** |

## 💻 Desarrollo (puerto 3048)

Requiere Node.js 18.18 o superior.

```bash
npm install
npm run dev        # http://localhost:3048 (recarga en caliente)
npm run build      # compila para producción
npm run start      # http://localhost:3048 (producción)
npm run typecheck  # solo revisa tipos
```

## 🌐 GitHub Pages

El workflow `.github/workflows/deploy.yml` compila el sitio como estático (`NEXT_EXPORT=1`, carpeta `out/`) y lo publica en cada `push` a `main`.
En **Settings → Pages → Source** elige **GitHub Actions**.

Para probar el export en local:

```bash
NEXT_EXPORT=1 npm run build   # genera out/
```

## 🗂️ Estructura

```
2048-Petal/
├── next.config.mjs            # puerto/export estático/basePath
├── .github/workflows/         # deploy automático a GitHub Pages
├── assets/                    # banner y botones del README
└── src/
    ├── app/                   # rutas: / (landing), /jugar, /tutorial
    ├── game/                  # lógica pura, reducer, bot de la demo y contexto
    ├── hooks/                 # useKeyboard, useSwipe, useDemoGame
    ├── lib/                   # audio, storage, estilos de ficha
    └── components/
        ├── reactbits/         # componentes de React Bits (TS + Tailwind)
        ├── landing/           # héroe, demo autojugada, botones
        ├── game/              # pantalla de juego, historial, fin de partida
        ├── tutorial/          # pasos interactivos
        └── board/             # tablero y fichas (compartidos)
```

React Bits es de David Haz y se usa bajo su licencia (MIT + Commons Clause): https://github.com/DavidHDev/react-bits

## 📜 Licencia

Proyecto personal de **Brian Pérez**. Uso educativo y demostrativo.
