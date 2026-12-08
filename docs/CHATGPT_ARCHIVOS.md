# Personalizar con ChatGPT sin conector

No hace falta conectar GitHub para pedir ayuda con el horario. En esta ruta trabajas con archivos de tu ordenador: ChatGPT propone los cambios y tú decides qué guardar.

## 1. Descarga y prepara los archivos

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

Descomprime la carpeta y guarda una copia sin modificar. El archivo `index.html` ya es el horario, no la documentación.

Para cambiar las clases, necesitas `data/schedule.js`. Para vacaciones y eventos, `data/calendar.js`. No hace falta enviar todos los archivos de la aplicación para esos cambios.

## 2. Adjunta el archivo y pide el cambio

Abre ChatGPT y utiliza la opción de adjuntar archivos, si está disponible. Si no admite el archivo JavaScript, copia su contenido en el mensaje y señala su nombre y ruta.

Para empezar con las asignaturas, adjunta `data/schedule.js` y añade una tabla de clases.

```text
Te adjunto data/schedule.js de una plantilla de horario.
Sustituye las asignaturas y las franjas por las de mi tabla.
Mantén subjects, slots, activeDays y timezone.
Usa REC para el recreo y null cuando no haya clase.
No cambies otros archivos ni inventes datos.
Devuelve el archivo completo, listo para sustituir al original.

Mi tabla:
[días, horas y asignaturas]
```

![Ejemplo del horario semanal](capturas/03-semana.png)

Para el calendario, adjunta `data/calendar.js` y las fechas confirmadas:

```text
Adapta data/calendar.js a estas fechas.
Mantén sourceStart, sourceEnd, courseStart y courseEnd.
Registra vacaciones en breaks, festivos en holidays
y eventos en events. No inventes fechas ni días libres.
Devuelve el archivo completo.

Fechas: [lista de fechas confirmadas]
```

![Ejemplo del calendario y la cuenta atrás de vacaciones](capturas/04-vacaciones.png)

Evita enviar nombres de alumnos, identificadores, direcciones o documentos con información que no haga falta. Puedes utilizar datos ficticios para probar la aplicación y añadir los reales tú después.

## 3. Cambia las funciones que necesites

| Qué quieres hacer | Qué debes adjuntar |
| --- | --- |
| Fijar una zona y quitar el selector | `data/schedule.js`, `src/timezone.js`, `index.html`, `calendar.html` |
| Cambiar el diseño | HTML correspondientes y `assets/css/styles.css` |
| Añadir atajos | `src/app.js`, `src/calendar.js`, `src/rest.js` y HTML correspondientes |
| Cambiar el reposo | `src/app.js`, `src/rest.js`, `index.html` y CSS si cambia el diseño |
| Actualizar la caché | `sw.js`, los dos HTML y la lista de archivos modificados |

Consulta [Prompts de referencia](IA.md) para copiar el mensaje que corresponda. Si necesitas modificar varias funciones, hazlo de una en una.

## 4. Guarda el código devuelto

Si ChatGPT te devuelve un archivo completo, comprueba que su nombre corresponde al original. Abre tu archivo con un editor, reemplaza su contenido y guárdalo. No pegues la explicación ni los delimitadores de Markdown del bloque de código dentro del archivo.

Por ejemplo, guarda las nuevas asignaturas en `data/schedule.js`, no en `index.html`. Comprueba que no se ha creado una extensión como `schedule.js.txt`.

Cuando el cambio afecte a varios archivos, pide que indique la ruta de cada uno. Conserva la copia de seguridad por si necesitas volver atrás.

## 5. Comprueba el resultado

Abre el horario siguiendo [Pruebas en local](INSTALACION.md). Si algo no funciona, adjunta solo los archivos afectados y el error de la consola del navegador, eliminando datos privados de la captura.

No des por hecho que la IA ha ejecutado la web: revisa las asignaturas, el calendario y las funciones en tu navegador.

## 6. Publica si lo necesitas

No utilizar el conector de ChatGPT no impide publicar el horario. Puedes subir tú los archivos a un repositorio privado de GitHub e importarlo en Vercel siguiendo [Publicación privada](VERCEL.md).

Configura la autenticación y comprueba el acceso desde una ventana privada antes de incorporar datos reales. Después, usa [Acceso rápido desde Chrome](ACCESO_RAPIDO.md).

[Elegir otro método](../README.md)
