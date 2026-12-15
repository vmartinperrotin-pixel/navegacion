# navegacion

Sitio web estático que reúne, con un diseño nuevo y adaptable a celular, el contenido completo de
los blogs de apoyo a las clases de navegación de **P. N. Adriana Cañedo**. Conserva los mismos
textos, imágenes, fechas, etiquetas y comentarios de los blogs originales.

Dirección pública: <https://vmartinperrotin-pixel.github.io/navegacion/>

## Cómo verlo

- **En internet:** la dirección de arriba (GitHub Pages, rama del sitio, carpeta `/ (root)`).
- **En la computadora:** abre `index.html` con cualquier navegador (doble clic). No necesita
  servidor ni instalación. Desde un archivo local los videos de YouTube se abren en YouTube.

## Contenido

| Sección | Carpeta | Origen | Entradas |
|---|---|---|---|
| Navegación (portada) | `index.html`, `navegacion/` | repaso-de.blogspot.com | 97 |
| Cultura Marítima y más... | `cultura-maritima/` | culturamaritimaymas.blogspot.com | 14 |
| Navegación Costera (curso Navegación I) | `navegacion-costera/` | sites.google.com/site/navcostera | 76 páginas |
| Navegación 3 (Trabajos de Navegación III) | `navegacion-maritima/` | navegacion-maritima.blogspot.com | 22 |
| 360° Rumbo al horizonte | `rumbo-al-horizonte/` | 360rumboalhorizonte.blogspot.com | 23 |

Cada entrada tiene su página con fecha, autor, etiquetas, comentarios (con sus respuestas) y
botones de entrada anterior/siguiente. Además:

- **Navegación:** portada paginada (10 entradas por página), *Archivo del blog* por año y mes
  (`navegacion/archivo.html`), una página por etiqueta (`navegacion/etiqueta-*.html`) y las
  pestañas del blog original (Navegación Costera, Navegación Astronómica, Navegación con Radar,
  Maniobras de buques, Biblioteca).
- **Cultura Marítima y más...** y **360°:** páginas por etiqueta.
- **360°:** las 21 ediciones de la revista, cada una con su portada y enlace al PDF en Google
  Drive.
- **Navegación Costera:** el curso completo de Navegación I con su menú lateral: Presentación,
  Programa del curso, los temas (Introducción, Coordenadas Terrestres, Dirección de la
  navegación, Equipo de ploteo, Marcaciones y Demoras, Compás Magnético, Girocompás,
  Publicaciones Náuticas, Navegación de estima y Navegación Costera) con sus actividades y
  ejercicios, y las páginas Recursos, Retroalimentación, Videos (YouTube), Videos (TikTok),
  Tarea y Autor. El sitio original pide iniciar sesión en Google, así que estas páginas se
  transcribieron de las grabaciones de pantalla del sitio: solo están las páginas que se
  abrieron en ellas.

## Lo que no se pudo incluir

Se dejó fuera, o se marcó en la página, lo que tampoco funciona en el original:

- Las páginas de Google Sites de la lista *Páginas.* del blog Navegación (Capacitación,
  Conferencias Marítimas, Trigonometría, Geografía, etc.) piden iniciar sesión en Google.
  *Geografía Marítima* y *Transporte Marítimo* daban error 404.
- En Navegación Costera no se incluyeron las páginas que no se abrieron en las grabaciones
  (por ejemplo *Introducción* o *Compás magnético y sus componentes*), ni las secciones
  desplegables que no se abrieron. Los archivos de Google Drive (libros en PDF, cartas,
  formatos), el formulario de *Retroalimentación* y la carpeta de *Tarea* se muestran con su
  nombre y vista previa, sin enlace, porque su dirección no aparece en las grabaciones.
- 5 videos de YouTube, 2 presentaciones de Google y 1 video de Blogger fueron eliminados por su
  autor: en su lugar aparece un aviso.
- 54 imágenes ya no existen en su servidor de origen (borradas de Blogger o de sitios externos
  que cerraron); se omitieron.
- 16 enlaces a archivos de Google Drive borrados se muestran como texto con la nota *(archivo ya
  no disponible)*. 9 enlaces a carpetas o archivos privados llevan la nota *(requiere permiso de
  acceso)*.

Por privacidad, los correos electrónicos personales que los alumnos dejaron en los comentarios
de *Colaboradores* (Navegación 3) se muestran como *[correo oculto]*.

## Mejoras respecto al original

- Diseño moderno y adaptable (celular, tableta y computadora) que respeta los colores e imágenes
  de cada blog.
- Menú superior para moverse entre todas las secciones, migas de pan, paginación y botones de
  entrada anterior/siguiente.
- Todas las imágenes guardadas en el propio sitio (optimizadas), con visor ampliable (clic sobre
  la imagen; flechas del teclado y tecla Esc).
- Videos de YouTube y TikTok con vista previa ligera: el reproductor solo se carga al pulsar.
- Presentaciones de Google Slides, documentos de Drive, murales de Padlet, SlideShare e Issuu
  incrustados de forma adaptable, con botón para abrirlos en otra pestaña.
- Botón "Compartir", botón "Volver arriba", tipografías incluidas en el sitio y estilos listos
  para imprimir.

## Estructura

```
index.html            Portada (blog Navegación, página 1)
navegacion/           Entradas, páginas 2-10, archivo y etiquetas del blog Navegación
cultura-maritima/     Cultura Marítima y más...
navegacion-costera/   Navegación Costera
navegacion-maritima/  Navegación 3 (Trabajos de Navegación III)
rumbo-al-horizonte/   360° Rumbo al horizonte
404.html              Página de error
assets/css/           Hojas de estilo (estilos.css, fonts.css)
assets/js/main.js     Menú móvil, visor de imágenes, videos, compartir, pantalla completa
assets/fonts/         Tipografías Merriweather, Open Sans y Roboto Condensed (woff2)
assets/img/           Imágenes de cada sección (entradas/ y videos/)
```
