# Mi escritorio docente

**Versión v0.1.0-dev.6 · 2 de diciembre de 2026**

Página de inicio de Jesús Crespo Ruiz para el IES María Inmaculada. Reúne las herramientas de clase, la agenda y las cuentas atrás en una web estática de HTML, CSS y JavaScript.

[Abrir el escritorio docente](https://escritorio-docente-jesus.jcrespor.chatgpt.site)

## Uso diario

- **Abrir una herramienta.** Escribe su nombre en el filtro o pulsa su icono. Los 14 accesos son Classroom, Drive, Docs, Sheets, Scratch, Séneca, Additio, Gmail, Tinkercad, Gemini, ChatGPT, Web de la asignatura, Google Sites y GitHub.
- **Buscar en Google.** El segundo campo abre los resultados en otra pestaña al pulsar Intro.
- **Organizar tareas.** En «Agenda y pendientes», añade un nombre y, si procede, una fecha límite. Puedes tachar una tarea, reabrirla, editarla o eliminarla.
- **Seguir una fecha.** En «Cuentas atrás», introduce el nombre del hito y su fecha. El escritorio calcula los días restantes.
- **Cambiar la iluminación.** Pulsa el emoji de la cabecera. 🌅 sigue el amanecer y el atardecer en Sevilla, 🕒 utiliza tu horario personalizado, ☀️ activa el modo claro y 🌙 el oscuro. El engranaje permite consultar las horas solares y editar el horario manual.

Las tareas, las fechas y la apariencia se guardan en el almacenamiento local del navegador. Se recuperan al volver con el mismo perfil al mismo sitio. Cada dispositivo guarda sus propios datos.

## Archivos

| Ruta | Función |
| --- | --- |
| `index.html` | Estructura, formularios y versión del pie de página |
| `css/estilos.css` | Distribución adaptable, cabecera y temas |
| `js/escritorio.js` | Accesos rápidos, filtro, agenda, persistencia y apariencia |
| `js/vendor/` | SunCalc y su licencia para el cálculo solar |
| `img/` | Iconos de las herramientas y logo docente |
| `README.md` | Guía de uso e historial de revisiones |

## Probar y publicar

Para probar en Ubuntu, descomprime el ZIP, abre una terminal en la carpeta de `index.html` y ejecuta `python3 -m http.server 8000 --bind 127.0.0.1`. Abre [el escritorio local](http://127.0.0.1:8000).

Para publicar en GitHub Pages, sube el contenido del ZIP a la raíz del repositorio. En **Settings → Pages**, elige **Deploy from a branch**, selecciona **main** y **/ (root)** y guarda. Para actualizar una publicación existente, sube los archivos de la nueva revisión a esa misma rama.

## Historial

| Versión | Cambios |
| --- | --- |
| v0.1.0-dev.6 | Selector compacto que muestra el emoji activo. Nuevo acceso a GitHub. |
| v0.1.0-dev.5 | Logo personal en la cabecera y selección de iluminación mediante emojis. |
| v0.1.0-dev.4 | Modo automático según el amanecer y el atardecer en Sevilla. |
| v0.1.0-dev.3 | Accesos a la web de la asignatura y a Google Sites. |
| v0.1.0-dev.2 | Barra de búsqueda de Google. |
| v0.1.0-dev.1 | Primera versión con once herramientas, agenda, cuentas atrás y temas. |

## Mantenimiento del README

En cada versión o revisión, actualizar este archivo con la versión, la fecha y una entrada en el historial. Revisar las instrucciones si cambia el uso o el despliegue. Antes de entregar el ZIP, comprobar que el README y el pie de página muestran la misma versión y que el paquete contiene ambos archivos en la raíz.
