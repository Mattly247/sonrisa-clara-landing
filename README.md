# Clínica Dental Sonrisa Clara · Landing page de demostración

![Vista previa de la landing de Sonrisa Clara](og-image.png)

Landing page para una clínica dental **ficticia** en San Isidro, Lima. Es un proyecto de demostración: muestra el tipo de página que desarrollo para negocios pequeños, con precios visibles y reserva por WhatsApp.

**Demo en vivo:** https://sonrisa-clara-landing.mathiaslazoeng.workers.dev/

> La clínica, el personal y las reseñas son inventados. Los botones de WhatsApp llevan al número del autor, con el prefijo "[Demo Sonrisa Clara]" en el mensaje. Las fotos son imágenes de referencia de bancos de imágenes.

## Qué resuelve

Una persona que busca dentista quiere saber cuánto cuesta un tratamiento antes de escribir. La página está pensada para ese recorrido:

1. Ve los tratamientos con su precio y duración.
2. Elige uno y el formulario queda preseleccionado.
3. Se abre WhatsApp con el mensaje ya escrito (nombre y tratamiento).

## Funcionalidades

- **Servicios y precios** en una grilla asimétrica, generada desde un solo arreglo de datos en `script.js`.
- **Reserva por WhatsApp** desde el hero, cada tratamiento, el formulario y un botón flotante.
- **Estado de atención en vivo** ("Abierto ahora" / "Cerrado · abre…") calculado con la hora de Lima a partir del horario publicado.
- **Formulario con validación accesible**: etiquetas visibles, mensajes de error claros y anunciados a lectores de pantalla.
- **Mapa de Google bajo demanda**: se carga solo al hacer clic (patrón fachada), para no penalizar la carga inicial.
- **Modo claro y oscuro**: sigue la configuración del sistema y se puede cambiar con un botón; la elección se recuerda.
- **Animaciones suaves al hacer scroll**, desactivadas si la persona prefiere reducir el movimiento.
- **Menú móvil** con cierre por teclado (Escape).
- **Aviso de privacidad** según la Ley N.° 29733: el sitio no usa cookies propias ni analítica, y el formulario no guarda datos (solo prepara el mensaje de WhatsApp).

## Stack

- HTML, CSS y JavaScript **vanilla**, sin frameworks ni dependencias.
- Fuentes autohospedadas: Instrument Serif y Plus Jakarta Sans (licencia OFL).
- Imágenes en WebP con `width`/`height`, carga prioritaria en el hero y diferida en el resto.
- Despliegue automático en **Cloudflare Workers** con cada `git push` a `main`.

## Seguridad

Cabeceras definidas en `_headers`:

- **Content-Security-Policy estricta**: scripts, estilos, fuentes e imágenes solo del propio sitio; Google permitido únicamente para el iframe del mapa. Sin scripts ni estilos en línea.
- Protección contra clickjacking (`frame-ancestors 'none'`, `X-Frame-Options: DENY`).
- `X-Content-Type-Options`, `Referrer-Policy` y `Permissions-Policy` (cámara, micrófono, ubicación y pagos bloqueados).
- `noindex` para que los buscadores no muestren una clínica que no existe.

En el código: el contenido dinámico se escribe con `textContent` (sin `innerHTML`), el mensaje de WhatsApp se codifica con `encodeURIComponent` y los enlaces externos usan `noopener noreferrer`.

## Accesibilidad

- Contraste WCAG AA en modo claro y oscuro.
- Foco visible en todos los elementos interactivos y enlace "Saltar al contenido".
- Objetivos táctiles de al menos 44 px.
- Textos alternativos descriptivos en todas las fotos.
- Soporte para `prefers-reduced-motion`.

## Decisiones técnicas

| Decisión | Por qué |
|---|---|
| HTML, CSS y JS sin frameworks | Una landing no necesita un framework: menos peso, carga más rápida y nada que actualizar. |
| CSP sin scripts ni estilos en línea | Si alguien lograra inyectar código, el navegador no lo ejecutaría. Por eso todo el JS vive en archivos propios. |
| Contenido dinámico con `textContent` | Evita que un texto se interprete como HTML (XSS). |
| Mapa con patrón fachada | El iframe de Google pesa y pone cookies de terceros; solo se carga si la persona lo pide. |
| `theme.js` en el `<head>` | Aplica el tema antes de pintar la página, para que no parpadee en blanco al usar el modo oscuro. |
| Fuentes y fotos autohospedadas | Sin peticiones a terceros al cargar: más rápido, más privado y compatible con la CSP. |
| Sin banner de cookies | El sitio no usa cookies propias ni analítica; un banner sin nada que aceptar sería engañoso. |
| `noindex` | La clínica es ficticia: no debe aparecer en buscadores como si existiera. |

## Cómo se construyó

- **Proceso iterativo con Git:** el historial de commits muestra cada etapa, desde la primera versión hasta el modo oscuro y el aviso de privacidad.
- **Auditorías de calidad:** revisé accesibilidad, rendimiento, diseño responsive y seguridad en varias rondas, y corregí cada hallazgo (por ejemplo, un `_headers` vacío y un commit que había borrado la carga del mapa).
- **IA como herramienta, con revisión propia:** usé asistentes de IA para acelerar el trabajo. Cada cambio pasó por mi revisión, pruebas en el navegador y verificación de seguridad antes de subirlo.

## Estructura

```
├── index.html        Estructura y contenido
├── privacidad.html   Aviso de privacidad
├── styles.css        Estilos, variables de diseño y modo oscuro
├── script.js         Servicios, formulario, WhatsApp, mapa, menú y tema
├── theme.js          Aplica el tema antes de pintar (evita el parpadeo)
├── _headers          Cabeceras de seguridad para Cloudflare
├── assets/           Fotos en WebP
├── fonts/            Fuentes woff2 y sus licencias
├── og-image.png      Imagen de vista previa para redes sociales
├── PRODUCT.md        Contexto del producto
├── DESIGN.md         Sistema de diseño (colores, tipografía, componentes)
└── LICENSE           Términos de uso del código
```

## Ejecutarlo en local

No necesita instalación. Desde la carpeta del proyecto:

```bash
python -m http.server 8000
```

Luego abre `http://localhost:8000`. (Abrir `index.html` con doble clic también funciona, pero algunas funciones del navegador se comportan distinto fuera de un servidor.)

## Créditos

- Fuentes: [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) y [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), licencia SIL Open Font License (incluida en `fonts/`).
- Fotos: imágenes de referencia de bancos de imágenes. Las personas que aparecen no son pacientes ni personal de la clínica.

## Licencia

© 2026 Mathias Lazo Yactayo. Todos los derechos reservados. Puedes ver el código para aprender o evaluar mi trabajo, pero no copiarlo, modificarlo ni usarlo comercialmente sin permiso. Las fuentes y fotos de terceros tienen sus propias licencias. Detalles en [LICENSE](LICENSE).

## Autor

**Mathias Lazo Yactayo** · Estudiante de Ingeniería de Software (UPC)

Desarrollo páginas web para negocios pequeños de Lima. GitHub: [@Mattly247](https://github.com/Mattly247)
