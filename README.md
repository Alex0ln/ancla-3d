<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/banner-light.svg">
  <img alt="Ancla 3D · Editor de realidad aumentada en el navegador" src=".github/assets/banner-dark.svg" width="100%">
</picture>

<br>

![HTML](https://img.shields.io/badge/un_solo_archivo-HTML-F0444B?style=flat-square&labelColor=18181B)
![A-Frame](https://img.shields.io/badge/A--Frame-1.x-F0444B?style=flat-square&labelColor=18181B)
![MindAR](https://img.shields.io/badge/MindAR-image_tracking-F0444B?style=flat-square&labelColor=18181B)
![Sin instalación](https://img.shields.io/badge/instalación-ninguna-F0444B?style=flat-square&labelColor=18181B)
[![Licencia](https://img.shields.io/badge/licencia-pasantía_UAO-52525B?style=flat-square&labelColor=18181B)](LICENSE)

**[Abrir el editor](#empezar)** · **[Cómo funciona](#cómo-funciona)** · **[Características](#características)** · **[Desarrollo](#desarrollo)**

</div>

<br>

Ancla 3D es un editor de realidad aumentada que funciona en el navegador. Eliges una imagen (un póster, una portada, una postal), colocas encima modelos 3D, sonido y animaciones, y exportas una página web: al apuntar el celular a esa imagen, la escena aparece anclada sobre ella.

El editor se entrega como **un único archivo HTML**: no necesita servidor, cuentas ni instalación, y los proyectos se guardan en el propio dispositivo. El código fuente está organizado por módulos en [`src/`](src) y un script sin dependencias lo une al construir.

## Cómo funciona

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/steps-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/steps-light.svg">
  <img alt="1. Sube la imagen · 2. Coloca y anima · 3. Exporta y comparte" src=".github/assets/steps-light.svg" width="100%">
</picture>

<p align="center">
  <img src=".github/assets/screenshot-editor.png" alt="Editor de Ancla 3D con una escena de demostración" width="100%">
</p>

## Características

| Función | Qué hace |
|---|---|
| **Imágenes objetivo** | Cada imagen es un ancla independiente con sus propios modelos y su sonido. |
| **Modelos 3D** | Importa archivos `.glb` o añade primitivas: cubo, esfera, cono, nudo y texto 3D. |
| **Transformación directa** | Mover, rotar y escalar con flechas en el visor (`W` `E` `R`), con el valor en vivo mientras arrastras. |
| **Animación** | Presets de un clic (giro, flotar, pulso, rebote, balanceo, aparecer) y línea de tiempo con keyframes. |
| **Eventos** | Editor visual de bloques: *al detectar la imagen*, *al tocar un objeto*… → mostrar, ocultar, animar, cambiar color o mostrar texto. |
| **Exportación** | Genera una página web con AR por seguimiento de imagen (MindAR + A-Frame), lista para publicar. |
| **Proyectos** | Guardado automático en el dispositivo, historial para deshacer y archivos `.ancla3d` para mover proyectos. |
| **Ayuda contextual** | La primera vez que usas cada parte aparece un consejo breve; el editor de eventos incluye un recorrido guiado con animaciones. |
| **Productividad** | Buscador de acciones (`Ctrl K`), captura del visor en PNG, tema claro y oscuro, y uso en móvil. |

## Empezar

**Usarlo en línea:** abre `https://<tu-usuario>.github.io/ancla-3d/` (ver [Publicar](#publicar-en-github-pages)).

**Usarlo sin conexión:** construye el archivo (`node build.mjs`) y abre `dist/index.html` en Chrome, Edge, Safari o Firefox. También puedes guardar la página publicada con *Guardar como…*: es un solo archivo y funciona igual.

> [!TIP]
> Pulsa **Abrir demostración** en la página de inicio para ver una escena completa antes de crear la tuya.

## Atajos de teclado

| Acción | Atajo | | Acción | Atajo |
|---|---|---|---|---|
| Buscar acciones | <kbd>Ctrl</kbd> <kbd>K</kbd> | | Mover · Rotar · Escalar | <kbd>W</kbd> <kbd>E</kbd> <kbd>R</kbd> |
| Ver todos los atajos | <kbd>?</kbd> | | Enfocar selección | <kbd>F</kbd> |
| Guardar | <kbd>Ctrl</kbd> <kbd>S</kbd> | | Encuadrar la escena | <kbd>Shift</kbd> <kbd>F</kbd> |
| Deshacer · Rehacer | <kbd>Ctrl</kbd> <kbd>Z</kbd> · <kbd>Ctrl</kbd> <kbd>Y</kbd> | | Capturar el visor | <kbd>P</kbd> |
| Duplicar | <kbd>Ctrl</kbd> <kbd>D</kbd> | | Reproducir animación | <kbd>Espacio</kbd> |
| Eliminar | <kbd>Supr</kbd> | | Añadir keyframe | <kbd>K</kbd> |

## Desarrollo

Requisitos: **Node 18 o superior**. No hay dependencias que instalar.

```bash
node build.mjs      # o: npm run build
```

Genera `dist/index.html`, el editor completo en un solo archivo (unos 1,4 MB). Ábrelo directamente en el navegador.

### Cómo se construye

[`build.mjs`](build.mjs) lee la plantilla [`src/index.html`](src/index.html) y sustituye sus marcas:

| Marca | Se reemplaza por |
|---|---|
| `/*@include a.css b.css*/` | el contenido de esos archivos, en ese orden |
| `@include data/demo-project.json` | el proyecto de demostración |
| `{{asset:assets/…}}` | la imagen como *data URI* |
| `{{gzip:vendor/…}}` | la librería comprimida, para el paquete ZIP sin conexión |

El orden de los archivos importa: los estilos y scripts posteriores amplían a los anteriores.

### Estructura

```
ancla-3d/
├── build.mjs                     # une src/ en dist/index.html
├── src/
│   ├── index.html                # plantilla: marcado y orden de carga
│   ├── styles/                   # 19 hojas, en orden de cascada
│   │   ├── 01-core.css … 09-layer-pro.css     # editor
│   │   ├── 10-landing.css … 13-…              # página de inicio
│   │   └── 14-brand.css … 19-first-use-tips.css           # logo, iconos 3D, eventos, consejos
│   ├── scripts/
│   │   ├── editor/               # núcleo, línea de tiempo, proyectos, materiales, nube…
│   │   ├── ui/                   # inicio, iconos 3D, buscador, editor de eventos, consejos
│   │   ├── export/               # motor de la página AR exportada
│   │   ├── vendor-libs.js
│   │   └── xr-fix.js
│   ├── data/demo-project.json    # escena de demostración
│   ├── assets/                   # icono y fotos de la demostración
│   └── vendor/                   # A-Frame 1.4.2 y MindAR 1.2.5 (MIT)
├── .github/
│   ├── workflows/pages.yml       # construye y publica en GitHub Pages
│   └── assets/                   # imágenes de este README
├── LICENSE
└── README.md
```

### Tecnología

- **[A-Frame](https://aframe.io)** y **three.js** para el visor 3D del editor y la escena exportada.
- **[MindAR](https://github.com/hiukim/mind-ar-js)** para el seguimiento de imágenes en la página exportada.
- HTML, CSS y JavaScript sin *frameworks* ni dependencias de compilación.

### Publicar en GitHub Pages

1. En el repositorio: **Settings → Pages → Source: GitHub Actions**.
2. Cada `push` a `main` construye el editor y lo publica en `https://<tu-usuario>.github.io/ancla-3d/`.

## Identidad

<table>
  <tr>
    <td align="center" width="33%"><img src=".github/assets/icon.svg" width="96" alt="Icono de Ancla 3D"><br><sub><code>icon.svg</code></sub></td>
    <td align="center" width="33%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset=".github/assets/mark-dark.svg">
        <img src=".github/assets/mark-light.svg" width="96" alt="Isotipo de Ancla 3D">
      </picture><br><sub><code>mark-*.svg</code></sub>
    </td>
    <td align="center" width="33%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset=".github/assets/logo-dark.svg">
        <img src=".github/assets/logo-light.svg" width="220" alt="Logotipo de Ancla 3D">
      </picture><br><sub><code>logo-*.svg</code></sub>
    </td>
  </tr>
</table>

El isotipo es un cubo isométrico cuya base se convierte en un ancla: un objeto 3D sujeto a un punto del mundo real, que es justo lo que hace la app. Los colores de los ejes (X rojo, Y verde, Z azul) son los mismos que usa el editor.

| Color | Hex | Uso |
|---|---|---|
| ![](https://img.shields.io/badge/-%20%20%20%20%20-F0444B?style=flat-square) | `#F0444B` | Acento y acción principal |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-FF9180?style=flat-square) | `#FF9180` | Degradado del isotipo (luz) |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-B5172B?style=flat-square) | `#B5172B` | Degradado del isotipo (sombra) |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-141418?style=flat-square) | `#141418` | Fondo del icono |

Tipografía: **DM Sans**.

## Licencia

Proyecto desarrollado como **pasantía en la Universidad Autónoma de Occidente (UAO)**, Cali, Colombia. Todos los derechos reservados.

Se publica con fines académicos: puedes consultar el código, ejecutar el editor y crear experiencias AR para uso personal, educativo o institucional. Para uso comercial, redistribución o uso del logotipo hace falta autorización previa. La titularidad de los derechos se rige por el convenio de pasantía con la UAO. Consulta el texto completo en [`LICENSE`](LICENSE).

Las librerías de terceros (A-Frame, three.js, MindAR) y la tipografía DM Sans conservan sus propias licencias (MIT y SIL OFL 1.1).

<br>

<div align="center">
  <sub>Pasantía · Universidad Autónoma de Occidente · 2026</sub>
</div>
