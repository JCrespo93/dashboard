# Mi escritorio docente

**Versión v0.1.0-dev.16 · 16 de diciembre de 2026**

Página de inicio de Jesús Crespo Ruiz para el IES María Inmaculada. Reúne las herramientas de clase, la agenda, las cuentas atrás y los horarios en una web estática de HTML, CSS y JavaScript.

[Abrir el escritorio docente](https://jcrespo93.github.io/dashboard/)

## Uso diario

- **Consultar los horarios.** Pulsa el icono del escritorio y elige «Mi horario» para ver las clases, guardias y reunión de departamento. En «Correcciones» se muestra el reparto semanal por grupos y la semana de referencia. Cada horario tiene su propia dirección. El desplegable del logo aparece en las tres páginas y permite cambiar de vista. En pantallas estrechas, la tabla se desplaza horizontalmente. Las dos páginas comparten la apariencia del escritorio, con los modos claro, oscuro, solar y manual y están preparadas para imprimir en horizontal.
- **Saludo según la hora.** El encabezado adapta el saludo a Jesús según la franja horaria: *Buenos días, Jesús* desde las 07:00, *Buenas tardes, Jesús* desde las 12:00 y *Buenas noches, Jesús* desde las 20:00.
- **Abrir una herramienta.** Escribe su nombre en el filtro de «Accesos rápidos» o pulsa su icono. Los 14 accesos son Classroom, Drive, Docs, Sheets, Scratch, Séneca, Additio, Gmail, Tinkercad, Gemini, ChatGPT, Web de la asignatura, Google Sites y GitHub.
- **Buscar en Google.** La barra principal abre los resultados en otra pestaña al pulsar Intro.
- **Organizar tareas.** En «Agenda y pendientes», añade un nombre y, si procede, una fecha límite. Puedes marcar tareas con su casilla para completarlas y seleccionarlas, editarlas, eliminarlas de una en una, borrar las seleccionadas con «Borrar seleccionadas» o vaciar toda la lista con «Borrar todo».
- **Seguir una fecha.** En «Cuentas atrás», introduce el nombre del hito y su fecha. El escritorio calcula los días restantes.
- **Cambiar la iluminación.** Pulsa el emoji de la cabecera. 🌅 sigue el amanecer y el atardecer en Sevilla, 🕒 utiliza tu horario personalizado, ☀️ activa el modo claro y 🌙 el oscuro. El engranaje permite consultar las horas solares y editar el horario manual.

Las tareas, las fechas y la apariencia se guardan en el almacenamiento local del navegador. Se recuperan al volver con el mismo perfil al mismo sitio. Cada dispositivo guarda sus propios datos.

## Archivos

| Ruta | Función |
| --- | --- |
| `index.html` | Estructura, formularios, botones de gestión de tareas y versión del pie de página |
| `html/horario_lectivo.html` | Horario semanal de clases, recreo, guardias y reunión de departamento |
| `html/horario_correcciones.html` | Calendario semanal de correcciones, grupos y reentregas |
| `css/horarios.css` | Tablas, tarjetas por grupo e impresión. Usa las variables de tema de `estilos.css` |
| `css/estilos.css` | Distribución adaptable, cabecera, temas y estados de controles |
| `js/escritorio.js` | Saludo horario, accesos rápidos, filtro, agenda y cuentas atrás |
| `js/apariencia.js` | Reloj, menú y apariencia compartida, con persistencia y cálculo solar |
| `js/vendor/` | SunCalc y su licencia para el cálculo solar |
| `img/` | Iconos de las herramientas y logo docente |
| `README.md` | Guía de uso e historial de revisiones |

## Probar y publicar

Para probar en Ubuntu, descomprime el ZIP, abre una terminal en la carpeta de `index.html` y ejecuta `python3 -m http.server 8000 --bind 127.0.0.1`. Abre [el escritorio local](http://127.0.0.1:8000) y prueba ambos enlaces desde el menú del logo.

Para publicar en GitHub Pages, sube el contenido del ZIP a la raíz del repositorio y conserva las carpetas `html/`, `css/`, `js/` e `img/` junto a `index.html`. En **Settings → Pages**, elige **Deploy from a branch**, selecciona **main** y **/ (root)** y guarda. Para actualizar una publicación existente, sube los archivos de la nueva revisión a esa misma rama.

## Historial

| Versión | Cambios |
| --- | --- |
| v0.1.0-dev.16 | Versionado de los scripts en cada página para evitar que la caché mezcle la apariencia y el escritorio de revisiones distintas. |
| v0.1.0-dev.15 | Cabecera y estilo Material compartidos entre el escritorio y los horarios. La apariencia se sincroniza entre las tres páginas. |
| v0.1.0-dev.14 | Páginas independientes en `html/`, estilos compartidos en `css/horarios.css`, navegación entre horarios y compatibilidad con los enlaces anteriores. |
| v0.1.0-dev.13 | Menú desplegable en el icono del escritorio y recreo visible en el horario lectivo. |
| v0.1.0-dev.12 | Vistas «Mi horario» y «Correcciones», con enlaces directos y tablas semanales. |
| v0.1.0-dev.11 | Saludo dinámico (*Buenos días, Jesús*, *Buenas tardes, Jesús* y *Buenas noches, Jesús* según tramos de 07:00, 12:00 y 20:00), botones «Borrar seleccionadas» y «Borrar todo» en «Agenda y pendientes», y comentarios descriptivos en el código. |
| v0.1.0-dev.10 | Diseño inspirado en [Material 3 Expressive](https://design.google/library/expressive-material-design-google-research), con superficies tonales y jerarquía visual para buscar, guardar y editar. |
| v0.1.0-dev.9 | Tamaño y peso de los días restantes reducidos para destacar el nombre del evento. |
| v0.1.0-dev.8 | Hover más sutil en los accesos rápidos, con un ligero cambio de fondo y foco de teclado visible. |
| v0.1.0-dev.7 | Diseño modular adaptable, búsqueda principal de Google, filtro dentro de accesos rápidos, cabecera translúcida y confirmación visual de tareas. |
| v0.1.0-dev.6 | Selector compacto que muestra el emoji activo. Nuevo acceso a GitHub. |
| v0.1.0-dev.5 | Logo personal en la cabecera y selección de iluminación mediante emojis. |
| v0.1.0-dev.4 | Modo automático según el amanecer y el atardecer en Sevilla. |
| v0.1.0-dev.3 | Accesos a la web de la asignatura y a Google Sites. |
| v0.1.0-dev.2 | Barra de búsqueda de Google. |
| v0.1.0-dev.1 | Primera versión con once herramientas, agenda, cuentas atrás y temas. |

## Mantenimiento del README

En cada versión o revisión, actualizar este archivo con la versión, la fecha y una entrada en el historial. Revisar las instrucciones si cambia el uso o el despliegue. Antes de entregar el ZIP, comprobar que el README y el pie de página muestran la misma versión y que el paquete contiene ambos archivos en la raíz.
