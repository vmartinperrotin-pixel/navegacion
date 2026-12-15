# navegacion

Sitio web estático que reúne, con un diseño nuevo y adaptable a celular, el contenido de los
blogs de apoyo a las clases de navegación de **P. N. Adriana Cañedo**. Conserva exactamente los
mismos textos, imágenes, fechas y comentarios de las páginas originales.

## Cómo verlo

- **En la computadora:** abre `index.html` con cualquier navegador (doble clic). No necesita
  servidor ni instalación.
- **En internet (GitHub Pages):** en el repositorio ve a *Settings → Pages*, elige
  *Deploy from a branch*, la rama del sitio y la carpeta `/ (root)`. GitHub mostrará la dirección
  pública en unos minutos.

## Páginas incluidas

Solo se incluyeron las páginas que se abrieron correctamente:

| Sección | Archivo | Origen |
|---|---|---|
| Navegación (página principal) | `index.html` | repaso-de.blogspot.com |
| · Pagina Principal | `navegacion/pagina-principal.html` | |
| · Maniobra de Fondeo | `navegacion/maniobra-de-fondeo.html` | |
| · Efectos del buque por aguas someras | `navegacion/efectos-del-buque-por-aguas-someras.html` | |
| · Casco de un buque | `navegacion/casco-de-un-buque.html` | |
| · Círculo de evolución | `navegacion/circulo-de-evolucion.html` | |
| Cultura Marítima y más... | `cultura-maritima/index.html` | culturamaritimaymas.blogspot.com |
| · Temas del STCW para Piloto Naval | `cultura-maritima/temas-del-stcw-para-piloto-naval.html` | |
| · Criterios para presentar una Exposición. | `cultura-maritima/criterios-para-presentar-una-exposicion.html` | |
| · Tips Examen Profesional | `cultura-maritima/tips-examen-profesional.html` | |
| · Nuestra cultura marítima. | `cultura-maritima/nuestra-cultura-maritima.html` | |
| · El Holandés Errante | `cultura-maritima/el-holandes-errante.html` | |
| Navegación Costera | `navegacion-costera/index.html` | sites.google.com/site/navcostera |
| Navegación marítima (Navegación 3) | `navegacion-maritima/index.html` | navegacion-maritima.blogspot.com |
| · Navegacion por radar | `navegacion-maritima/navegacion-por-radar.html` | |
| · NAVEGACION III RADAR | `navegacion-maritima/navegacion-iii-radar.html` | |
| 360° Rumbo al horizonte | `rumbo-al-horizonte/index.html` | 360rumboalhorizonte.blogspot.com |
| · 360° | `rumbo-al-horizonte/360.html` | |
| · 21a edición | `rumbo-al-horizonte/21a-edicion.html` | |

No se incluyeron *Geografía Marítima* ni *Transporte Marítimo* (mostraban error 404), ni la
sección *bibliografía* de Navegación Costera (pedía iniciar sesión en Google Drive), ni las
páginas que no se abrieron.

## Mejoras respecto al original

- Diseño moderno y adaptable (celular, tableta y computadora) que respeta los colores e imágenes
  de cada blog.
- Menú superior para moverse entre todas las secciones, migas de pan y botones de entrada
  anterior/siguiente.
- Visor de imágenes ampliable (clic sobre cualquier imagen; flechas del teclado y tecla Esc).
- Presentaciones de Google Slides adaptables, con botón de pantalla completa.
- Los PDF (Temario, Tips Examen Profesional y la revista 360°) se ven directamente en la página
  y enlazan al archivo original.
- Botón "Compartir", botón "Volver arriba", tipografías incluidas en el sitio (funciona sin
  conexión, salvo las presentaciones de Google Slides) y estilos listos para imprimir.

## Estructura

```
index.html            Portada (blog Navegación)
navegacion/           Entradas del blog Navegación
cultura-maritima/     Cultura Marítima y más...
navegacion-costera/   Navegación Costera
navegacion-maritima/  Navegación 3 (Trabajos de Navegación III)
rumbo-al-horizonte/   360° Rumbo al horizonte
404.html              Página de error
assets/css/           Hojas de estilo (estilos.css, fonts.css)
assets/js/main.js     Menú móvil, visor de imágenes, compartir, pantalla completa
assets/fonts/         Tipografías Merriweather, Open Sans y Roboto Condensed (woff2)
assets/img/           Imágenes de cada sección
```
