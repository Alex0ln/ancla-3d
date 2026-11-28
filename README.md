<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg">
  <img alt="Ancla 3D · Editor de realidad aumentada en el navegador" src="assets/banner-dark.svg" width="100%">
</picture>

<br>

![HTML](https://img.shields.io/badge/un_solo_archivo-HTML-F0444B?style=flat-square&labelColor=18181B)
![A-Frame](https://img.shields.io/badge/A--Frame-1.x-F0444B?style=flat-square&labelColor=18181B)
![MindAR](https://img.shields.io/badge/MindAR-image_tracking-F0444B?style=flat-square&labelColor=18181B)
![Sin instalación](https://img.shields.io/badge/instalación-ninguna-F0444B?style=flat-square&labelColor=18181B)
[![Licencia](https://img.shields.io/badge/licencia-pasantía_UAO-52525B?style=flat-square&labelColor=18181B)](LICENSE)

**[Abrir el editor](#empezar)** · **[Cómo funciona](#cómo-funciona)** · **[Características](#características)** · **[Atajos](#atajos-de-teclado)**

</div>

<br>

Ancla 3D es un editor de realidad aumentada que funciona en el navegador. Eliges una imagen (un póster, una portada, una postal), colocas encima modelos 3D, sonido y animaciones, y exportas una página web: al apuntar el celular a esa imagen, la escena aparece anclada sobre ella.

Todo el editor es **un único archivo HTML**. No necesita servidor, cuentas ni instalación, y los proyectos se guardan en el propio dispositivo.

## Cómo funciona

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/steps-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/steps-light.svg">
  <img alt="1. Sube la imagen · 2. Coloca y anima · 3. Exporta y comparte" src="assets/steps-light.svg" width="100%">
</picture>

<p align="center">
  <img src="assets/screenshot-editor.png" alt="Editor de Ancla 3D con una escena de demostración" width="100%">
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

**En local:** descarga [`index.html`](index.html) y ábrelo en Chrome, Edge, Safari o Firefox. Para probar la cámara AR, la página exportada debe servirse por `https` (o `localhost`).

**Con GitHub Pages:**

1. En el repositorio, ve a **Settings → Pages**.
2. En *Source* elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
3. El editor quedará en `https://<tu-usuario>.github.io/ancla-3d/`.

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

## Tecnología

- **[A-Frame](https://aframe.io)** y **three.js** para el visor 3D del editor y la escena exportada.
- **[MindAR](https://github.com/hiukim/mind-ar-js)** para el seguimiento de imágenes en la página exportada. Las librerías van incluidas en el propio archivo.
- HTML, CSS y JavaScript sin dependencias de compilación.

## Estructura

```
ancla-3d/
├── index.html            # el editor completo (un solo archivo)
├── README.md
├── LICENSE               # aviso de uso (pasantía UAO)
└── assets/
    ├── icon.svg          # icono de la app
    ├── mark-*.svg        # isotipo (fondo oscuro / claro)
    ├── logo-*.svg        # logotipo horizontal
    ├── banner-*.svg      # cabecera de este README
    ├── steps-*.svg       # diagrama "cómo funciona"
    ├── screenshot-*.png  # capturas
    └── social-preview.png # vista previa al compartir el enlace
```

## Identidad

<table>
  <tr>
    <td align="center" width="33%"><img src="assets/icon.svg" width="96" alt="Icono de Ancla 3D"><br><sub><code>icon.svg</code></sub></td>
    <td align="center" width="33%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/mark-dark.svg">
        <img src="assets/mark-light.svg" width="96" alt="Isotipo de Ancla 3D">
      </picture><br><sub><code>mark-*.svg</code></sub>
    </td>
    <td align="center" width="33%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
        <img src="assets/logo-light.svg" width="220" alt="Logotipo de Ancla 3D">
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
