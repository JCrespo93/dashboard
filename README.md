# Mi escritorio docente

Página de inicio de Jesús Crespo Ruiz para el trabajo diario en el IES María Inmaculada. Reúne las herramientas de clase, las tareas pendientes y las fechas importantes en una web estática hecha con HTML, CSS y JavaScript.

## Uso diario

- **Accesos rápidos.** El buscador filtra Classroom, Drive, Docs, Sheets, Scratch, Séneca, Additio, Gmail, Tinkercad, Gemini y ChatGPT. Cada acceso se abre en una pestaña nueva.
- **Agenda y pendientes.** Pulsa **Añadir tarea**, escribe el nombre y, si lo necesitas, indica una fecha límite. Marca la casilla para tachar la tarea o desmárcala para recuperarla. Puedes editarla o eliminarla.
- **Cuentas atrás.** Pulsa **Añadir fecha** para registrar un hito, como la entrega de notas. El panel calcula los días restantes y muestra **Hoy** cuando llega la fecha.
- **Apariencia.** El selector permite elegir tema claro, oscuro o automático. El engranaje permite ajustar el horario automático, inicialmente claro de 07:00 a 20:00. La cabecera muestra la fecha y la hora del dispositivo.

Las tareas, las cuentas atrás y las preferencias se guardan en el almacenamiento local del navegador (`localStorage`). Para recuperarlas, abre el escritorio desde la misma dirección y el mismo perfil. Cada dispositivo conserva sus propios datos. Al borrar los datos del sitio se eliminan también los registros guardados.

## Estructura del proyecto

| Ruta | Contenido |
| --- | --- |
| `index.html` | Página principal, formularios y versión visible en la esquina inferior derecha |
| `css/estilos.css` | Distribución adaptable y temas claro y oscuro |
| `js/escritorio.js` | Accesos, búsqueda, agenda, cuentas atrás, reloj y persistencia |
| `img/` | Iconos PNG de las herramientas |
| `README.md` | Documentación del proyecto |

## Probar en local

Desde la carpeta que contiene `index.html`, ejecuta:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Abre [el escritorio local](http://127.0.0.1:8000). Para detener el servidor, pulsa **Ctrl+C**.

## Publicar en GitHub Pages

1. Descomprime el ZIP y abre la carpeta `docente`.
2. Sube `index.html`, `css/`, `js/`, `img/` y este `README.md` a la raíz del repositorio. Confirma los archivos en la rama `main`.
3. Abre **Settings → Pages**. En **Build and deployment**, selecciona **Deploy from a branch**, elige **main** y **/ (root)** y pulsa **Save**.
4. Cuando termine la publicación, pulsa **Visit site**. Los cambios posteriores que subas a `main` se publicarán desde la misma carpeta.

## Añadir una herramienta

En `js/escritorio.js`, añade una entrada al array `tools`. Por ejemplo, para incorporar Canva, añade `['Canva', 'www.canva.com']` después de la entrada anterior, separándolas con una coma. El código añade `https://` automáticamente.

Guarda su icono en `img/canva.png`. El nombre del archivo se obtiene de la etiqueta en minúsculas y sin tildes. La herramienta aparecerá en el panel y en los resultados del buscador.

## Versión

`v0.1.0-dev.1` identifica la primera versión de desarrollo siguiendo el versionado semántico. La etiqueta visible se encuentra en el elemento `footer` de `index.html`.
