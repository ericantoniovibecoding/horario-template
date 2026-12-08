# Personaliza el horario con ChatGPT sin conector

Esta es una forma sencilla de usar ChatGPT sin conectar GitHub. Solo le envías el archivo que quieres cambiar, copias el resultado y lo guardas en tu ordenador.

**Qué necesitas:** el ZIP personal, un editor de texto y acceso a ChatGPT. No necesitas GitHub para hacer los cambios en local.

Las imágenes de los pasos son ilustraciones orientativas. Las capturas del horario muestran la demostración real con datos ficticios.

## 1. Descarga la plantilla

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

En Descargas, haz clic derecho sobre el ZIP y pulsa Extraer todo. Conserva otra copia de la carpeta antes de modificarla.

![Ilustración: extraer los archivos antes de editarlos](capturas/paso-extraer.svg)

Dentro de la carpeta `data` hay dos archivos importantes: `schedule.js` contiene las clases y `calendar.js` las fechas. No tienes que enviar todo el proyecto para cambiar las asignaturas.

![Ilustración: encontrar schedule.js y calendar.js en la carpeta data](capturas/paso-carpeta.svg)

## 2. Envía el archivo de las clases

Abre un chat nuevo. Si aparece el botón + o el icono para adjuntar archivos, pulsa y selecciona `data/schedule.js`. Si no acepta archivos JavaScript, abre el archivo con un editor, copia su contenido y pégalo en el chat indicando su ruta.

![Ilustración: adjuntar schedule.js y escribir una petición en ChatGPT](capturas/paso-adjuntar.svg)

Copia este mensaje y añade una tabla de clases debajo. Puedes empezar con datos inventados para comprobar cómo funciona.

```text
Te envío data/schedule.js de una plantilla de horario.
Cambia las asignaturas y horas por las de mi tabla.
Mantén el formato del archivo y las funciones existentes.
Usa REC para el recreo y null cuando no haya clase.
No inventes datos ni cambies otros archivos.
Devuélveme el archivo completo.

Mi tabla:
[día | hora de inicio | hora de fin | asignatura]
```

No envíes nombres de alumnos, identificadores, direcciones ni archivos con información privada innecesaria.

## 3. Guarda el resultado

Si ChatGPT te ofrece un archivo, revisa su contenido antes de utilizarlo. Si te devuelve un bloque de código, pulsa Copiar en ese bloque. Abre el archivo original `data/schedule.js` en tu editor. Pulsa Ctrl + A para seleccionar todo el contenido, Ctrl + V para pegar el nuevo código y Ctrl + S para guardar.

![Ilustración: sustituir el contenido del archivo correcto y guardarlo](capturas/paso-guardar.svg)

No pegues la explicación de ChatGPT dentro del archivo. Si lo descargas en vez de copiarlo, asegúrate de reemplazar el archivo original y de que no tenga una extensión añadida como `schedule.js.txt`.

![Captura real del horario semanal de ejemplo](capturas/03-semana.png)

## 4. Haz lo mismo con el calendario

Adjunta ahora `data/calendar.js` y una lista de fechas confirmadas. Puedes copiar este mensaje.

```text
Te envío data/calendar.js.
Adáptalo al inicio y fin de curso, las vacaciones,
los festivos y los eventos que te indico.
Conserva el formato de fechas AAAA-MM-DD.
No inventes fechas ni suspendas clases por un evento
si no te lo he indicado. Devuelve el archivo completo.

Fechas: [pega las fechas confirmadas]
```

Guarda la respuesta en `data/calendar.js`, siguiendo el paso anterior.

![Captura real del calendario de la demostración](capturas/04-vacaciones.png)

## 5. Pide otras personalizaciones

Si quieres modificar una función, envía los archivos que corresponden. Esta tabla indica cuáles.

| Qué quieres hacer | Qué debes enviar |
| --- | --- |
| Quitar el selector y fijar una zona horaria | `data/schedule.js`, `src/timezone.js`, `index.html`, `calendar.html` |
| Cambiar colores | `assets/css/styles.css` |
| Cambiar el título | `index.html`, `calendar.html`, `pwa/manifest.webmanifest` |
| Cambiar los atajos | `src/app.js`, `src/calendar.js`, `src/rest.js` y los HTML afectados |
| Cambiar el reposo | `src/app.js`, `src/rest.js`, `index.html`, CSS si cambia el diseño |
| Actualizar la caché | `sw.js`, los dos HTML y la lista de archivos modificados |

En [Prompts de referencia](IA.md) puedes copiar el mensaje de cada función.

## 6. Abre y comprueba el horario

Para una primera vista, haz doble clic en `index.html`. Para probarlo correctamente sigue [Pruebas en local](INSTALACION.md), que explica cómo abrirlo con un servidor local.

![Ilustración: abrir la dirección local en Chrome](capturas/paso-local.svg)

Comprueba las clases de lunes a viernes, el calendario y la hora. Si algo falla, vuelve a la copia original del archivo que modificaste. Pide a ChatGPT que revise el archivo y el error concreto, sin enviar datos innecesarios.

## 7. Si quieres tenerlo en Internet

No necesitas conectar GitHub a ChatGPT para publicar tu horario. Puedes subir tú los archivos a un repositorio privado y seguir [Publicación privada](VERCEL.md). Usa datos ficticios hasta comprobar la autenticación.

Después podrás abrirlo directamente desde un [marcador de Chrome](ACCESO_RAPIDO.md).

[Elegir otro método](../README.md)
