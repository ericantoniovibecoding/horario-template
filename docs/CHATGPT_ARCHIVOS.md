# ChatGPT sin GitHub

Envía a ChatGPT los archivos que quieras modificar y guarda el resultado en tu ordenador. No necesitas conectar ninguna cuenta de GitHub.

**Necesitas:** ChatGPT, un editor de texto y el ZIP personal.

Las ilustraciones explican los pasos. Las capturas del horario son reales y muestran datos ficticios.

## 1. Descarga la plantilla

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

Haz clic derecho en el ZIP descargado y pulsa Extraer todo. Conserva una copia original.

![Ilustración: extraer el ZIP](capturas/paso-extraer.svg)
![Ilustración: localizar la carpeta data](capturas/paso-carpeta.svg)

## 2. Envía las asignaturas a ChatGPT

Abre un chat y pulsa el botón de adjuntar archivos. Selecciona `data/schedule.js`. Si no acepta archivos JS, copia su contenido en el chat e indica el nombre del archivo.

![Ilustración: adjuntar un archivo](capturas/paso-adjuntar.svg)

Copia este mensaje y añade debajo tu tabla de clases.

```text
Adapta data/schedule.js a mi tabla de clases.
Mantén el formato y las funciones del horario.
No inventes datos ni cambies otros archivos.
Devuelve el archivo completo.

Mi tabla: [día, inicio, fin y asignatura]
```

No incluyas nombres de alumnos, identificadores ni datos privados innecesarios.

## 3. Guarda los cambios

Copia el código que te devuelve ChatGPT. Abre el archivo original schedule.js con tu editor.

- Ctrl + A: selecciona todo.
- Ctrl + V: pega el código.
- Ctrl + S: guarda.

![Ilustración: sustituir el código y guardar](capturas/paso-guardar.svg)

Pega solo el código, no la explicación ni los delimitadores del bloque. Si descargas el archivo, comprueba que no termina en .txt.

## 4. Cambia el calendario

Adjunta `data/calendar.js` y copia este mensaje:

```text
Adapta data/calendar.js a mis fechas confirmadas.
Conserva el formato de fecha AAAA-MM-DD.
No inventes vacaciones, festivos ni eventos.
Devuelve el archivo completo.

Fechas: [inicio y fin de curso, vacaciones y festivos]
```

Guarda la respuesta en calendar.js igual que en el paso anterior.

![Captura real: calendario de ejemplo](capturas/04-vacaciones.png)

## 5. Personaliza otras funciones

¿Quieres cambiar el diseño, los atajos o quitar la lista de zonas horarias? En [Prompts de referencia](IA.md) tienes los mensajes preparados y los archivos que debes adjuntar.

Haz un cambio cada vez. Conserva una copia antes de sustituir un archivo.

## 6. Comprueba tu horario

Haz doble clic en index.html. Revisa las clases de la semana y las fechas del calendario.

![Captura real: vista semanal de ejemplo](capturas/03-semana.png)

Si quieres probar la PWA y todas las funciones, sigue [Pruebas en local](INSTALACION.md). Si algo falla, comprueba que has guardado el archivo correcto.

## 7. Publícalo si quieres

Puedes tener el horario en Internet aunque no hayas conectado GitHub a ChatGPT. Sigue [Publicación privada con Vercel](VERCEL.md), prueba primero con datos ficticios y comprueba la autenticación.

![Ilustración: protección de acceso](capturas/paso-proteccion.svg)

Después [guárdalo como marcador en Chrome](ACCESO_RAPIDO.md).

[Elegir otro método](../README.md)
