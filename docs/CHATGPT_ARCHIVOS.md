# ChatGPT sin GitHub

Este método es para quien quiere enviar la plantilla completa a ChatGPT y pedirle que la adapte. No necesitas conectar GitHub ni saber editar código para empezar.

**Qué necesitas:** el ZIP personal y una cuenta de ChatGPT. Puedes probar con el plan gratuito. Si vas a hacer muchos cambios, un plan como Plus puede ser más cómodo por sus límites de uso más altos, aunque no es ilimitado ni obligatorio.

Si llegas al límite gratuito, guarda los archivos que ya tienes y continúa cuando se restablezca el acceso. También puedes hacer los cambios en pequeñas partes o seguir el tutorial manual. No necesitas pagar para usar el horario una vez descargado.

Las ilustraciones indican dónde actuar. Las capturas reales muestran el horario de demostración, con datos ficticios.

## 1. Descarga el ZIP personal

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

Guárdalo en Descargas y conserva el original. No es necesario extraerlo antes de intentar enviárselo a ChatGPT. El ZIP contiene todo lo necesario para abrir el horario y el calendario, sin blog ni simulación.

![Ilustración: cómo extraerlo si necesitas abrir los archivos](capturas/paso-extraer.svg)

## 2. Envía el ZIP a ChatGPT

Abre un chat nuevo y pulsa el botón de adjuntar archivos. Selecciona horario-personal.zip. Si tu modalidad admite el ZIP, pide primero que lo abra y compruebe su contenido.

![Ilustración: enviar la plantilla completa a ChatGPT](capturas/paso-adjuntar-zip.svg)

Si no acepta el ZIP o no puede abrirlo, extráelo y adjunta los archivos necesarios. Para clases y fechas bastan data/schedule.js y data/calendar.js. Si tampoco acepta esos archivos, puedes pegar su código indicando la ruta. No hace falta enviar documentos personales completos.

## 3. Dile cómo quieres tu horario

Escribe lo que quieres cambiar con tus propias palabras. Puedes usar este mensaje para empezar. Si la IA necesita más información, pídele que te pregunte antes de inventarla.

```text
Te envío el ZIP de una plantilla de horario escolar.
Revisa los archivos y personaliza el horario a mi gusto.
Mantén las funciones que ya tiene y no añadas el blog
ni el modo simulación.

Quiero cambiar:
- Nombre: [nombre que quieras]
- Asignaturas y horas: [tabla de clases]
- Calendario: [fechas confirmadas]
- Zona horaria: [tu zona o automática]
- Otros cambios: [diseño, botones o atajos]

No inventes datos. Conserva las carpetas y las rutas.
Si puedes crear archivos, devuélveme un ZIP completo
con los cambios y explica cómo abrirlo.
Si no, devuelve los archivos modificados completos.
```

No tienes que rellenar todos los puntos. Puedes pedir solo un cambio, por ejemplo quitar el selector de zonas horarias. En [Prompts de referencia](IA.md) hay mensajes más específicos.

## 4. Descarga el resultado o guarda los archivos

Si ChatGPT genera un ZIP nuevo, descárgalo y extráelo en una carpeta diferente. No borres la copia original hasta comprobar que todo funciona.

Si devuelve código en vez de un ZIP, abre el archivo correspondiente con tu editor, selecciona todo con Ctrl + A, pega el código con Ctrl + V y guarda con Ctrl + S. Respeta los nombres de los archivos y sus carpetas.

![Ilustración: guardar manualmente un archivo si no hay ZIP](capturas/paso-guardar.svg)

El horario debe seguir teniendo index.html en la raíz. No copies las explicaciones de ChatGPT dentro de los archivos.

## 5. Abre tu horario y comprueba el resultado

Haz doble clic en index.html dentro de la carpeta extraída. Pulsa Semana para comprobar todas las clases. Después abre Calendario y revisa las fechas de vacaciones o festivos.

![Captura real: vista semanal de ejemplo](capturas/03-semana.png)

![Captura real: calendario de ejemplo](capturas/04-vacaciones.png)

Para probar también la instalación y la caché, consulta [Pruebas en local](INSTALACION.md).

## 6. Pide nuevos cambios si lo necesitas

Puedes volver al mismo chat y pedir otra modificación. Si la conversación no tiene la última versión, envía el ZIP actualizado o los archivos que acabas de cambiar. Así evitarás que la IA trabaje sobre una versión antigua.

No envíes nombres de alumnos, identificadores, direcciones ni contraseñas. Usa datos ficticios para las primeras pruebas. Si aparece un error, explica qué botón has pulsado y qué resultado esperabas.

## 7. Úsalo en privado desde otros dispositivos

No necesitas conectar GitHub a ChatGPT para publicar tu horario. Puedes subir tú la carpeta a un repositorio privado y conectarla a Vercel siguiendo [Publicación privada](VERCEL.md).

![Ilustración: protección del acceso a la web](capturas/paso-proteccion.svg)

Comprueba la autenticación con datos de ejemplo antes de subir los reales. Una vez publicado, [guárdalo en los marcadores de Chrome](ACCESO_RAPIDO.md).

[Elegir otro método](../README.md)
